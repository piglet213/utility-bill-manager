import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const context = vm.createContext({
    document: {
        getElementById: () => null,
        querySelectorAll: () => [],
        addEventListener: () => {}
    }
});
vm.runInContext(readFileSync(new URL('./app.js', import.meta.url), 'utf8'), context);

test('places the gas decimal before the selected red digits', () => {
    assert.equal(context.insertGasDecimal('2618228', 2), '26182.28');
    assert.equal(context.insertGasDecimal('0012345', 3), '0012.345');
    assert.equal(context.insertGasDecimal('26182,28', 1), '261822.8');
});

test('rejects invalid numbers and a red count without an integer part', () => {
    assert.throws(() => context.insertGasDecimal('12a34', 2));
    assert.throws(() => context.insertGasDecimal('12', 2));
    assert.throws(() => context.insertGasDecimal('1234', 0));
    assert.throws(() => context.insertGasDecimal('1234', 4));
});

test('preserves spaced fractional digits in the gas OCR text', () => {
    const result = { text: '26182.2 8 6 m', candidates: ['26182.2'] };
    assert.deepEqual(Array.from(context.getOcrCandidates(result, 'input-gas')), ['26182.286', '26182.2']);
    assert.deepEqual(Array.from(context.getOcrCandidates(result, 'input-wasser_haus')), ['26182.2']);
    assert.deepEqual(Array.from(context.getOcrCandidates({ text: 'Read: 0012, 0 3 m³', candidates: [] }, 'input-gas')), ['0012.03']);
});

test('does not infer gas decimals from malformed or unseparated text', () => {
    for (const text of ['26182.2 8 6 7 m', '12.3 4.56', '26182286', '26182.286']) {
        assert.deepEqual(Array.from(context.getOcrCandidates({ text, candidates: [] }, 'input-gas')), []);
    }
});

test('detects a red frame at the right of an electricity meter crop', () => {
    const width = 190, height = 41;
    const data = new Uint8ClampedArray(width * height * 4);
    const paint = (x, y) => {
        const offset = (y * width + x) * 4;
        data.set([190, 65, 50, 255], offset);
    };
    for (let y = 4; y <= 38; y++) {
        for (let x = 181; x <= 187; x++) paint(x, y);
    }
    for (let y = 34; y <= 38; y++) {
        for (let x = 155; x <= 187; x++) paint(x, y);
    }
    assert.equal(context.hasElectricRedFrame({ data, width, height }), true);
    assert.equal(context.hasElectricRedFrame({
        data: new Uint8ClampedArray(width * height * 4), width, height
    }), false);

    for (let y = 4; y <= 38; y++) {
        for (let x = 181; x <= 187; x++) data[(y * width + x) * 4] = 0;
    }
    assert.equal(context.hasElectricRedFrame({ data, width, height }), false);
});

test('only suggests an electric decimal for an unambiguous reading with a detected frame', () => {
    const result = { text: '08 749 57 kWh', candidates: ['0874957'] };
    assert.equal(context.getElectricDecimalCandidate(result, result.candidates, true), '087495.7');
    assert.equal(context.getElectricDecimalCandidate(result, result.candidates, false), null);
    assert.equal(context.getElectricDecimalCandidate(result, [], true), null);
    assert.equal(context.getElectricDecimalCandidate({ text: '087495.7 kWh' }, ['087495.7'], true), null);
    assert.equal(context.getElectricDecimalCandidate({ text: 'EN 1359\n0874957 kWh' }, ['0874957'], true), null);
});

test('crops without size options that can include pixels outside the selection', () => {
    const canvas = { width: 1935, height: 310 };
    const cropper = {
        getData: () => ({ width: 1935, height: 310 }),
        getCroppedCanvas: (...args) => {
            assert.equal(args.length, 0);
            return canvas;
        }
    };
    assert.equal(context.getOcrCroppedCanvas(cropper), canvas);
});

test('does not send the full image when no crop is selected', () => {
    assert.throws(() => context.getOcrCroppedCanvas({
        getData: () => ({ width: 0, height: 0 }),
        getCroppedCanvas: () => { throw new Error('must not be called'); }
    }), /숫자판 영역/);
});

test('calculates monthly and calendar-year usage with December baseline and selected meters', () => {
    const readings = [
        { date: '2024-12', strom_haus: 100, strom_praxis: 50 },
        { date: '2025-1', strom_haus: 110, strom_praxis: 55 },
        { date: '2025-2', strom_haus: 125, strom_praxis: 60 }
    ];
    assert.equal(context.getUsage(readings, 2025, 1, ['strom_haus']), 10);
    assert.equal(context.getUsage(readings, 2025, 2, ['strom_haus', 'strom_praxis']), 20);
    assert.equal(context.getUsage(readings, 2025, 2, ['strom_haus', 'strom_praxis'], true), 35);
});

test('does not present partial, missing or reset readings as annual usage', () => {
    const readings = [
        { date: '2024-12', gas: 100 },
        { date: '2025-1', gas: 110 },
        { date: '2025-3', gas: 130 }
    ];
    assert.equal(context.getUsage(readings, 2025, 3, ['gas'], true), null);
    assert.equal(context.getUsage(readings, 2025, 3, ['gas']), null);
    assert.equal(context.getUsage(readings.slice(1), 2025, 1, ['gas'], true), null);
    readings.push({ date: '2025-2', gas: 90 });
    assert.equal(context.getUsage(readings, 2025, 3, ['gas'], true), null);
});

test('uses bars for monthly charts and shows only Haus for water in both modes', () => {
    let chartConfig;
    context.document.getElementById = () => ({ getContext: () => ({}) });
    context.Chart = class {
        constructor(canvas, config) { chartConfig = config; }
        destroy() {}
    };
    vm.runInContext(`
        rawData = [
            { date: '2024-12', wasser_haus: 10, praxis_blau: 2, praxis_rot: 3, strom_haus: 100, strom_praxis: 50, gas: 20 },
            { date: '2025-1', wasser_haus: 12, praxis_blau: 3, praxis_rot: 4, strom_haus: 110, strom_praxis: 55, gas: 22 }
        ];
        chartYear = '2025';
        chartMode = 'monthly';
    `, context);

    for (const type of ['water', 'electricity', 'gas']) {
        context.renderChart(type);
        assert.equal(chartConfig.type, 'bar');
    }
    context.renderChart('water');
    assert.deepEqual(Array.from(chartConfig.data.datasets, dataset => dataset.label), ['Haus']);
    assert.deepEqual(Array.from(chartConfig.data.datasets[0].data), [2]);

    vm.runInContext("chartMode = 'annual'", context);
    context.renderChart('water');
    assert.equal(chartConfig.type, 'line');
    assert.deepEqual(Array.from(chartConfig.data.datasets, dataset => dataset.label), ['Haus']);
    assert.deepEqual(Array.from(chartConfig.data.datasets[0].data), [2]);
});
