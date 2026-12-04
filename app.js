// --- Constants & Data ---
const STORAGE_KEY = 'UTILITY_DATA_APP_V1';
const CONTRACT_STORAGE_KEY = 'UTILITY_CONTRACTS_V1';

const defaultData = [
    // 2022 Data
    { date: "2022-1", wasser_haus: 439.971, praxis_blau: 23.69, praxis_rot: 20.158, strom_haus: 71496.1, strom_praxis: 54242.2, gas: 15921.655 },
    { date: "2022-2", wasser_haus: 447.852, praxis_blau: 23.71, praxis_rot: 20.211, strom_haus: 71689.9, strom_praxis: 54409.1, gas: 16188.88 },
    { date: "2022-3", wasser_haus: 454.762, praxis_blau: 23.755, praxis_rot: 20.246, strom_haus: 71874.8, strom_praxis: 54516.4, gas: 16365.2 },
    { date: "2022-4", wasser_haus: 462.822, praxis_blau: 23.834, praxis_rot: 20.283, strom_haus: 72081.7, strom_praxis: 54687, gas: 16496.06 },
    { date: "2022-5", wasser_haus: 472.083, praxis_blau: 23.901, praxis_rot: 20.33, strom_haus: 72270, strom_praxis: 54848.3, gas: 16550.08 },
    { date: "2022-6", wasser_haus: 479.992, praxis_blau: 23.961, praxis_rot: 20.368, strom_haus: 72545.9, strom_praxis: 56006.9, gas: 16553 },
    { date: "2022-7", wasser_haus: 494.551, praxis_blau: 24.123, praxis_rot: 20.457, strom_haus: 73385.1, strom_praxis: 56133.4, gas: 16568.12 },
    { date: "2022-8", wasser_haus: 504.147, praxis_blau: 24.238, praxis_rot: 20.528, strom_haus: 73507, strom_praxis: 56262.3, gas: 16573.08 },
    { date: "2022-9", wasser_haus: 512.981, praxis_blau: 24.316, praxis_rot: 20.575, strom_haus: 73679.5, strom_praxis: 56395.7, gas: 16597.08 },
    { date: "2022-10", wasser_haus: 522.011, praxis_blau: 24.414, praxis_rot: 20.644, strom_haus: 73866.6, strom_praxis: 56511.1, gas: 17116.308 },
    { date: "2022-11", wasser_haus: 530.313, praxis_blau: 0.078, praxis_rot: 0.059, strom_haus: 74157.9, strom_praxis: 56718.4, gas: 17378 },
    { date: "2022-12", wasser_haus: 537.915, praxis_blau: 0.165, praxis_rot: 0.106, strom_haus: 74431.1, strom_praxis: 56860.9, gas: 17826.96 },
    // 2023 Data
    { date: "2023-1", wasser_haus: 545.565, praxis_blau: 0.243, praxis_rot: 0.174, strom_haus: 74681.7, strom_praxis: 57076.6, gas: 18274.6 },
    { date: "2023-2", wasser_haus: 553.479, praxis_blau: 0.316, praxis_rot: 0.23, strom_haus: 74900.5, strom_praxis: 57239.5, gas: 18873 },
    { date: "2023-3", wasser_haus: 560.844, praxis_blau: 0.383, praxis_rot: 0.28, strom_haus: 75116.8, strom_praxis: 57375.3, gas: 19131 },
    { date: "2023-4", wasser_haus: 569.215, praxis_blau: 0.445, praxis_rot: 0.334, strom_haus: 75319.4, strom_praxis: 57523.6, gas: 19342 },
    { date: "2023-5", wasser_haus: 576.81, praxis_blau: 0.536, praxis_rot: 0.399, strom_haus: 75525.7, strom_praxis: 57713.8, gas: 19416 },
    { date: "2023-6", wasser_haus: 585.808, praxis_blau: 0.58, praxis_rot: 0.457, strom_haus: 75695.5, strom_praxis: 57906.1, gas: 19430 },
    { date: "2023-7", wasser_haus: 596.111, praxis_blau: 0.613, praxis_rot: 0.48, strom_haus: 75924, strom_praxis: 58097, gas: 19452 },
    { date: "2023-8", wasser_haus: null, praxis_blau: null, praxis_rot: null, strom_haus: null, strom_praxis: null, gas: null },
    { date: "2023-9", wasser_haus: null, praxis_blau: null, praxis_rot: null, strom_haus: null, strom_praxis: null, gas: null },
    { date: "2023-10", wasser_haus: null, praxis_blau: null, praxis_rot: null, strom_haus: null, strom_praxis: null, gas: null },
    { date: "2023-11", wasser_haus: null, praxis_blau: null, praxis_rot: null, strom_haus: null, strom_praxis: null, gas: null },
    { date: "2023-12", wasser_haus: 649.071, praxis_blau: 1.185, praxis_rot: 0.887, strom_haus: 77508.4, strom_praxis: 59378.1, gas: 20059 },
    // 2024 Data
    { date: "2024-1", wasser_haus: 658.118, praxis_blau: 1.309, praxis_rot: 0.976, strom_haus: 77805.1, strom_praxis: 59616.4, gas: 20261 },
    { date: "2024-2", wasser_haus: 666.38, praxis_blau: 1.488, praxis_rot: 1.054, strom_haus: 78248.6, strom_praxis: 59918.7, gas: 20455 },
    { date: "2024-3", wasser_haus: 676.088, praxis_blau: 1.55, praxis_rot: 1.11, strom_haus: 78583.5, strom_praxis: 60232.8, gas: 20686.08 },
    { date: "2024-4", wasser_haus: 687.27, praxis_blau: 1.636, praxis_rot: 1.189, strom_haus: 78913.4, strom_praxis: 60592, gas: 20793.06 },
    { date: "2024-5", wasser_haus: 701.125, praxis_blau: 1.765, praxis_rot: 1.282, strom_haus: 79222.2, strom_praxis: 60927.9, gas: 20831.35 },
    { date: "2024-6", wasser_haus: 715.510, praxis_blau: 1.91, praxis_rot: 1.377, strom_haus: 79535.2, strom_praxis: 61253.9, gas: 20838.38 },
    { date: "2024-7", wasser_haus: 726.361, praxis_blau: 2.065, praxis_rot: 1.458, strom_haus: 79812.8, strom_praxis: 61505.3, gas: 20842.98 },
    { date: "2024-8", wasser_haus: 741.056, praxis_blau: 2.128, praxis_rot: 1.536, strom_haus: 80165.7, strom_praxis: 61833.2, gas: 20853.30 },
    { date: "2024-9", wasser_haus: 749.520, praxis_blau: 2.164, praxis_rot: 1.583, strom_haus: 80447.1, strom_praxis: 62058.4, gas: 20880.598 },
    { date: "2024-10", wasser_haus: 757.291, praxis_blau: 2.193, praxis_rot: 1.621, strom_haus: 80721.5, strom_praxis: 62291.6, gas: 21105.158 },
    { date: "2024-11", wasser_haus: 766.452, praxis_blau: 2.226, praxis_rot: 1.666, strom_haus: 81010.5, strom_praxis: 62518.3, gas: 21464.382 },
    { date: "2024-12", wasser_haus: 774.965, praxis_blau: 2.259, praxis_rot: 1.706, strom_haus: 81308.2, strom_praxis: 62800.7, gas: 21919.296 },
    // 2025 Data
    { date: "2025-1", wasser_haus: 783.562, praxis_blau: 2.290, praxis_rot: 1.745, strom_haus: 81577.6, strom_praxis: 63065.7, gas: 22288.583 },
    { date: "2025-2", wasser_haus: 792.930, praxis_blau: 2.321, praxis_rot: 1.783, strom_haus: 81853.4, strom_praxis: 63273.7, gas: 22606.353 },
    { date: "2025-3", wasser_haus: 802.215, praxis_blau: 2.353, praxis_rot: 1.821, strom_haus: 82128.8, strom_praxis: 63484.2, gas: 22839.467 },
    { date: "2025-4", wasser_haus: 811.620, praxis_blau: 2.385, praxis_rot: 1.859, strom_haus: 82402.0, strom_praxis: 63692.0, gas: 22976.979 },
    { date: "2025-5", wasser_haus: 822.462, praxis_blau: 2.433, praxis_rot: 1.902, strom_haus: 82646.2, strom_praxis: 63931.1, gas: 23022.006 },
    { date: "2025-6", wasser_haus: 833.582, praxis_blau: 2.531, praxis_rot: 1.967, strom_haus: 82959.0, strom_praxis: 64188.7, gas: 23055.267 },
    { date: "2025-7", wasser_haus: 845.839, praxis_blau: 2.622, praxis_rot: 2.033, strom_haus: 83225.6, strom_praxis: 64431.6, gas: 23088.528 },
    { date: "2025-8", wasser_haus: 858.096, praxis_blau: 2.713, praxis_rot: 2.099, strom_haus: 83491.2, strom_praxis: 64674.5, gas: 23121.789 },
    { date: "2025-9", wasser_haus: 870.354, praxis_blau: 2.805, praxis_rot: 2.164, strom_haus: 83756.8, strom_praxis: 64917.4, gas: 23155.050 },
    { date: "2025-10", wasser_haus: 882.611, praxis_blau: 2.896, praxis_rot: 2.230, strom_haus: 84022.5, strom_praxis: 65160.3, gas: 23463.404 },
    { date: "2025-11", wasser_haus: 894.869, praxis_blau: 2.987, praxis_rot: 2.296, strom_haus: 84287.6, strom_praxis: 65402.2, gas: 23771.759 },
    { date: "2025-12", wasser_haus: 907.126, praxis_blau: 3.079, praxis_rot: 2.362, strom_haus: 84552.7, strom_praxis: 65644.1, gas: 24080.113 }
];

