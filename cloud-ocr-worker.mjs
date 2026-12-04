const MAX_IMAGE_BASE64_LENGTH = 7_000_000;
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png']);

function jsonResponse(body, status, origin) {
    const headers = {
        'Content-Type': 'application/json; charset=utf-8'
    };

    if (origin) {
        headers['Access-Control-Allow-Origin'] = origin;
        headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
        headers['Access-Control-Allow-Headers'] = 'Content-Type';
        headers['Vary'] = 'Origin';
    }

    return new Response(JSON.stringify(body), { status, headers });
}

export function extractCandidates(text) {
    const lines = String(text || '').split(/\r?\n/);
    const decimalPattern = /(?:^|[^\d.,])(\d{1,8}\s*[.,]\s*\d{1,3})(?![\d.,])/g;
    const decimalValues = lines.map(line => {
        return [...line.matchAll(decimalPattern)]
            .map(match => match[1].replace(/\s/g, '').replace(',', '.'))
            .filter(value => /^\d{4,8}$/.test(value.replace('.', '')));
    });
    const standaloneValues = lines
        .map((line, index) => {
            const trimmed = line.trim();
            if (/^\d{4,8}$/.test(trimmed)) return trimmed;
            const normalized = trimmed.replace(/\s/g, '').replace(',', '.');
            return decimalValues[index].includes(normalized) ? normalized : null;
        })
        .filter(Boolean);
    const values = lines.flatMap((line, index) => {
        if (decimalValues[index].length) return decimalValues[index];
        if (/\d\s*[.,]\s*\d/.test(line)) return [];
        return [line.replace(/[^0-9]/g, '')];
    });
    if (!/\d\s*[.,]\s*\d/.test(String(text || ''))) {
        values.push(String(text || '').replace(/[^0-9]/g, ''));
    }

    return [...new Set([...standaloneValues, ...values.filter(value =>
        /^\d{4,8}$/.test(value) || /^\d+\.\d{1,3}$/.test(value)
    )])].slice(0, 10);
}

export async function handleRequest(request, env) {
    const origin = request.headers.get('Origin');
    const allowedOrigins = (env.ALLOWED_ORIGINS || '')
        .split(',')
        .map(value => value.trim())
        .filter(Boolean);

    if (!origin || !allowedOrigins.includes(origin)) {
        return jsonResponse({ error: '요청한 사이트에서 OCR을 사용할 수 없습니다.' }, 403);
    }

    if (request.method === 'OPTIONS') {
        return new Response(null, {
            status: 204,
            headers: {
                'Access-Control-Allow-Origin': origin,
                'Access-Control-Allow-Methods': 'POST, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type',
                'Access-Control-Max-Age': '86400',
                'Vary': 'Origin'
            }
        });
    }

    if (request.method !== 'POST') {
        return jsonResponse({ error: 'POST 요청만 허용됩니다.' }, 405, origin);
    }

    if (!env.GOOGLE_VISION_API_KEY) {
        return jsonResponse({ error: 'OCR 서버에 Google Vision API 키가 설정되지 않았습니다.' }, 500, origin);
    }

    const contentLength = Number(request.headers.get('Content-Length') || 0);
    if (contentLength > MAX_IMAGE_BASE64_LENGTH + 100_000) {
        return jsonResponse({ error: '이미지가 너무 큽니다. 숫자판 부분만 잘라서 다시 시도해 주세요.' }, 413, origin);
    }

    let payload;
    try {
        payload = await request.json();
    } catch {
        return jsonResponse({ error: '요청 형식이 올바르지 않습니다.' }, 400, origin);
    }

    const { imageBase64, mimeType } = payload || {};
    if (!ALLOWED_MIME_TYPES.has(mimeType)) {
        return jsonResponse({ error: 'JPEG 또는 PNG 이미지만 처리할 수 있습니다.' }, 415, origin);
    }
    if (
        typeof imageBase64 !== 'string' ||
        imageBase64.length < 100 ||
        imageBase64.length > MAX_IMAGE_BASE64_LENGTH ||
        !/^[A-Za-z0-9+/]+={0,2}$/.test(imageBase64)
    ) {
        return jsonResponse({ error: '이미지 데이터가 올바르지 않거나 너무 큽니다.' }, 400, origin);
    }

    let visionResponse;
    try {
        visionResponse = await fetch('https://vision.googleapis.com/v1/images:annotate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Goog-Api-Key': env.GOOGLE_VISION_API_KEY
            },
            body: JSON.stringify({
                requests: [{
                    image: { content: imageBase64 },
                    features: [{ type: 'TEXT_DETECTION', maxResults: 20 }]
                }]
            })
        });
    } catch (error) {
        console.error('Google Vision request failed:', error);
        return jsonResponse({ error: 'Google Vision 서비스에 연결하지 못했습니다.' }, 502, origin);
    }

    let visionResult;
    try {
        visionResult = await visionResponse.json();
    } catch {
        console.error('Google Vision returned a non-JSON response:', visionResponse.status);
        return jsonResponse({ error: 'Google Vision에서 올바른 응답을 받지 못했습니다.' }, 502, origin);
    }

    if (!visionResponse.ok || visionResult.responses?.[0]?.error) {
        const providerError = visionResult.responses?.[0]?.error?.message;
        console.error('Google Vision OCR failed:', visionResponse.status, providerError || '');
        return jsonResponse(
            { error: providerError || 'Google Vision에서 OCR 요청을 처리하지 못했습니다.' },
            502,
            origin
        );
    }

    const response = visionResult.responses?.[0] || {};
    const text = response.fullTextAnnotation?.text || response.textAnnotations?.[0]?.description || '';
    return jsonResponse({ text, candidates: extractCandidates(text) }, 200, origin);
}

export default {
    fetch(request, env) {
        return handleRequest(request, env);
    }
};
