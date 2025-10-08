//Nav bar
window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 200) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

// ===== Utility: seeded RNG (deterministic per bus) =====
function cyrb53(str, seed = 0) {
    let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
    for (let i = 0, ch; i < str.length; i++) {
        ch = str.charCodeAt(i);
        h1 = Math.imul(h1 ^ ch, 2654435761);
        h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}
function mulberry32(a) { return function () { var t = a += 0x6D2B79F5; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; } }

// ===== Data: cities & demo buses =====
const CITIES = {
    "Delhi": { lat: 28.6139, lng: 77.2090 },
    "Gurugram": { lat: 28.4595, lng: 77.0266 },
    "Manesar": { lat: 28.3571, lng: 76.9366 },
    "Dharuhera": { lat: 28.2105, lng: 76.7900 },
    "Neemrana": { lat: 27.9889, lng: 76.3841 },
    "Behror": { lat: 27.8887, lng: 76.2816 },
    "Kotputli": { lat: 27.7055, lng: 76.1990 },
    "Shahpura": { lat: 27.3902, lng: 75.9594 },
    "Jaipur": { lat: 26.9124, lng: 75.7873 },

    "Mumbai": { lat: 19.0760, lng: 72.8777 },
    "Sion": { lat: 19.0425, lng: 72.8619 },
    "Vashi": { lat: 19.0771, lng: 73.0007 },
    "Panvel": { lat: 18.9894, lng: 73.1175 },
    "Khalapur": { lat: 18.8439, lng: 73.3369 },
    "Lonavala": { lat: 18.7557, lng: 73.4091 },
    "Khandala": { lat: 18.7581, lng: 73.3333 },
    "Talegaon": { lat: 18.7350, lng: 73.6755 },
    "Pimpri": { lat: 18.6283, lng: 73.7997 },
    "Pune": { lat: 18.5204, lng: 73.8567 },

    "Bengaluru": { lat: 12.9716, lng: 77.5946 },
    "Hosur": { lat: 12.7409, lng: 77.8253 },
    "Krishnagiri": { lat: 12.5190, lng: 78.2137 },
    "Vaniyambadi": { lat: 12.6819, lng: 78.6202 },
    "Ambur": { lat: 12.7916, lng: 78.7167 },
    "Vellore": { lat: 12.9165, lng: 79.1325 },
    "Ranipet": { lat: 12.9449, lng: 79.3190 },
    "Kanchipuram": { lat: 12.8342, lng: 79.7036 },
    "Sriperumbudur": { lat: 12.9698, lng: 79.9485 },
    "Chennai": { lat: 13.0827, lng: 80.2707 },

    "Hyderabad": { lat: 17.3850, lng: 78.4867 },
    "Narketpally": { lat: 17.1833, lng: 79.2000 },
    "Suryapet": { lat: 17.1500, lng: 79.6167 },
    "Kodad": { lat: 16.9833, lng: 79.9667 },
    "Khammam": { lat: 17.2473, lng: 80.1514 },
    "Nandigama": { lat: 16.7833, lng: 80.3000 },
    "Gannavaram": { lat: 16.5400, lng: 80.8000 },
    "Vijayawada": { lat: 16.5062, lng: 80.6480 },

    "Ahmedabad": { lat: 23.0225, lng: 72.5714 },
    "Anand": { lat: 22.5645, lng: 72.9289 },
    "Nadiad": { lat: 22.6939, lng: 72.8636 },
    "Bharuch": { lat: 21.7057, lng: 72.9959 },
    "Ankleshwar": { lat: 21.6269, lng: 72.9905 },
    "Kamrej": { lat: 21.2701, lng: 72.9576 },
    "Navsari": { lat: 20.9467, lng: 72.9520 },
    "Surat": { lat: 21.1702, lng: 72.8311 }
};

// Predefined buses with fixed routes
const BUSES = [
    { id: "IN-BUS-3388", number: "3388", label: "IN-BUS-3388 — Delhi → Jaipur", from: "Delhi", to: "Jaipur", durationMin: 300 },
    { id: "MH-EXP-1021", number: "1021", label: "MH-EXP-1021 — Mumbai → Pune", from: "Mumbai", to: "Pune", durationMin: 210 },
    { id: "KA-VOL-5523", number: "5523", label: "KA-VOL-5523 — Bengaluru → Chennai", from: "Bengaluru", to: "Chennai", durationMin: 360 },
    { id: "TS-SUP-7744", number: "7744", label: "TS-SUP-7744 — Hyderabad → Vijayawada", from: "Hyderabad", to: "Vijayawada", durationMin: 300 },
    { id: "GJ-RAP-6632", number: "6632", label: "GJ-RAP-6632 — Ahmedabad → Surat", from: "Ahmedabad", to: "Surat", durationMin: 240 },
    { id: "RJ-DEL-8842", number: "8842", label: "RJ-DEL-8842 — Jaipur → Delhi", from: "Jaipur", to: "Delhi", durationMin: 320 },
    { id: "MH-MAA-7780", number: "7780", label: "MH-MAA-7780 — Pune → Mumbai", from: "Pune", to: "Mumbai", durationMin: 210 },
];

// Candidate stations between routes
const ROUTE_CANDIDATES = {
    "Delhi|Jaipur": ["Gurugram", "Manesar", "Dharuhera", "Neemrana", "Behror", "Kotputli", "Shahpura"],
    "Jaipur|Delhi": ["Shahpura", "Kotputli", "Behror", "Neemrana", "Dharuhera", "Manesar", "Gurugram"],
    "Mumbai|Pune": ["Sion", "Vashi", "Panvel", "Khalapur", "Lonavala", "Khandala", "Talegaon", "Pimpri"],
    "Pune|Mumbai": ["Pimpri", "Talegaon", "Khandala", "Lonavala", "Khalapur", "Panvel", "Vashi", "Sion"],
    "Bengaluru|Chennai": ["Hosur", "Krishnagiri", "Vaniyambadi", "Ambur", "Vellore", "Ranipet", "Kanchipuram", "Sriperumbudur"],
    "Chennai|Bengaluru": ["Sriperumbudur", "Kanchipuram", "Ranipet", "Vellore", "Ambur", "Vaniyambadi", "Krishnagiri", "Hosur"],
    "Hyderabad|Vijayawada": ["Narketpally", "Suryapet", "Kodad", "Khammam", "Nandigama", "Gannavaram"],
    "Vijayawada|Hyderabad": ["Gannavaram", "Nandigama", "Khammam", "Kodad", "Suryapet", "Narketpally"],
    "Ahmedabad|Surat": ["Anand", "Nadiad", "Bharuch", "Ankleshwar", "Kamrej", "Navsari"],
    "Surat|Ahmedabad": ["Navsari", "Kamrej", "Ankleshwar", "Bharuch", "Nadiad", "Anand"]
};

// ===== Searchable Dropdown =====
const busInput = document.getElementById('busSearch');
const sugg = document.getElementById('suggestions');
const busSelector = document.getElementById('busSelector');

function renderSuggestions(query = "") {
    const q = query.trim().toLowerCase();
    const onlyDigits = q.replace(/\D/g, '');
    const items = BUSES.filter(b => {
        const text = (b.id + " " + b.number + " " + b.label).toLowerCase();
        return q === '' || text.includes(q) || (onlyDigits && b.number.includes(onlyDigits));
    });
    if (items.length === 0) { sugg.style.display = 'none'; sugg.innerHTML = ''; return; }
    sugg.innerHTML = items.map(b => `
        <div class="suggestion-item" data-id="${b.id}">
          <span>${b.label}</span>
          <small>#${b.number}</small>
        </div>`).join('');
    sugg.style.display = 'block';
}

busInput.addEventListener('input', (e) => { renderSuggestions(e.target.value); });
busInput.addEventListener('focus', () => { renderSuggestions(busInput.value); });
document.addEventListener('click', (e) => { if (!busSelector.contains(e.target)) sugg.style.display = 'none'; });
sugg.addEventListener('click', (e) => {
    const item = e.target.closest('.suggestion-item');
    if (!item) return; const bus = BUSES.find(b => b.id === item.dataset.id);
    busInput.value = bus.label; busInput.dataset.busId = bus.id; sugg.style.display = 'none';
});

// ===== Tracking =====
let map, markersLayer, routeLine, currentMarker, lastTimer;
const mapEl = document.getElementById('map');
const listEl = document.getElementById('listView');
const trackBtn = document.getElementById('trackBtn');
const statusBar = document.getElementById('statusBar');
const busTitle = document.getElementById('busTitle');
const routeTitle = document.getElementById('routeTitle');
const whereNow = document.getElementById('whereNow');
const etaPill = document.getElementById('etaPill');
const viewSwitch = document.getElementById('viewSwitch');

function pickDeterministicStops(bus) {
    const key = `${bus.from}|${bus.to}`;
    const pool = ROUTE_CANDIDATES[key] || [];
    const seed = cyrb53(bus.id);
    const rng = mulberry32(seed);
    // pick 5 unique indexes deterministically
    const selected = new Set();
    while (selected.size < Math.min(5, pool.length)) {
        selected.add(Math.floor(rng() * pool.length));
    }
    const stops = Array.from(selected).sort((a, b) => a - b).map(i => pool[i]);
    return stops;
}

function latlng(name) { return CITIES[name]; }

function interpolate(a, b, t) { return { lat: a.lat + (b.lat - a.lat) * t, lng: a.lng + (b.lng - a.lng) * t }; }

function haversine(a, b) {
    const R = 6371e3; const φ1 = a.lat * Math.PI / 180, φ2 = b.lat * Math.PI / 180; const dφ = (b.lat - a.lat) * Math.PI / 180; const dλ = (b.lng - a.lng) * Math.PI / 180;
    const s = Math.sin(dφ / 2) ** 2 + Math.cos(φ1) * Math.cos(φ2) * Math.sin(dλ / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(s));
}

function buildRoute(bus) {
    const midStops = pickDeterministicStops(bus);
    const points = [bus.from, ...midStops, bus.to].map(latlng);
    return { names: [bus.from, ...midStops, bus.to], points };
}

function currentProgress(bus) {
    // Simulate a continuous loop trip based on local time: durationMin
    const durationMs = bus.durationMin * 60 * 1000;
    const now = new Date();
    const msToday = (now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()) * 1000 + now.getMilliseconds();
    const phase = (msToday % durationMs) / durationMs; // 0..1
    return phase; // fraction along full route
}

function pointAlong(points, frac) {
    // find position along polyline based on cumulative distances
    const segLen = []; let total = 0;
    for (let i = 0; i < points.length - 1; i++) { const d = haversine(points[i], points[i + 1]); segLen.push(d); total += d; }
    let dist = frac * total; let idx = 0;
    while (idx < segLen.length && dist > segLen[idx]) { dist -= segLen[idx]; idx++; }
    if (idx >= points.length - 1) return points[points.length - 1];
    const t = segLen[idx] === 0 ? 0 : dist / segLen[idx];
    return interpolate(points[idx], points[idx + 1], t);
}

function formatETA(minutes) {
    if (minutes < 1) return "<1 min"; if (minutes < 60) return `${Math.round(minutes)} min`; const h = Math.floor(minutes / 60), m = Math.round(minutes % 60); return `${h}h ${m}m`;
}

function computeStationStatus(names, pts, cur) {
    // Determine which station reached/next using nearest along-track
    let nearestIdx = 0; let best = Infinity;
    for (let i = 0; i < pts.length; i++) { const d = haversine(pts[i], cur); if (d < best) { best = d; nearestIdx = i; } }
    const reached = best < 1200 ? nearestIdx : Math.max(0, nearestIdx - 1); // within ~1.2km treated as arrived
    return { reached };
}

function clearTimer() { if (lastTimer) { clearInterval(lastTimer); lastTimer = null; } }

function renderList(bus, names, pts, cur) {
    const { reached } = computeStationStatus(names, pts, cur);
    const rows = names.map((n, i) => {
        const state = i < reached ? 'done' : (i === reached ? 'current' : '');
        const dotClass = state === 'done' ? 'dot done' : state === 'current' ? 'dot current' : 'dot';
        const tag = i === 0 ? 'Departure' : (i === names.length - 1 ? 'Destination' : 'Stop');
        return `<div class="stops">
          <div class="${dotClass}"></div>
          <div>
            <div class="stop-title">${n}</div>
            <div style="color:#6b7280;font-size:13px">${tag}</div>
          </div>
          <div><span class="badge-soft">${i < reached ? 'Passed' : (i === reached ? 'Arrived' : 'Upcoming')}</span></div>
        </div>`;
    }).join('');
    listEl.innerHTML = rows;
}

function initMap() {
    if (map) return; // singleton
    map = L.map('map');
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap' }).addTo(map);
    markersLayer = L.layerGroup().addTo(map);
}

function renderMap(bus, names, pts) {
    initMap();
    markersLayer.clearLayers(); if (routeLine) routeLine.remove(); if (currentMarker) currentMarker.remove();

    // Route line
    routeLine = L.polyline(pts.map(p => [p.lat, p.lng]), { color: '#2196f3', weight: 5, opacity: 0.8 }).addTo(map);

    // Markers
    const startIcon = L.divIcon({ className: '', html: '<div style="background:#10b981;border:3px solid #fff;width:18px;height:18px;border-radius:999px;box-shadow:0 0 0 6px rgba(16,185,129,.25)"></div>', iconSize: [18, 18] });
    const endIcon = L.divIcon({ className: '', html: '<div style="background:#ef4444;border:3px solid #fff;width:18px;height:18px;border-radius:999px;box-shadow:0 0 0 6px rgba(239,68,68,.22)"></div>', iconSize: [18, 18] });
    const stopIcon = L.divIcon({ className: '', html: '<div style="background:#0ea5e9;border:3px solid #fff;width:14px;height:14px;border-radius:999px;opacity:.9;"></div>', iconSize: [14, 14] });
    const busIcon = L.divIcon({ className: '', html: '<div style="display:flex;align-items:center;justify-content:center;color:#fff;;box-shadow:0 6px 16px rgba(0,0,0,.25)"> <img src="https://toppng.com/uploads/preview/stay-connected-bus-stop-si-11563362409oog5zij45q.png" style="height:50px; width:30px;   border-radius: 999px;" onclick=""></div>' });

    L.marker([pts[0].lat, pts[0].lng], { icon: startIcon }).addTo(markersLayer).bindPopup(`<b>Departure</b><br>${names[0]}`);
    for (let i = 1; i < pts.length - 1; i++) {
        L.marker([pts[i].lat, pts[i].lng], { icon: stopIcon }).addTo(markersLayer).bindPopup(`<b>Stop</b><br>${names[i]}`);
    }
    L.marker([pts[pts.length - 1].lat, pts[pts.length - 1].lng], { icon: endIcon }).addTo(markersLayer).bindPopup(`<b>Destination</b><br>${names[names.length - 1]}`);
   
    // Fit bounds
    const bounds = L.latLngBounds(pts.map(p => [p.lat, p.lng]));
    map.fitBounds(bounds.pad(0.2));

    // Live vehicle marker
    const updateBus = () => {
        const frac = currentProgress(bus);
        const cur = pointAlong(pts, frac);
        if (!currentMarker) { currentMarker = L.marker([cur.lat, cur.lng], { icon: busIcon }).addTo(markersLayer); }
        else { currentMarker.setLatLng([cur.lat, cur.lng]); }

        const { reached } = computeStationStatus(names, pts, frac);
        const atName = names[reached];
        whereNow.textContent = `At ${atName}`;

        // ETA to destination
        // Estimate remaining distance
        let total = 0, cum = 0; const segLen = []; for (let i = 0; i < pts.length - 1; i++) { const d = haversine(pts[i], pts[i + 1]); segLen.push(d); total += d; }
        let rem = (1 - frac) * total; const speed = total / (bus.durationMin * 60); // m/s average
        const etaMin = Math.max(1, (rem / speed) / 60);
        etaPill.className = 'pill success';
        etaPill.textContent = `ETA ${formatETA(etaMin)}`;

        // Update list view dots
        renderList(bus, names, pts, cur);
    };

    clearTimer(); updateBus(); lastTimer = setInterval(updateBus, 6000); // update every 6s
}

function validateSelection() {
    const id = busInput.dataset.busId || '';
    const bus = BUSES.find(b => b.id === id);
    if (!bus) {
        busInput.focus();
        busInput.classList.add('shake');
        alert('Please select a valid bus from suggestions. Type digits like 3388 or click an item.');
        return null;
    }
    return bus;
}

// View toggling
const btnMap = document.getElementById('btnMap');
const btnList = document.getElementById('btnList');
btnMap.addEventListener('click', () => { btnMap.classList.add('active'); btnList.classList.remove('active'); mapEl.classList.remove('hidden'); listEl.classList.add('hidden'); });
btnList.addEventListener('click', () => { btnList.classList.add('active'); btnMap.classList.remove('active'); listEl.classList.remove('hidden'); mapEl.classList.add('hidden'); });

// Track button handler
trackBtn.addEventListener('click', () => {
    const bus = validateSelection(); if (!bus) return;
    const route = buildRoute(bus);
    // UI headers
    statusBar.style.display = 'flex'; viewSwitch.style.display = 'flex';
    busTitle.textContent = `${bus.id}`;
    routeTitle.textContent = `${bus.from} → ${bus.to}`;
    // Show map as default view
    mapEl.classList.remove('hidden'); listEl.classList.add('hidden'); btnMap.classList.add('active'); btnList.classList.remove('active');
    // Render map and list
    renderMap(bus, route.names, route.points);
    renderList(bus, route.names, route.points, route.points[0]);
});

// Populate year
document.getElementById('year').textContent = new Date().getFullYear();

// Keyboard UX: Enter to track if a suggestion was chosen
busInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); trackBtn.click(); }
});