// App State
// App State
let rawData = [];
// State needed for tabs
let currentYear = null;
let activeView = 'dashboard';
let dashboardMonth = null;
let dashboardUtility = 'electricity';
let contracts = {
    electricity: { provider: '', tarif: '', target: null, abschlag: null, scope: 'haus' },
    gas: { provider: '', tarif: '', target: null, abschlag: null },
    water: { provider: '', tarif: '', target: null, abschlag: null }
};

// DOM Elements
const views = {
    dashboard: document.getElementById('view-dashboard'),
    charts: document.getElementById('view-charts'),
    data: document.getElementById('view-data'),
    settings: document.getElementById('view-settings')
};

const navItems = document.querySelectorAll('.nav-item');
const fab = document.getElementById('fab');
const pageTitle = document.getElementById('pageTitle');
const refreshBtn = document.getElementById('refreshBtn');

// Charts
let charts = {};

// Colors
const colors = {
    blue: 'rgba(54, 162, 235, 0.7)',
    blueBorder: 'rgb(54, 162, 235)',
    red: 'rgba(255, 99, 132, 0.7)',
    redBorder: 'rgb(255, 99, 132)',
    green: 'rgba(75, 192, 192, 0.7)',
    greenBorder: 'rgb(75, 192, 192)',
    orange: 'rgba(255, 159, 64, 0.7)',
    orangeBorder: 'rgb(255, 159, 64)',
    purple: 'rgba(153, 102, 255, 0.7)',
    purpleBorder: 'rgb(153, 102, 255)'
};

function insertGasDecimal(value, decimalPlaces) {
    const normalized = value.trim().replace(',', '.');
    if (!/^\d+(?:\.\d{1,3})?$/.test(normalized) ||
        !Number.isInteger(decimalPlaces) || decimalPlaces < 1 || decimalPlaces > 3) {
        throw new Error('숫자와 소수점 이하 최대 3자리를 확인해 주세요.');
    }
    const digits = normalized.replace('.', '');
    if (digits.length <= decimalPlaces) {
        throw new Error('빨간 숫자 앞의 정수 숫자도 포함해 주세요.');
    }
    return `${digits.slice(0, -decimalPlaces)}.${digits.slice(-decimalPlaces)}`;
}

function getOcrCandidates(result, targetInputId) {
    const candidates = Array.isArray(result.candidates) ? result.candidates : [];
    const spacedDecimals = [];
    if (targetInputId === 'input-gas' && typeof result.text === 'string') {
        const pattern = /(?:^|[^\d.,])(\d{1,8}[ \t]*[.,][ \t]*\d(?:[ \t]*\d){0,2})(?![ \t]*[\d.,])/gm;
        for (const match of result.text.matchAll(pattern)) {
            const parts = match[1].split(/[.,]/);
            if (!/\d[ \t]+\d/.test(parts[1])) continue;
            const normalized = match[1].replace(/[ \t]/g, '').replace(',', '.');
            if (/^\d{4,8}$/.test(normalized.replace('.', ''))) spacedDecimals.push(normalized);
        }
    }
    return [...new Set([...spacedDecimals, ...candidates].filter(candidate =>
        typeof candidate === 'string' && /^(?:\d{4,8}|\d+\.\d{1,3})$/.test(candidate)
    ))];
}

function hasElectricRedFrame({ data, width, height }) {
    if (width < 40 || height < 12) return false;

    const columns = new Uint32Array(width);
    const rows = new Uint32Array(height);
    let minX = width, maxX = -1, minY = height, maxY = -1, count = 0;
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const offset = (y * width + x) * 4;
            const red = data[offset], green = data[offset + 1], blue = data[offset + 2];
            if (red < 80 || red - green < 35 || red - blue < 20 || red <= green * 1.3) continue;
            columns[x]++;
            rows[y]++;
            minX = Math.min(minX, x);
            maxX = Math.max(maxX, x);
            minY = Math.min(minY, y);
            maxY = Math.max(maxY, y);
            count++;
        }
    }

    const redWidth = maxX - minX + 1;
    const redHeight = maxY - minY + 1;
    if (count < 12 || minX < width * 0.5 || maxX < width * 0.7 ||
        redWidth > width * 0.35 || redWidth < width * 0.025 ||
        redHeight < height * 0.22 || redWidth / redHeight < 0.25 ||
        redWidth / redHeight > 2) return false;

    const rightEdge = columns.slice(minX + Math.floor(redWidth * 0.65), maxX + 1);
    const topEdge = rows.slice(minY, minY + Math.ceil(redHeight * 0.35));
    const bottomEdge = rows.slice(minY + Math.floor(redHeight * 0.65), maxY + 1);
    return rightEdge.some(value => value >= redHeight * 0.45) &&
        (topEdge.some(value => value >= redWidth * 0.35) ||
            bottomEdge.some(value => value >= redWidth * 0.35));
}

function getElectricDecimalCandidate(result, candidates, redFrameDetected) {
    if (!redFrameDetected || typeof result.text !== 'string') return null;
    const match = result.text.match(/^\s*(\d+(?:[ \t]+\d+)*)(?:\s*kwh)?\s*$/i);
    if (!match) return null;
    const digits = match[1].replace(/[ \t]/g, '');
    if (!/^\d{4,8}$/.test(digits) || !candidates.includes(digits)) return null;
    return `${digits.slice(0, -1)}.${digits.slice(-1)}`;
}

function getOcrCroppedCanvas(cropper) {
    const selection = cropper.getData();
    if (selection.width <= 0 || selection.height <= 0) {
        throw new Error('먼저 숫자판 영역을 선택해 주세요.');
    }
    const canvas = cropper.getCroppedCanvas();
    if (!canvas || !canvas.width || !canvas.height) {
        throw new Error('이미지 크롭에 실패했습니다.');
    }
    return canvas;
}

// --- Initialization ---

function init() {
    loadData();
    loadContracts();
    setupNavigation();
    setupCharts();
    renderDashboard();
    renderDataView();
    setupSettings();
}

function loadData() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        rawData = JSON.parse(saved);
    } else {
        rawData = JSON.parse(JSON.stringify(defaultData));
    }
}

function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rawData));
    // Re-render
    renderDashboard();
    updateCharts();
}

// --- Navigation ---

function setupNavigation() {
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetView = item.getAttribute('data-target').replace('view-', '');
            navigateTo(targetView);
        });
        document.getElementById('quickScanBtn').addEventListener('click', () => {
            navigateTo('data');
        });
        refreshBtn.addEventListener('click', () => {
            renderDashboard();
            renderDataView();
            updateCharts();
        });
    });

    // Initial route
    navigateTo('dashboard');
}

