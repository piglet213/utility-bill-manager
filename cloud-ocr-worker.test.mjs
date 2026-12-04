import assert from 'node:assert/strict';
import test from 'node:test';
import { extractCandidates, handleRequest } from './cloud-ocr-worker.mjs';

const allowedOrigin = 'https://utility.example';
const env = {
    ALLOWED_ORIGINS: allowedOrigin,
    GOOGLE_VISION_API_KEY: 'test-key'
};

function makeRequest(body, origin = allowedOrigin) {
    return new Request('https://worker.example/ocr', {
        method: 'POST',
        headers: {
            Origin: origin,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    });
}

test('extracts distinct meter-length digit candidates from OCR lines', () => {
    assert.deepEqual(extractCandidates('Read: 00044\nSerial: 12055'), ['00044', '12055']);
});

test('prioritizes a standalone digit line over numbers embedded in other text', () => {
    assert.deepEqual(
        extractCandidates('1-12055\n00044\nAP 63 16 ha'),
        ['00044', '112055', '6316']
    );
});

test('preserves OCR decimal separators and normalizes commas', () => {
    assert.deepEqual(extractCandidates('26182,28'), ['26182.28']);
    assert.deepEqual(extractCandidates('Read: 26182 . 28 m3'), ['26182.28']);
    assert.deepEqual(extractCandidates('26182.28\n26182,28'), ['26182.28']);
});

test('does not invent a decimal separator when OCR misses it', () => {
    assert.deepEqual(extractCandidates('2618228'), ['2618228']);
});

test('does not turn unsupported decimal formats into integers', () => {
    assert.deepEqual(extractCandidates('12.3456'), []);
    assert.deepEqual(extractCandidates('12.34.56'), []);
});

test('rejects origins not listed in the worker configuration', async () => {
    const response = await handleRequest(makeRequest({
        imageBase64: 'a'.repeat(120),
        mimeType: 'image/jpeg'
    }, 'https://attacker.example'), env);

    assert.equal(response.status, 403);
});

test('allows CORS preflight only for configured app origins', async () => {
    const response = await handleRequest(new Request('https://worker.example/ocr', {
        method: 'OPTIONS',
        headers: { Origin: allowedOrigin }
    }), env);

    assert.equal(response.status, 204);
    assert.equal(response.headers.get('Access-Control-Allow-Origin'), allowedOrigin);
    assert.equal(response.headers.get('Access-Control-Allow-Methods'), 'POST, OPTIONS');
});

test('rejects unsupported image types before calling Google Vision', async () => {
    const response = await handleRequest(makeRequest({
        imageBase64: 'a'.repeat(120),
        mimeType: 'image/gif'
    }), env);

    assert.equal(response.status, 415);
});

test('returns OCR text and meter candidates from Google Vision', async () => {
    const originalFetch = globalThis.fetch;
    let providerRequest;
    globalThis.fetch = async (url, options) => {
        providerRequest = { url: String(url), headers: options.headers, body: JSON.parse(options.body) };
        return new Response(JSON.stringify({
            responses: [{
                fullTextAnnotation: { text: '26182,28\nMeter' }
            }]
        }), { status: 200 });
    };

    try {
        const response = await handleRequest(makeRequest({
            imageBase64: 'a'.repeat(120),
            mimeType: 'image/jpeg'
        }), env);
        const result = await response.json();

        assert.equal(response.status, 200);
        assert.deepEqual(result.candidates, ['26182.28']);
        assert.equal(result.text, '26182,28\nMeter');
        assert.equal(providerRequest.url, 'https://vision.googleapis.com/v1/images:annotate');
        assert.equal(providerRequest.headers['X-Goog-Api-Key'], 'test-key');
        assert.equal(providerRequest.body.requests[0].features[0].type, 'TEXT_DETECTION');
    } finally {
        globalThis.fetch = originalFetch;
    }
});