function navigateTo(viewId) {
    // Hide all views
    Object.values(views).forEach(el => {
        el.style.display = 'none';
        el.classList.remove('active');
    });

    // Show target view
    const target = views[viewId];
    if (target) {
        activeView = viewId;
        target.style.display = 'block';
        document.getElementById('mainContent').scrollTop = 0;
        setTimeout(() => target.classList.add('active'), 10);

        // Update UI state
        navItems.forEach(item => {
            const t = item.getAttribute('data-target').replace('view-', '');
            if (t === viewId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // Update Title
        const titles = {
            dashboard: '계약 현황',
            charts: '사용량 추이',
            data: '검침 기록',
            settings: '계약 설정'
        };
        pageTitle.textContent = titles[viewId];

        // FAB
        if (viewId === 'data') {
            fab.style.display = 'flex';
        } else {
            fab.style.display = 'none';
        }

        // Refresh charts if entering chart view
        if (viewId === 'charts') {
            updateCharts();
        }
    }
}

// --- Logic ---

function normalizeDate(dateStr) {
    const parts = dateStr.split('-');
    if (parts.length === 2) {
        return `${parts[0]}-${parseInt(parts[1], 10)}`;
    }
    return dateStr;
}

function getSafeValue(val) {
    return val === null || val === undefined || val === "" ? null : parseFloat(val);
}

function calculateConsumption(data) {
    // Sort logic
    data.sort((a, b) => {
        const [yA, mA] = a.date.split('-').map(Number);
        const [yB, mB] = b.date.split('-').map(Number);
        return yA - yB || mA - mB;
    });

    const labels = [];
    const consumption = {
        wasser_haus: [],
        praxis_blau: [],
        praxis_rot: [],
        strom_haus: [],
        strom_praxis: [],
        gas: []
    };

    for (let i = 1; i < data.length; i++) {
        const prev = data[i - 1];
        const curr = data[i];

        labels.push(curr.date);

        const safeSub = (currVal, prevVal) => {
            const c = getSafeValue(currVal);
            const p = getSafeValue(prevVal);
            if (c !== null && p !== null) {
                const diff = c - p;
                return diff >= 0 ? diff : 0; // Prevent negative
            }
            return null;
        };

        consumption.wasser_haus.push(safeSub(curr.wasser_haus, prev.wasser_haus));
        consumption.praxis_blau.push(safeSub(curr.praxis_blau, prev.praxis_blau));
        consumption.praxis_rot.push(safeSub(curr.praxis_rot, prev.praxis_rot));
        consumption.strom_haus.push(safeSub(curr.strom_haus, prev.strom_haus));
        consumption.strom_praxis.push(safeSub(curr.strom_praxis, prev.strom_praxis));
        consumption.gas.push(safeSub(curr.gas, prev.gas));
    }

    return { labels, consumption };
}

// Annual totals require a December baseline and every monthly reading through the selected month.
function getUsage(data, year, month, keys, annual = false) {
    const readings = new Map(data.map(row => [normalizeDate(row.date), row]));
    const value = (y, m, key) => {
        const row = readings.get(`${y}-${m}`);
        const n = row ? getSafeValue(row[key]) : null;
        return n !== null && Number.isFinite(n) ? n : null;
    };
    let total = 0;
    for (const key of keys) {
        const startMonth = annual ? 0 : month - 1;
        let previous = startMonth === 0 ? value(year - 1, 12, key) : value(year, startMonth, key);
        if (previous === null) return null;
        for (let m = startMonth + 1; m <= month; m++) {
            const current = value(year, m, key);
            if (current === null || current < previous) return null;
            total += current - previous;
            previous = current;
        }
    }
    return total;
}

function loadContracts() {
    const saved = localStorage.getItem(CONTRACT_STORAGE_KEY);
    if (!saved) return;
    try {
        const parsed = JSON.parse(saved);
        for (const type of Object.keys(contracts)) {
            if (parsed[type] && typeof parsed[type] === 'object') {
                contracts[type] = { ...contracts[type], ...parsed[type] };
            }
        }
    } catch (error) {
        console.error('계약 설정을 불러오지 못했습니다.', error);
        alert('저장된 계약 설정을 읽지 못했습니다. 설정을 확인해 주세요.');
    }
}

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
}

function formatUsage(value, unit) {
    return value === null ? '자료 없음' : `${value.toLocaleString('ko-KR', { maximumFractionDigits: 1, minimumFractionDigits: 1 })} ${unit}`;
}

function renderDashboard() {
    const rows = [...rawData].sort((a, b) => {
        const [ay, am] = a.date.split('-').map(Number);
        const [by, bm] = b.date.split('-').map(Number);
        return by - ay || bm - am;
    });
    const available = rows.filter(row => ['strom_haus', 'strom_praxis', 'gas', 'wasser_haus'].some(key => {
        const value = getSafeValue(row[key]);
        return value !== null && Number.isFinite(value);
    }));
    if (!available.some(row => row.date === dashboardMonth)) dashboardMonth = available[0]?.date || null;
    if (!dashboardMonth) {
        views.dashboard.innerHTML = '<div class="section-card">검침 기록이 없습니다. 검침기록에서 데이터를 입력해 주세요.</div>';
        return;
    }

    const [year, month] = dashboardMonth.split('-').map(Number);
    const definitions = {
        electricity: { label: '전기', icon: 'bolt', unit: 'kWh', keys: contracts.electricity.scope === 'total' ? ['strom_haus', 'strom_praxis'] : ['strom_haus'], scope: contracts.electricity.scope === 'total' ? 'Haus + Praxis' : 'Haus' },
        gas: { label: '가스', icon: 'local_fire_department', unit: 'm³', keys: ['gas'], scope: 'Gas' },
        water: { label: '수도', icon: 'water_drop', unit: 'm³', keys: ['wasser_haus'], scope: 'Haus' }
    };
    const usage = (type, annual = false, y = year, m = month) => getUsage(rawData, y, m, definitions[type].keys, annual);
    const hero = definitions[dashboardUtility];
    const config = contracts[dashboardUtility];
    const annual = usage(dashboardUtility, true);
    const previousWater = getUsage(rawData, year - 1, 12, ['wasser_haus'], true);
    const target = dashboardUtility === 'water' && previousWater !== null && previousWater > 0 ? previousWater : Number(config.target) > 0 ? Number(config.target) : null;
    const targetLabel = dashboardUtility === 'water' && previousWater !== null && previousWater > 0 ? '전년 사용량 기준' : '연간 목표';
    const percent = annual !== null && target !== null ? annual / target * 100 : null;
    const remaining = percent === null ? '자료 없음' : `${formatUsage(Math.abs(target - annual), hero.unit)} ${target >= annual ? '남음' : '초과'}`;
    const fmt = (n, unit) => formatUsage(n, unit);
    const contractText = type => {
        const c = contracts[type];
        const parts = [c.provider || '공급사 미설정', c.tarif || 'Tarif 미설정'];
        return parts.map(escapeHtml).join(' · ');
    };
    const monthlyCard = type => {
        const d = definitions[type];
        const val = usage(type);
        const ytd = usage(type, true);
        const prevDate = month === 1 ? [year - 1, 12] : [year, month - 1];
        const prev = usage(type, false, ...prevDate);
        const change = val !== null && prev !== null && prev > 0 ? (val - prev) / prev * 100 : null;
        const roundedChange = change === null ? null : Math.round(change * 10) / 10;
        const delta = roundedChange === null ? '비교 자료 없음' : `${roundedChange > 0 ? '+' : ''}${roundedChange.toFixed(1)}%`;
        let detail = '';
        if (type === 'electricity') detail = `Haus ${fmt(getUsage(rawData, year, month, ['strom_haus']), 'kWh')} · Praxis ${fmt(getUsage(rawData, year, month, ['strom_praxis']), 'kWh')}`;
        if (type === 'water') {
            const submeter = key => {
                const n = getUsage(rawData, year, month, [key]);
                return n === null ? '자료 없음' : `${n.toFixed(3)} m³`;
            };
            detail = `Blau ${submeter('praxis_blau')} · Rot ${submeter('praxis_rot')}`;
        }
        if (type === 'gas') detail = contracts.gas.abschlag !== null ? `월 Abschlag € ${Number(contracts.gas.abschlag).toLocaleString('ko-KR')}` : '월 선납금 미설정';
        const recent = [];
        for (let offset = 5; offset >= 0; offset--) {
            const date = new Date(year, month - 1 - offset, 1);
            recent.push(usage(type, false, date.getFullYear(), date.getMonth() + 1));
        }
        const sparkline = recent.every(value => value !== null) ? (() => {
            const min = Math.min(...recent);
            const range = Math.max(...recent) - min || 1;
            const points = recent.map((value, i) => `${2 + i * 13.6},${26 - (value - min) / range * 20}`).join(' ');
            return `<svg class="bento-sparkline ${type}" viewBox="0 0 72 30" aria-label="최근 6개월 추이"><polyline points="${points}"></polyline></svg>`;
        })() : '';
        return `<button type="button" class="bento-card ${type === 'electricity' ? 'span-2' : ''}" data-open-chart="${type}">
            <div class="bento-head"><span class="util-icon ${type}"><span class="material-icons-round">${d.icon}</span></span><span class="bento-name"><strong>${d.label} · ${escapeHtml(contracts[type].provider || '공급사 미설정')}</strong><small>${escapeHtml(contracts[type].tarif || 'Tarif 미설정')}</small></span><span class="delta-pill">${delta}</span></div>
            <div class="metric-line"><div class="metric-value">${fmt(val, d.unit)}</div>${sparkline}</div><div class="metric-note">당월 ${d.scope} · 연간 누적 ${fmt(ytd, d.unit)}</div>
            <div class="metric-detail">${detail}</div>
        </button>`;
    };
    views.dashboard.innerHTML = `
        <div class="dashboard-heading"><div><span class="eyebrow">ANNUAL OVERVIEW</span><h2>우리 집 공과금</h2></div>
            <label class="month-select-label"><span class="sr-only">기준 월 선택</span><select id="dashboardMonth">${available.map(row => `<option value="${escapeHtml(row.date)}"${row.date === dashboardMonth ? ' selected' : ''}>${escapeHtml(row.date)}</option>`).join('')}</select></label></div>
        <section class="hero-card ${dashboardUtility}" aria-label="연간 사용 현황">
            <div class="hero-tabs">${Object.entries(definitions).map(([type, d]) => `<button type="button" class="${type === dashboardUtility ? 'active' : ''}" data-hero="${type}" aria-pressed="${type === dashboardUtility}">${d.label}</button>`).join('')}</div>
            <div class="hero-provider"><span class="material-icons-round">${hero.icon}</span> ${contractText(dashboardUtility)}</div>
            <div class="hero-number">${fmt(annual, hero.unit)}</div>
            <p class="hero-caption">${year}년 1월–${month}월 누적 · ${hero.scope} 기준</p>
            <div class="hero-progress-label"><span>${targetLabel} 대비 ${percent === null ? '자료 없음' : `${percent.toFixed(1)}%`}</span><span>${target === null ? '목표 미설정' : fmt(target, hero.unit)}</span></div>
            <div class="hero-progress"><span style="width:${percent === null ? 0 : Math.min(percent, 100)}%"></span></div>
            <div class="hero-stats"><div><small>${targetLabel} 대비</small><strong>${remaining}</strong></div><div><small>연말 단순 추정</small><strong>${fmt(annual === null ? null : annual / month * 12, hero.unit)}</strong></div><div><small>월 선납금</small><strong>${config.abschlag === null ? '미설정' : `€ ${Number(config.abschlag).toLocaleString('ko-KR')}`}</strong></div></div>
            <p class="hero-footnote">1–12월 기준 · 연말 추정은 월평균을 적용하며 계절 변동과 실제 정산을 반영하지 않습니다.</p>
        </section>
        <div class="section-heading"><h3>이번 달 사용량</h3><span>${year}년 ${month}월</span></div>
        <div class="bento-grid">${monthlyCard('electricity')}${monthlyCard('gas')}${monthlyCard('water')}</div>
        <section class="section-card"><div class="section-heading"><h3>공급사 · Tarif · 월 선납금</h3><button type="button" class="text-action" id="editContracts">수정</button></div>
            ${Object.entries(definitions).map(([type, d]) => `<div class="contract-row"><span class="util-icon ${type}"><span class="material-icons-round">${d.icon}</span></span><div><strong>${d.label}</strong><small>${contractText(type)}</small></div><b>${contracts[type].abschlag === null ? '미설정' : `€ ${Number(contracts[type].abschlag).toLocaleString('ko-KR')} / 월`}</b></div>`).join('')}
        </section>
    `;
    views.dashboard.querySelector('#dashboardMonth').addEventListener('change', event => { dashboardMonth = event.target.value; renderDashboard(); });
    views.dashboard.querySelectorAll('[data-hero]').forEach(button => button.addEventListener('click', () => { dashboardUtility = button.dataset.hero; renderDashboard(); }));
    views.dashboard.querySelectorAll('[data-open-chart]').forEach(button => button.addEventListener('click', () => {
        navigateTo('charts');
        const chip = views.charts.querySelector(`[data-chart="${button.dataset.openChart}"]`);
        if (chip) chip.click();
    }));
    views.dashboard.querySelector('#editContracts').addEventListener('click', () => navigateTo('settings'));
}

// --- Charts ---

let chartYear = null;
let chartMode = 'monthly';

function setupCharts() {
    // Get unique years
    const years = [...new Set(rawData.map(d => d.date.split('-')[0]))].sort().reverse();
    if (!chartYear && years.length > 0) chartYear = years[0];

    // Tab buttons for charts (Type + Year)
    const chartTabsHTML = `
        <div class="chart-controls">
            <div class="chart-tabs type-tabs">
                <button class="chip active" data-chart="water">수도</button>
                <button class="chip" data-chart="electricity">전기</button>
                <button class="chip" data-chart="gas">가스</button>
            </div>
            <div class="chart-tabs mode-tabs">
                <button class="chip ${chartMode === 'monthly' ? 'active' : ''}" data-mode="monthly">월별 사용량</button>
                <button class="chip ${chartMode === 'annual' ? 'active' : ''}" data-mode="annual">연간 누적</button>
            </div>
            <div class="chart-tabs year-tabs">
                ${years.map(y => `<button class="chip ${y === chartYear ? 'active' : ''}" data-year="${y}">${y}</button>`).join('')}
                <button class="chip ${chartYear === 'all' ? 'active' : ''}" data-year="all">전체</button>
            </div>
        </div>
        <div class="chart-container">
            <canvas id="mainChart"></canvas>
        </div>
    `;
    views.charts.innerHTML = chartTabsHTML;

    // Styles for Chips (Updated)
    if (!document.getElementById('chart-styles')) {
        const style = document.createElement('style');
        style.id = 'chart-styles';
        style.innerHTML = `
            .chart-controls {
                margin-bottom: 16px;
            }
            .chart-tabs {
                display: flex;
                gap: 8px;
                overflow-x: auto;
                padding-bottom: 8px;
            }
            .type-tabs {
                margin-bottom: 8px;
                border-bottom: 1px solid var(--md-sys-color-outline);
                padding-bottom: 8px;
            }
            .chip {
                border: 1px solid var(--md-sys-color-outline);
                background: transparent;
                color: var(--md-sys-color-on-surface);
                padding: 6px 12px;
                border-radius: 20px;
                font-size: 13px;
                cursor: pointer;
                white-space: nowrap;
                transition: all 0.2s;
            }
            .chip.active {
                background: var(--md-sys-color-primary);
                color: var(--md-sys-color-on-primary);
                border-color: var(--md-sys-color-primary);
            }
            .chart-container {
                background: #fff;
                padding: 10px;
                border-radius: 16px;
                box-shadow: var(--elevation-1);
                height: 50vh; /* Responsive height */
                min-height: 300px;
            }
        `;
        document.head.appendChild(style);
    }

    // Event listeners for Type chips
    const typeChips = views.charts.querySelectorAll('.type-tabs .chip');
    typeChips.forEach(chip => {
        chip.addEventListener('click', () => {
            typeChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            updateCharts();
        });
    });

    const modeChips = views.charts.querySelectorAll('.mode-tabs .chip');
    modeChips.forEach(chip => {
        chip.addEventListener('click', () => {
            modeChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            chartMode = chip.dataset.mode;
            updateCharts();
        });
    });

    // Event listeners for Year chips
    const yearChips = views.charts.querySelectorAll('.year-tabs .chip');
    yearChips.forEach(chip => {
        chip.addEventListener('click', () => {
            yearChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            chartYear = chip.dataset.year;
            updateCharts();
        });
    });
}

function updateCharts() {
    const activeTypeChip = views.charts.querySelector('.type-tabs .chip.active');
    if (activeTypeChip) {
        renderChart(activeTypeChip.dataset.chart);
    }
}

function renderChart(type) {
    const ctx = document.getElementById('mainChart').getContext('2d');

    const { labels } = calculateConsumption(rawData);

    // Create indices of data points that match the year
    const indices = [];
    labels.forEach((label, idx) => {
        if (chartYear === 'all' || label.startsWith(chartYear)) {
            indices.push(idx);
        }
    });

    const displayLabels = indices.map(i => labels[i]);

    // Destroy existing chart if any
    if (charts.main) {
        charts.main.destroy();
    }

    let datasets = [];
    let yAxisTitle = '';

    const getData = key => indices.map(i => {
        const [year, month] = labels[i].split('-').map(Number);
        return getUsage(rawData, year, month, [key], chartMode === 'annual');
    });

    if (type === 'water') {
        yAxisTitle = '수도 (m³)';
        datasets = [
            { label: 'Haus', data: getData('wasser_haus'), borderColor: colors.blueBorder, backgroundColor: colors.blue, tension: 0.1 }
        ];
    } else if (type === 'electricity') {
        yAxisTitle = '전기 (kWh)';
        datasets = [
            { label: 'Haus', data: getData('strom_haus'), borderColor: colors.orangeBorder, backgroundColor: colors.orange, tension: 0.1 },
            { label: 'Praxis', data: getData('strom_praxis'), borderColor: colors.purpleBorder, backgroundColor: colors.purple, tension: 0.1 }
        ];
    } else if (type === 'gas') {
        yAxisTitle = '가스 (m³)';
        datasets = [
            { label: 'Gas', data: getData('gas'), borderColor: colors.redBorder, backgroundColor: colors.red, tension: 0.1 }
        ];
    }

    charts.main = new Chart(ctx, {
        type: chartMode === 'monthly' ? 'bar' : 'line',
        data: {
            labels: displayLabels,
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        boxWidth: 12,
                        font: { size: 11 }
                    }
                }
            },
            scales: {
                y: {
                    title: {
                        display: true,
                        text: yAxisTitle
                    },
                    beginAtZero: true
                },
                x: {
                    rotation: 0, // Prevent label rotation if possible
                    ticks: {
                        maxRotation: 45,
                        minRotation: 0,
                        autoSkip: true,
                        maxTicksLimit: 12
                    }
                }
            }
        }
    });
}

// --- Data Management View ---

function renderDataView() {
    // Year selector
    const years = [...new Set(rawData.map(d => d.date.split('-')[0]))].sort().reverse();
    if (!currentYear) currentYear = years[0];

    const yearTabsHTML = `
        <div class="chart-tabs">
            ${years.map(y => `<button class="chip ${y === currentYear ? 'active' : ''}" data-year="${y}">${y}</button>`).join('')}
        </div>
        <div class="data-list"></div>
    `;

    views.data.innerHTML = yearTabsHTML;

    // Chips logic
    const chips = views.data.querySelectorAll('.chip');
    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            currentYear = chip.dataset.year;
            renderDataView(); // Re-render logic to update active class and list
        });
    });

    const listContainer = views.data.querySelector('.data-list');
    const yearData = rawData.filter(d => d.date.startsWith(currentYear));

    yearData.forEach(row => {
        // Find actual index in rawData to update
        const rawIndex = rawData.findIndex(d => d.date === row.date);

        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'summary-card data-card';
        const [year, month] = row.date.split('-').map(Number);
        const metrics = [
            ['전기 Haus', 'strom_haus', 'kWh'],
            ['가스', 'gas', 'm³'],
            ['수도 Haus', 'wasser_haus', 'm³']
        ];
        card.innerHTML = `
            <div class="data-header">
                <h3>${escapeHtml(row.date)}</h3>
                <span>검침 수정 <span class="material-icons-round">edit</span></span>
            </div>
            <div class="data-grid">
                ${metrics.map(([label, key, unit]) => {
                    const reading = getSafeValue(row[key]);
                    return `<div><small>${label}</small><strong>${formatUsage(getUsage(rawData, year, month, [key]), unit)}</strong><span>검침 ${reading !== null && Number.isFinite(reading) ? reading.toLocaleString('ko-KR', { maximumFractionDigits: 3 }) : '--'}</span></div>`;
                }).join('')}
            </div>
        `;

        card.addEventListener('click', () => {
            openEditModal(rawIndex);
        });

        listContainer.appendChild(card);
    });
}

function openEditModal(index) {
    const row = rawData[index];
    // Create modal if not exists
    let modal = document.getElementById('editModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'editModal';
        modal.className = 'modal';
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.5); z-index: 1000;
            display: flex; align-items: center; justify-content: center;
        `;
        document.body.appendChild(modal);
    }

    // Loading Overlay for OCR
    const loadingOverlay = document.createElement('div');
    loadingOverlay.className = 'loading-overlay';
    loadingOverlay.style.display = 'none';
    loadingOverlay.innerHTML = `
        <div class="spinner"></div>
        <div>숫자 인식 중...</div>
        <div style="font-size:12px; margin-top:10px; opacity:0.8;">잠시만 기다려주세요</div>
    `;
    modal.appendChild(loadingOverlay);

    const fields = [
        { key: 'wasser_haus', label: 'Wasser Haus' },
        { key: 'praxis_blau', label: 'Praxis Blau' },
        { key: 'praxis_rot', label: 'Praxis Rot' },
        { key: 'strom_haus', label: 'Strom Haus' },
        { key: 'strom_praxis', label: 'Strom Praxis' },
        { key: 'gas', label: 'Gas' }
    ];

    modal.innerHTML = `
        <div style="background:#fff; padding:20px; border-radius:16px; width:90%; max-width:400px; max-height:80vh; overflow-y:auto; position:relative;">
            <h2 style="margin-top:0;">수정: ${row.date}</h2>
            <form id="editForm">
                ${fields.map(f => `
                    <div style="margin-bottom:12px;">
                        <label style="display:block; font-size:12px; color:#666;">${f.label}</label>
                        <div class="input-group">
                            <div class="input-wrapper">
                                <input type="number" step="0.001" name="${f.key}" id="input-${f.key}" value="${row[f.key] || ''}" 
                                style="width:100%; padding:8px; border:1px solid #ddd; border-radius:4px;">
                            </div>
                            <button type="button" class="icon-btn scan-btn" data-target="input-${f.key}">
                                <span class="material-icons-round">photo_camera</span>
                            </button>
                        </div>
                    </div>
                `).join('')}
                <div style="display:flex; gap:10px; margin-top:20px;">
                    <button type="button" id="cancelEdit" style="flex:1; padding:10px; border:none; background:#eee; border-radius:8px;">취소</button>
                    <button type="submit" style="flex:1; padding:10px; border:none; background:var(--md-sys-color-primary); color:#fff; border-radius:8px;">저장</button>
                </div>
            </form>
            <input type="file" id="ocrCameraInput" accept="image/*" capture="environment" style="display:none;">
            <input type="file" id="ocrGalleryInput" accept="image/*" style="display:none;">
        </div>
    `;

    // Re-append loading overlay to the new innerHTML structure (or specifically to body/modal)
    // Actually, setting innerHTML wipes it. Let's append it to body or handle it differently.
    // Better: Append it to document.body temporarily or just inside the modal wrapper after innerHTML.
    document.body.appendChild(loadingOverlay);

    // Logic
    const ocrCameraInput = modal.querySelector('#ocrCameraInput');
    const ocrGalleryInput = modal.querySelector('#ocrGalleryInput');
    const ocrInputs = [ocrCameraInput, ocrGalleryInput];
    let activeOcrInput = null;
    let currentTargetInputId = null;

    // Camera Buttons
    modal.querySelectorAll('.scan-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (window.location.protocol === 'file:') {
                alert('파일을 직접 열면 브라우저가 OCR 서버 연결을 차단합니다.\nhttp://127.0.0.1:8765/ 에서 앱을 열어 주세요.');
                return;
            }
            if (!window.CLOUD_OCR_ENDPOINT) {
                alert('클라우드 OCR 주소가 설정되지 않았습니다. CLOUD_OCR_SETUP.md 안내를 확인해 주세요.');
                return;
            }
            currentTargetInputId = btn.dataset.target;

            const sourcePicker = document.createElement('div');
            sourcePicker.setAttribute('role', 'dialog');
            sourcePicker.setAttribute('aria-modal', 'true');
            sourcePicker.setAttribute('aria-labelledby', 'photoSourceTitle');
            sourcePicker.style.cssText = `
                position:fixed; inset:0; z-index:1400; display:flex;
                align-items:center; justify-content:center; padding:20px;
                background:rgba(0,0,0,0.5);
            `;
            sourcePicker.innerHTML = `
                <div style="width:100%; max-width:360px; padding:20px; border-radius:16px; background:#fff;">
                    <h2 id="photoSourceTitle" style="margin:0 0 16px;">사진 선택</h2>
                    <button type="button" data-source="camera" style="width:100%; padding:12px; margin-bottom:8px; border:0; border-radius:8px; background:var(--md-sys-color-primary); color:#fff;">사진 촬영</button>
                    <button type="button" data-source="gallery" style="width:100%; padding:12px; margin-bottom:8px; border:1px solid var(--md-sys-color-outline); border-radius:8px; background:#fff; color:var(--md-sys-color-on-surface);">기존 사진 선택</button>
                    <button type="button" data-source="cancel" style="width:100%; padding:10px; border:0; border-radius:8px; background:#eee;">취소</button>
                </div>
            `;
            document.body.appendChild(sourcePicker);

            const closeSourcePicker = () => sourcePicker.remove();
            sourcePicker.querySelector('[data-source="camera"]').addEventListener('click', () => {
                closeSourcePicker();
                activeOcrInput = ocrCameraInput;
                activeOcrInput.value = '';
                activeOcrInput.click();
            });
            sourcePicker.querySelector('[data-source="gallery"]').addEventListener('click', () => {
                closeSourcePicker();
                activeOcrInput = ocrGalleryInput;
                activeOcrInput.value = '';
                activeOcrInput.click();
            });
            sourcePicker.querySelector('[data-source="cancel"]').addEventListener('click', closeSourcePicker);
        });
    });

    // OCR Handler
    ocrInputs.forEach((input) => input.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        activeOcrInput = e.currentTarget;

        // Create Crop Modal
        let cropModal = document.getElementById('cropModal');
        if (!cropModal) {
            cropModal = document.createElement('div');
            cropModal.id = 'cropModal';
            cropModal.className = 'crop-modal';
            document.body.appendChild(cropModal);
        }

        const imageUrl = URL.createObjectURL(file);
        cropModal.innerHTML = `
            <div class="crop-header">
                <h3>계량기 숫자 크롭</h3>
                <p style="color: #ffb300; font-weight: bold; margin-top: 5px; font-size: 12px; line-height: 1.4; padding: 0 8px;">
                    ① 필요하면 회전 버튼으로 숫자판을 가로로 맞추세요<br>
                    ② "범위 다시 선택"을 누른 뒤 숫자 영역을 드래그하세요<br>
                    ③ 선택 안쪽은 이동하고 모서리로 크기를 조절할 수 있어요
                    ${currentTargetInputId === 'input-strom_haus' || currentTargetInputId === 'input-strom_praxis'
                        ? '<br>④ 빨간 칸의 테두리까지 포함해 주세요' : ''}
                </p>
                <div style="display:flex; align-items:center; justify-content:center; gap:8px; margin-top:10px; flex-wrap: wrap;">
                    <button type="button" id="rotateLeft5" style="background:rgba(255,255,255,0.2); border:none; color:white; padding:7px 12px; border-radius:8px; font-size:20px; cursor:pointer;" title="5° 반시계 회전">↺</button>
                    <button type="button" id="rotateLeft1" style="background:rgba(255,255,255,0.15); border:none; color:white; padding:7px 10px; border-radius:8px; font-size:13px; cursor:pointer;" title="1° 반시계 회전">-1°</button>
                    <span id="rotateAngleLabel" style="color:white; font-size:13px; min-width:40px; text-align:center;">0°</span>
                    <button type="button" id="rotateRight1" style="background:rgba(255,255,255,0.15); border:none; color:white; padding:7px 10px; border-radius:8px; font-size:13px; cursor:pointer;" title="1° 시계 회전">+1°</button>
                    <button type="button" id="rotateRight5" style="background:rgba(255,255,255,0.2); border:none; color:white; padding:7px 12px; border-radius:8px; font-size:20px; cursor:pointer;" title="5° 시계 회전">↻</button>
                    <button type="button" id="rotateReset" style="background:rgba(255,100,100,0.4); border:none; color:white; padding:7px 10px; border-radius:8px; font-size:12px; cursor:pointer;">초기화</button>
                    <button type="button" id="cropReselect" style="background:rgba(0,150,136,0.8); border:none; color:white; padding:7px 10px; border-radius:8px; font-size:12px; cursor:pointer;">범위 다시 선택</button>
                </div>
            </div>
            <div class="crop-container">
                <img id="cropImage" src="${imageUrl}">
            </div>
            <div class="crop-footer">
                <button type="button" class="crop-cancel-btn" id="cropCancel">취소</button>
                <button type="button" class="crop-confirm-btn" id="cropConfirm">인식 시작</button>
            </div>
        `;

        const cropImage = cropModal.querySelector('#cropImage');
        let cropper;
        let currentAngle = 0;

        const updateAngleLabel = () => {
            cropModal.querySelector('#rotateAngleLabel').textContent = `${currentAngle}°`;
        };

        cropImage.onload = () => {
            cropper = new Cropper(cropImage, {
                aspectRatio: NaN, // Free-form crop after rotation
                viewMode: 1,
                autoCropArea: 1,
                dragMode: 'move',
                background: false,
                rotatable: true,
                minCropBoxWidth: 40,
                minCropBoxHeight: 20,
                ready: () => {
                    currentAngle = cropper.getData().rotate || 0;
                    updateAngleLabel();
                }
            });
        };

        // Rotation button event listeners
        cropModal.querySelector('#rotateLeft5').addEventListener('click', () => {
            currentAngle -= 5;
            cropper && cropper.rotateTo(currentAngle);
            updateAngleLabel();
        });
        cropModal.querySelector('#rotateLeft1').addEventListener('click', () => {
            currentAngle -= 1;
            cropper && cropper.rotateTo(currentAngle);
            updateAngleLabel();
        });
        cropModal.querySelector('#rotateRight1').addEventListener('click', () => {
            currentAngle += 1;
            cropper && cropper.rotateTo(currentAngle);
            updateAngleLabel();
        });
        cropModal.querySelector('#rotateRight5').addEventListener('click', () => {
            currentAngle += 5;
            cropper && cropper.rotateTo(currentAngle);
            updateAngleLabel();
        });
        cropModal.querySelector('#rotateReset').addEventListener('click', () => {
            currentAngle = 0;
            cropper && cropper.rotateTo(0);
            updateAngleLabel();
        });
        cropModal.querySelector('#cropReselect').addEventListener('click', () => {
            if (!cropper) return;
            cropper.clear();
            cropper.setDragMode('crop');
        });

        const cleanupCrop = () => {
            if (cropper) {
                cropper.destroy();
            }
            cropModal.remove();
            URL.revokeObjectURL(imageUrl);
            activeOcrInput.value = '';
            activeOcrInput = null;
        };

        cropModal.querySelector('#cropCancel').onclick = cleanupCrop;

        cropModal.querySelector('#cropConfirm').onclick = async () => {
            if (!cropper) return;

            let canvasRaw;
            try {
                canvasRaw = getOcrCroppedCanvas(cropper);
            } catch (error) {
                alert(error.message);
                return;
            }

            // Show loading state while the cropped image is sent for OCR.
            loadingOverlay.style.display = 'flex';
            loadingOverlay.innerHTML = `
                <div class="spinner"></div>
                <div>클라우드 OCR 처리 중...</div>
                <div style="font-size:12px; margin-top:10px; opacity:0.8;">잠시만 기다려주세요</div>
            `;

            // Close crop UI immediately
            cleanupCrop();

            try {
                let srcCanvas = canvasRaw;

                if (canvasRaw.height > canvasRaw.width) {
                    srcCanvas = document.createElement('canvas');
                    srcCanvas.width = canvasRaw.height;
                    srcCanvas.height = canvasRaw.width;
                    const ctxRot = srcCanvas.getContext('2d');
                    ctxRot.translate(srcCanvas.width / 2, srcCanvas.height / 2);
                    ctxRot.rotate(Math.PI / 2);
                    ctxRot.drawImage(canvasRaw, -canvasRaw.width / 2, -canvasRaw.height / 2);
                }

                const scale = Math.min(
                    Math.max(1, 600 / srcCanvas.width, 80 / srcCanvas.height),
                    3000 / srcCanvas.width
                );
                if (scale !== 1) {
                    const resizedCanvas = document.createElement('canvas');
                    resizedCanvas.width = Math.max(1, Math.round(srcCanvas.width * scale));
                    resizedCanvas.height = Math.max(1, Math.round(srcCanvas.height * scale));
                    const resizedContext = resizedCanvas.getContext('2d');
                    resizedContext.drawImage(srcCanvas, 0, 0, resizedCanvas.width, resizedCanvas.height);
                    srcCanvas = resizedCanvas;
                }

                const isElectric = currentTargetInputId === 'input-strom_haus' ||
                    currentTargetInputId === 'input-strom_praxis';
                let redFrameDetected = false;
                if (isElectric) {
                    const detectionCanvas = document.createElement('canvas');
                    const detectionScale = Math.min(1, 600 / srcCanvas.width, 600 / srcCanvas.height);
                    detectionCanvas.width = Math.max(1, Math.round(srcCanvas.width * detectionScale));
                    detectionCanvas.height = Math.max(1, Math.round(srcCanvas.height * detectionScale));
                    const detectionContext = detectionCanvas.getContext('2d');
                    detectionContext.drawImage(srcCanvas, 0, 0, detectionCanvas.width, detectionCanvas.height);
                    redFrameDetected = hasElectricRedFrame(detectionContext.getImageData(
                        0, 0, detectionCanvas.width, detectionCanvas.height
                    ));
                }

                const imageBlob = await new Promise((resolve, reject) => {
                    srcCanvas.toBlob(blob => {
                        if (blob) {
                            resolve(blob);
                        } else {
                            reject(new Error('크롭 이미지를 변환하지 못했습니다.'));
                        }
                    }, 'image/jpeg', 0.92);
                });
                const imageDataUrl = await new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(reader.result);
                    reader.onerror = () => reject(reader.error || new Error('이미지를 읽지 못했습니다.'));
                    reader.readAsDataURL(imageBlob);
                });
                const imageBase64 = String(imageDataUrl).split(',', 2)[1];
                if (!imageBase64) {
                    throw new Error('이미지 데이터를 준비하지 못했습니다.');
                }

                const response = await fetch(window.CLOUD_OCR_ENDPOINT, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ imageBase64, mimeType: imageBlob.type })
                });
                let ocrResult;
                try {
                    ocrResult = await response.json();
                } catch {
                    throw new Error('OCR 서버에서 올바른 응답을 받지 못했습니다.');
                }
                if (!response.ok) {
                    throw new Error(ocrResult.error || `OCR 서버 오류 (${response.status})`);
                }

                let candidates = getOcrCandidates(ocrResult, currentTargetInputId);
                const electricDecimal = isElectric
                    ? getElectricDecimalCandidate(ocrResult, candidates, redFrameDetected)
                    : null;
                if (electricDecimal) candidates = [electricDecimal, ...candidates];
                if (!candidates.length) {
                    const recognizedText = typeof ocrResult.text === 'string' ? ocrResult.text.trim().slice(0, 200) : '';
                    alert(`숫자 후보를 찾지 못했습니다.${recognizedText ? `\n인식 결과: ${recognizedText}` : ''}\n숫자판을 더 크게 크롭하고 초점을 맞춰 다시 시도해 주세요.`);
                    return;
                }

                if (currentTargetInputId) {
                    const resultOverlay = document.createElement('div');
                    resultOverlay.style.cssText = `
                        position:fixed; inset:0; z-index:2100; display:flex;
                        align-items:center; justify-content:center; padding:20px;
                        background:rgba(0,0,0,0.55);
                    `;

                    const resultPanel = document.createElement('div');
                    resultPanel.style.cssText = `
                        width:100%; max-width:360px; padding:20px; border-radius:16px;
                        background:#fff; color:#001f25; box-shadow:0 8px 24px rgba(0,0,0,0.25);
                    `;

                    const resultHeading = document.createElement('h3');
                    resultHeading.textContent = '인식된 계량기 숫자';
                    resultHeading.style.cssText = 'margin:0 0 8px; font-size:18px;';

                    const resultDescription = document.createElement('p');
                    resultDescription.textContent = currentTargetInputId === 'input-gas'
                        ? '숫자와 소수점 위치를 계량기와 비교해 주세요. 소수점이 없거나 위치가 틀리면 빨간 영역의 숫자 개수를 선택하거나 직접 수정하세요.'
                        : '계량기와 비교해 소수점 위치를 확인하고, 필요하면 직접 수정해 주세요.';
                    if (electricDecimal) {
                        resultDescription.textContent = '빨간 칸을 감지해 마지막 숫자를 소수 첫째 자리로 제안했습니다. 빠진 숫자가 없는지 계량기와 반드시 비교해 주세요.';
                    } else if (isElectric && !redFrameDetected) {
                        resultDescription.textContent = '빨간 칸을 확인하지 못했습니다. 테두리를 포함해 다시 크롭하거나 소수점을 직접 수정해 주세요.';
                    } else if (isElectric && !/[.,]/.test(ocrResult.text || '')) {
                        resultDescription.textContent = '빨간 칸을 감지했지만 OCR 숫자를 명확히 확인하지 못했습니다. 계량기와 비교해 소수점을 직접 수정해 주세요.';
                    }
                    resultDescription.style.cssText = 'margin:0 0 14px; font-size:14px; color:#41474d;';

                    const recognizedText = document.createElement('p');
                    recognizedText.textContent = `OCR 원본: ${typeof ocrResult.text === 'string' ? ocrResult.text.trim().slice(0, 200) : ''}`;
                    recognizedText.style.cssText = 'margin:0 0 14px; font-size:12px; color:#41474d; white-space:pre-wrap; overflow-wrap:anywhere;';

                    const candidateSelect = document.createElement('select');
                    candidateSelect.setAttribute('aria-label', '인식 숫자 후보');
                    candidateSelect.style.cssText = `
                        width:100%; margin-bottom:12px; padding:10px; border:1px solid #72787e;
                        border-radius:8px; font-size:16px; box-sizing:border-box;
                        ${candidates.length > 1 ? '' : 'display:none;'}
                    `;
                    candidates.forEach(candidate => {
                        const option = document.createElement('option');
                        option.value = candidate;
                        option.textContent = candidate;
                        candidateSelect.appendChild(option);
                    });

                    const resultInput = document.createElement('input');
                    resultInput.type = 'text';
                    resultInput.inputMode = 'decimal';
                    resultInput.autocomplete = 'off';
                    resultInput.value = candidates[0];
                    resultInput.setAttribute('aria-label', '인식된 계량기 숫자');
                    resultInput.style.cssText = `
                        width:100%; padding:12px; border:1px solid #72787e; border-radius:8px;
                        font-size:24px; box-sizing:border-box;
                    `;
                    let decimalSelect;
                    let decimalLabel;
                    if (currentTargetInputId === 'input-gas') {
                        decimalLabel = document.createElement('label');
                        decimalLabel.textContent = '빨간 영역의 숫자 개수 (소수 자릿수)';
                        decimalLabel.style.cssText = 'display:block; margin:0 0 6px; font-size:14px;';
                        decimalSelect = document.createElement('select');
                        decimalSelect.setAttribute('aria-label', '빨간 영역의 숫자 개수');
                        decimalSelect.style.cssText = 'width:100%; margin-bottom:12px; padding:10px; border:1px solid #72787e; border-radius:8px; font-size:16px;';
                        [
                            ['', '선택하세요'],
                            ['1', '1자리'],
                            ['2', '2자리'],
                            ['3', '3자리']
                        ].forEach(([value, label]) => {
                            const option = document.createElement('option');
                            option.value = value;
                            option.textContent = label;
                            decimalSelect.appendChild(option);
                        });
                        decimalSelect.addEventListener('change', () => {
                            if (!decimalSelect.value) return;
                            try {
                                resultInput.value = insertGasDecimal(resultInput.value, Number(decimalSelect.value));
                            } catch (error) {
                                alert(error.message);
                                decimalSelect.value = '';
                                resultInput.focus();
                            }
                        });
                        resultInput.addEventListener('input', () => {
                            decimalSelect.value = '';
                        });
                    }
                    candidateSelect.addEventListener('change', () => {
                        resultInput.value = candidateSelect.value;
                        if (decimalSelect) decimalSelect.value = '';
                    });

                    const resultActions = document.createElement('div');
                    resultActions.style.cssText = 'display:flex; gap:8px; margin-top:16px;';

                    const dismissButton = document.createElement('button');
                    dismissButton.type = 'button';
                    dismissButton.textContent = '취소';
                    dismissButton.style.cssText = 'flex:1; padding:11px; border:0; border-radius:8px; background:#eee;';
                    dismissButton.addEventListener('click', () => resultOverlay.remove());

                    const applyButton = document.createElement('button');
                    applyButton.type = 'button';
                    applyButton.textContent = '입력칸에 적용';
                    applyButton.style.cssText = 'flex:1; padding:11px; border:0; border-radius:8px; background:#006495; color:#fff;';
                    applyButton.addEventListener('click', () => {
                        const confirmedValue = resultInput.value.trim().replace(',', '.');
                        if (!/^\d+(?:\.\d{1,3})?$/.test(confirmedValue)) {
                            alert('숫자와 소수점 이하 최대 3자리를 입력해 주세요.');
                            resultInput.focus();
                            return;
                        }

                        const targetInput = modal.querySelector(`#${currentTargetInputId}`);
                        if (targetInput) {
                            targetInput.value = confirmedValue;
                            targetInput.style.backgroundColor = '#e8f5e9';
                            setTimeout(() => targetInput.style.backgroundColor = '#fff', 700);
                        }
                        resultOverlay.remove();
                    });

                    resultActions.append(dismissButton, applyButton);
                    resultPanel.append(resultHeading, resultDescription, recognizedText, candidateSelect);
                    if (decimalSelect) resultPanel.append(decimalLabel, decimalSelect);
                    resultPanel.append(resultInput, resultActions);
                    resultOverlay.appendChild(resultPanel);
                    document.body.appendChild(resultOverlay);
                    resultInput.focus();
                    resultInput.select();
                } else {
                    alert('숫자를 인식하지 못했습니다.\n이미지를 회전하여 숫자판을 가로로 맞추고, 숫자판 영역만 크롭해 주세요.');
                }


            } catch (err) {
                console.error(err);
                alert('클라우드 OCR 처리 중 오류가 발생했습니다: ' + err.message);
            } finally {
                loadingOverlay.innerHTML = `
                    <div class="spinner"></div>
                    <div>클라우드 OCR 처리 중...</div>
                    <div style="font-size:12px; margin-top:10px; opacity:0.8;">잠시만 기다려주세요</div>
                `;
                loadingOverlay.style.display = 'none';
            }
        };
    }));

    // Form Handlers
    modal.querySelector('#cancelEdit').onclick = () => {
        modal.remove();
        loadingOverlay.remove();
    };
    modal.querySelector('#editForm').onsubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        fields.forEach(f => {
            const val = formData.get(f.key);
            rawData[index][f.key] = val === '' ? null : parseFloat(val);
        });
        saveData();
        modal.remove();
        loadingOverlay.remove();
        renderDataView();
    };
}

// --- Settings ---

function setupSettings() {
    views.settings.innerHTML = `
        <form id="contractForm" class="contract-form">
            <p class="settings-intro">연간 사용량은 1월부터 12월까지의 검침을 기준으로 합니다. 목표와 선납금은 직접 입력해 주세요.</p>
            ${[
                ['electricity', '전기', 'kWh'],
                ['gas', '가스', 'm³'],
                ['water', '수도', 'm³']
            ].map(([type, label, unit]) => `
                <section class="section-card">
                    <h2 class="settings-title">${label} 계약</h2>
                    <label class="setting-row"><span>공급사</span><input name="${type}-provider" type="text" maxlength="100" placeholder="미설정"></label>
                    <label class="setting-row"><span>Tarif 이름</span><input name="${type}-tarif" type="text" maxlength="100" placeholder="미설정"></label>
                    <label class="setting-row"><span>연간 목표 (${unit})</span><input name="${type}-target" type="number" min="0.001" step="any" inputmode="decimal" placeholder="미설정"></label>
                    ${type === 'water' ? '<p class="setting-hint">전년 전체 검침이 있으면 전년 사용량을 우선 기준으로 표시합니다.</p>' : ''}
                    ${type === 'electricity' ? `<label class="setting-row"><span>전기 계량기 범위</span><select name="electricity-scope"><option value="haus">Haus</option><option value="total">Haus + Praxis</option></select></label>` : ''}
                    <label class="setting-row"><span>월 Abschlag (€)</span><input name="${type}-abschlag" type="number" min="0" step="any" inputmode="decimal" placeholder="미설정"></label>
                </section>
            `).join('')}
            <button type="submit" class="save-contracts">계약 설정 저장</button>
        </form>
        <div class="summary-card" style="background-color:#fff; color:#000;">
            <h2 style="border-bottom:1px solid #eee; padding-bottom:10px; margin-bottom:10px;">데이터 관리</h2>
            <p class="setting-hint">CSV에는 검침 기록만 포함됩니다. 계약 설정은 이 기기에 별도로 저장됩니다.</p>
            <button class="nav-item" id="exportBtn" style="width:100%; text-align:left; flex-direction:row; justify-content:flex-start; margin-bottom:10px;">
                <span class="material-icons-round">download</span>
                <span class="nav-label" style="font-size:16px; margin-left:10px;">CSV로 내보내기</span>
            </button>
             <button class="nav-item" id="importBtn" style="width:100%; text-align:left; flex-direction:row; justify-content:flex-start;">
                <span class="material-icons-round">upload</span>
                <span class="nav-label" style="font-size:16px; margin-left:10px;">CSV 불러오기</span>
                <input type="file" id="csvInput" style="display:none;" accept=".csv">
            </button>
        </div>
        
         <div class="summary-card" style="background-color:#fff; color:#000; margin-top:20px;">
            <h2 style="border-bottom:1px solid #eee; padding-bottom:10px; margin-bottom:10px;">앱 정보</h2>
            <p>버전: 1.0.0 (PWA)</p>
            <button id="resetBtn" style="background:#ffebee; color:#c62828; border:none; padding:10px; border-radius:8px; width:100%;">데이터 초기화</button>
        </div>
    `;

    const form = document.getElementById('contractForm');
    for (const [type, config] of Object.entries(contracts)) {
        for (const key of ['provider', 'tarif', 'target', 'abschlag']) {
            form.elements[`${type}-${key}`].value = config[key] === null ? '' : config[key];
        }
    }
    form.elements['electricity-scope'].value = contracts.electricity.scope;
    form.addEventListener('submit', event => {
        event.preventDefault();
        const next = {};
        for (const type of Object.keys(contracts)) {
            const target = form.elements[`${type}-target`].value;
            const abschlag = form.elements[`${type}-abschlag`].value;
            next[type] = {
                provider: form.elements[`${type}-provider`].value.trim(),
                tarif: form.elements[`${type}-tarif`].value.trim(),
                target: target === '' ? null : Number(target),
                abschlag: abschlag === '' ? null : Number(abschlag)
            };
        }
        next.electricity.scope = form.elements['electricity-scope'].value;
        try {
            localStorage.setItem(CONTRACT_STORAGE_KEY, JSON.stringify(next));
            contracts = next;
            renderDashboard();
            alert('계약 설정을 저장했습니다.');
        } catch (error) {
            console.error('계약 설정을 저장하지 못했습니다.', error);
            alert('계약 설정을 저장하지 못했습니다. 저장 공간을 확인해 주세요.');
        }
    });

    // Export
    document.getElementById('exportBtn').addEventListener('click', () => {
        const headers = ["Month", "Wasser Haus", "Praxis Blau", "Praxis Rot", "Strom Haus", "Strom Praxis", "Gas"];
        let csvContent = "data:text/csv;charset=utf-8," + headers.join(",") + "\n";

        rawData.forEach(row => {
            let r = [
                row.date,
                row.wasser_haus, row.praxis_blau, row.praxis_rot,
                row.strom_haus, row.strom_praxis, row.gas
            ].map(v => v === null ? "" : v).join(",");
            csvContent += r + "\n";
        });

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `utility_data_${new Date().toISOString().slice(0, 10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });

    // Import
    const fileInput = document.getElementById('csvInput');
    document.getElementById('importBtn').addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const text = e.target.result;
            const lines = text.split('\n');
            const newRawData = []; // You might want to merge, but simpler to replace or append carefully.

            // Allow simplified logic: Replace matching dates, add new ones
            // Skip header
            for (let i = 1; i < lines.length; i++) {
                const line = lines[i].trim();
                if (!line) continue;
                const cols = line.split(',');
                if (cols.length < 7) continue;

                newRawData.push({
                    date: normalizeDate(cols[0]),
                    wasser_haus: getSafeValue(cols[1]),
                    praxis_blau: getSafeValue(cols[2]),
                    praxis_rot: getSafeValue(cols[3]),
                    strom_haus: getSafeValue(cols[4]),
                    strom_praxis: getSafeValue(cols[5]),
                    gas: getSafeValue(cols[6])
                });
            }

            // Merge strategy: Update existing by date, push new
            newRawData.forEach(newItem => {
                const idx = rawData.findIndex(d => d.date === newItem.date);
                if (idx > -1) {
                    rawData[idx] = newItem;
                } else {
                    rawData.push(newItem);
                }
            });

            // Update currentYear to the latest imported year
            const years = [...new Set(rawData.map(d => d.date.split('-')[0]))].sort().reverse();
            if (years.length > 0) currentYear = years[0];
            if (years.length > 0) chartYear = years[0]; // Also update chart year

            saveData();
            alert('데이터 불러오기 완료');
            renderDataView(); // Force refresh
            setupCharts();    // Force refresh tabs
        };
        reader.readAsText(file);
    });

    // Reset
    document.getElementById('resetBtn').addEventListener('click', () => {
        if (confirm('모든 데이터를 초기화하시겠습니까? (되돌릴 수 없습니다)')) {
            rawData = JSON.parse(JSON.stringify(defaultData));
            saveData();
            alert('초기화되었습니다.');
            // Force refresh
            renderDataView();
            setupCharts();
        }
    });

    // Add Year via FAB
    fab.addEventListener('click', () => {
        if (activeView === 'data') {
            addNextYear();
        }
    });
}

function addNextYear() {
    // 1. Find max year
    const years = [...new Set(rawData.map(d => d.date.split('-')[0]))].map(Number);
    const maxYear = years.length > 0 ? Math.max(...years) : new Date().getFullYear();
    const nextYear = maxYear + 1;

    // 2. Generate 12 months
    for (let m = 1; m <= 12; m++) {
        rawData.push({
            date: `${nextYear}-${m}`,
            wasser_haus: null,
            praxis_blau: null,
            praxis_rot: null,
            strom_haus: null,
            strom_praxis: null,
            gas: null
        });
    }

    // 3. Update State
    currentYear = String(nextYear);
    chartYear = String(nextYear);

    // 4. Save & Render
    saveData();
    renderDataView();
    setupCharts();

    // 5. Feedback
    alert(`${nextYear}년 데이터가 추가되었습니다.`);
}

// Start
document.addEventListener('DOMContentLoaded', init);
