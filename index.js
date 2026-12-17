<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Open Nile Valley — Smallholder Climate Data Toolkit</title>
  <style>
    :root {
      --bg: #f6f8f5;
      --card: #ffffff;
      --ink: #1b241e;
      --muted: #5a685f;
      --line: #dde4de;
      --primary: #1f5c3e;
      --primary-soft: #e6f0ea;
      --warn: #b4690e;
      --warn-bg: #fef4e6;
      --danger: #a62626;
      --danger-bg: #fdecec;
      --radius: 12px;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Cairo", "Noto Sans Arabic", Tahoma, sans-serif;
      background: var(--bg);
      color: var(--ink);
      line-height: 1.5;
    }
    .wrap {
      max-width: 980px;
      margin: 0 auto;
      padding: 20px 16px 48px;
    }
    header {
      background: var(--primary);
      color: #fff;
      padding: 24px;
      border-radius: 16px;
      margin-bottom: 20px;
    }
    .header-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 12px;
    }
    .badges {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .badge {
      font-size: 12px;
      font-weight: 600;
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(255,255,255,0.16);
      color: #fff;
    }
    .lang-toggle {
      display: inline-flex;
      background: rgba(255,255,255,0.16);
      border-radius: 999px;
      padding: 3px;
      gap: 2px;
      flex-shrink: 0;
    }
    .lang-btn {
      border: 0;
      background: transparent;
      color: rgba(255,255,255,0.88);
      font-size: 12px;
      font-weight: 700;
      padding: 5px 12px;
      border-radius: 999px;
      cursor: pointer;
      transition: background 0.15s, color 0.15s;
    }
    .lang-btn.active {
      background: #fff;
      color: var(--primary);
    }
    header h1 {
      margin: 0 0 8px;
      font-size: 28px;
      letter-spacing: -0.02em;
    }
    header p {
      margin: 0;
      color: rgba(255,255,255,0.88);
      max-width: 680px;
      font-size: 15px;
    }
    .kpis {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
      gap: 12px;
      margin-bottom: 20px;
    }
    .kpi {
      background: var(--card);
      border: 1px solid var(--line);
      border-radius: var(--radius);
      padding: 16px;
    }
    .kpi .label {
      font-size: 12px;
      color: var(--muted);
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    html[dir="rtl"] .kpi .label,
    html[dir="rtl"] th {
      text-transform: none;
      letter-spacing: 0;
    }
    .kpi .value {
      font-size: 24px;
      font-weight: 700;
      color: var(--primary);
      margin-top: 4px;
    }
    .grid {
      display: grid;
      grid-template-columns: 1.25fr 1fr;
      gap: 16px;
      margin-bottom: 20px;
    }
    @media (max-width: 760px) {
      .grid { grid-template-columns: 1fr; }
    }
    .card {
      background: var(--card);
      border: 1px solid var(--line);
      border-radius: var(--radius);
      padding: 20px;
      overflow: hidden;
    }
    .card h2 {
      margin: 0 0 6px;
      font-size: 18px;
    }
    .sub {
      margin: 0 0 14px;
      font-size: 13px;
      color: var(--muted);
    }
    .table-wrap {
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 14px;
      min-width: 480px;
    }
    th, td {
      text-align: start;
      padding: 10px 8px;
      border-bottom: 1px solid var(--line);
    }
    th {
      font-size: 12px;
      color: var(--muted);
      text-transform: uppercase;
      letter-spacing: 0.03em;
    }
    tbody tr {
      cursor: pointer;
      transition: background 0.15s;
    }
    tbody tr:hover, tbody tr.active {
      background: var(--primary-soft);
    }
    .pill {
      display: inline-block;
      padding: 3px 9px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
    }
    .pill.healthy { background: var(--primary-soft); color: var(--primary); }
    .pill.warn { background: var(--warn-bg); color: var(--warn); }
    .pill.danger { background: var(--danger-bg); color: var(--danger); }
    .svg-box {
      background: #eef3ef;
      border: 1px solid var(--line);
      border-radius: 10px;
      padding: 12px;
      margin-bottom: 12px;
    }
    .plot-detail {
      font-size: 13px;
      color: var(--muted);
    }
    .plot-detail strong { color: var(--ink); }
    .form-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 12px;
      margin-bottom: 14px;
    }
    label {
      display: block;
      font-size: 12px;
      font-weight: 600;
      color: var(--muted);
      margin-bottom: 4px;
    }
    input[type="number"] {
      width: 100%;
      padding: 9px 10px;
      border: 1px solid var(--line);
      border-radius: 8px;
      font-size: 14px;
      color: var(--ink);
      direction: ltr;
      text-align: start;
    }
    .calc-out {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 10px;
      background: var(--bg);
      padding: 14px;
      border-radius: 10px;
      border: 1px solid var(--line);
    }
    .calc-item .k { font-size: 12px; color: var(--muted); }
    .calc-item .v { font-size: 19px; font-weight: 700; margin-top: 2px; }
    .note {
      font-size: 12px;
      color: var(--muted);
      margin-top: 16px;
    }
    code {
      direction: ltr;
      unicode-bidi: isolate;
      background: rgba(31,92,62,0.08);
      padding: 1px 5px;
      border-radius: 4px;
      font-size: 0.92em;
    }
    a { color: var(--primary); }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <div class="header-top">
        <div class="badges" id="badges">
          <span class="badge" data-i18n="badge1">MIT Open Source</span>
          <span class="badge" data-i18n="badge2">TRL 4 Prototype</span>
          <span class="badge" data-i18n="badge3">Sentinel-2 L2A (10m)</span>
          <span class="badge" data-i18n="badge4">Synthetic Demo Data</span>
        </div>
        <div class="lang-toggle" role="group" aria-label="Language switcher">
          <button type="button" class="lang-btn active" id="btn-en" onclick="setLang('en')">EN</button>
          <button type="button" class="lang-btn" id="btn-ar" onclick="setLang('ar')">العربية</button>
        </div>
      </div>
      <h1 data-i18n="title">Open Nile Valley</h1>
      <p data-i18n="subtitle">Community-owned, open-source satellite and soil-calibration toolkit for fragmented smallholder farming plots in Egypt's Nile Valley and comparable arid regions.</p>
    </header>

    <section class="kpis">
      <div class="kpi">
        <div class="label" data-i18n="kpiCount">Demo Plots</div>
        <div class="value" id="kpi-count">3</div>
      </div>
      <div class="kpi">
        <div class="label" data-i18n="kpiFeddan">Total Area (Feddans)</div>
        <div class="value" id="kpi-feddan">6.272</div>
      </div>
      <div class="kpi">
        <div class="label" data-i18n="kpiHa">Total Area (Hectares)</div>
        <div class="value" id="kpi-ha">2.634</div>
      </div>
      <div class="kpi">
        <div class="label" data-i18n="kpiAlerts">Plots Needing Check</div>
        <div class="value" id="kpi-alerts">2</div>
      </div>
    </section>

    <div class="grid">
      <section class="card">
        <h2 data-i18n="tableTitle">Anonymized Minya Sample Plots</h2>
        <p class="sub" data-i18n="tableSub">Click any row to inspect its synthetic polygon and load its spectral bands into the calculator below.</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th data-i18n="thId">Plot ID</th>
                <th data-i18n="thCrop">Crop</th>
                <th data-i18n="thFeddan">Feddan</th>
                <th>NDVI</th>
                <th>NDMI</th>
                <th data-i18n="thStatus">Status</th>
              </tr>
            </thead>
            <tbody id="plot-tbody"></tbody>
          </table>
        </div>
      </section>

      <section class="card">
        <h2 data-i18n="mapTitle">Field Polygon Preview</h2>
        <p class="sub" id="map-sub"></p>
        <div class="svg-box">
          <svg id="plot-map" viewBox="0 0 360 180" width="100%" height="180" role="img" aria-label="Sample Minya plots schematic">
            <rect width="360" height="180" fill="#eef3ef" />
            <text id="map-caption" x="12" y="168" font-size="10" fill="#5a685f">Minya Demo Grid · WGS84 (EPSG:4326) · Not live farmer records</text>
          </svg>
        </div>
        <div class="plot-detail" id="plot-detail"></div>
      </section>
    </div>

    <section class="card">
      <h2 data-i18n="calcTitle">Interactive NDVI / NDMI &amp; Area Calculator</h2>
      <p class="sub" id="calc-sub"></p>
      <div class="form-row">
        <div>
          <label for="b04" data-i18n="lblB04">B04 Red (0–1)</label>
          <input id="b04" type="number" step="0.005" min="0" max="1" value="0.065" />
        </div>
        <div>
          <label for="b08" data-i18n="lblB08">B08 NIR (0–1)</label>
          <input id="b08" type="number" step="0.005" min="0" max="1" value="0.48" />
        </div>
        <div>
          <label for="b11" data-i18n="lblB11">B11 SWIR1 (0–1)</label>
          <input id="b11" type="number" step="0.005" min="0" max="1" value="0.19" />
        </div>
        <div>
          <label for="area-m2" data-i18n="lblArea">Plot Area (m²)</label>
          <input id="area-m2" type="number" step="100" min="0" value="7652" />
        </div>
      </div>
      <div class="calc-out">
        <div class="calc-item">
          <div class="k" data-i18n="outNdvi">NDVI (Vegetation)</div>
          <div class="v" id="out-ndvi">0.761</div>
        </div>
        <div class="calc-item">
          <div class="k" data-i18n="outNdmi">NDMI (Moisture)</div>
          <div class="v" id="out-ndmi">0.433</div>
        </div>
        <div class="calc-item">
          <div class="k" data-i18n="outFeddan">Egyptian Feddans</div>
          <div class="v" id="out-feddan">1.822</div>
        </div>
        <div class="calc-item">
          <div class="k" data-i18n="outStatus">Field Triage Status</div>
          <div class="v" id="out-status"><span class="pill healthy">Healthy</span></div>
        </div>
      </div>
    </section>

    <p class="note" id="footer-note"></p>
  </div>

  <script>
    const I18N = {
      en: {
        pageTitle: "Open Nile Valley — Smallholder Climate Data Toolkit",
        badge1: "MIT Open Source",
        badge2: "TRL 4 Prototype",
        badge3: "Sentinel-2 L2A (10m)",
        badge4: "Synthetic Demo Data",
        title: "Open Nile Valley",
        subtitle: "Community-owned, open-source satellite and soil-calibration toolkit for fragmented smallholder farming plots in Egypt's Nile Valley and comparable arid regions.",
        kpiCount: "Demo Plots",
        kpiFeddan: "Total Area (Feddans)",
        kpiHa: "Total Area (Hectares)",
        kpiAlerts: "Plots Needing Check",
        tableTitle: "Anonymized Minya Sample Plots",
        tableSub: "Click any row to inspect its synthetic polygon and load its spectral bands into the calculator below.",
        thId: "Plot ID",
        thCrop: "Crop",
        thFeddan: "Feddan",
        thStatus: "Status",
        mapTitle: "Field Polygon Preview",
        mapSub: 'Relative spatial layout from <code>sample_minya_plots.geojson</code> (Minya, Egypt).',
        mapCaption: "Minya Demo Grid · WGS84 (EPSG:4326) · Not live farmer records",
        calcTitle: "Interactive NDVI / NDMI & Area Calculator",
        calcSub: 'Zero-dependency browser implementation matching <code>index.js</code>. Edit Sentinel-2 band reflectance values (0 to 1) or plot area in m².',
        lblB04: "B04 Red (0–1)",
        lblB08: "B08 NIR (0–1)",
        lblB11: "B11 SWIR1 (0–1)",
        lblArea: "Plot Area (m²)",
        outNdvi: "NDVI (Vegetation)",
        outNdmi: "NDMI (Moisture)",
        outFeddan: "Egyptian Feddans",
        outStatus: "Field Triage Status",
        footer: 'Open Nile Valley is released under the MIT License. All sample plots above are synthetic demonstration records. See <code>CALIBRATION_PROTOCOL.md</code> for the planned open Sentinel-2 to soil-lab validation protocol.',
        healthy: "Healthy",
        warn: "Moderate Stress",
        danger: "High Stress",
        selectedTpl: (p, crop) => `Selected: <strong>${p.id}</strong> (${crop}) · Area: <strong>${p.area_m2.toLocaleString("en-US")} m²</strong> (${p.area_feddan.toFixed(3)} feddans / ${p.area_ha.toFixed(3)} ha) · Observed: <strong>${p.date}</strong>`
      },
      ar: {
        pageTitle: "Open Nile Valley — أداة بيانات المناخ لصغار المزارعين",
        badge1: "مفتوح المصدر (MIT)",
        badge2: "نموذج أولي TRL 4",
        badge3: "أقمار Sentinel-2 بدقة 10م",
        badge4: "بيانات تجريبية",
        title: "Open Nile Valley (وادي النيل المفتوح)",
        subtitle: "أداة مجتمعية مفتوحة المصدر لمعايرة بيانات الأقمار الصناعية والتربة لحيازات صغار المزارعين المتفرقة في وادي النيل بمصر والمناطق الجافة المشابهة.",
        kpiCount: "القطع التجريبية",
        kpiFeddan: "إجمالي المساحة (فدان)",
        kpiHa: "إجمالي المساحة (هكتار)",
        kpiAlerts: "قطع تحتاج فحصاً",
        tableTitle: "عينات تجريبية مجهولة الهوية من المنيا",
        tableSub: "اضغط على أي صف لمعاينة حدود القطعة وتحميل قيم النطاقات الطيفية داخل الحاسبة بالأسفل.",
        thId: "رمز القطعة",
        thCrop: "المحصول",
        thFeddan: "الفدان",
        thStatus: "الحالة",
        mapTitle: "معاينة حدود القطع الزراعية",
        mapSub: 'تخطيط نسبي مأخوذ من ملف <code>sample_minya_plots.geojson</code> (المنيا، مصر).',
        mapCaption: "شبكة تجريبية للمنيا · WGS84 (EPSG:4326) · ليست بيانات مزارعين حقيقية",
        calcTitle: "حاسبة مؤشرات NDVI / NDMI والمساحة التفاعلية",
        calcSub: 'تطبيق متصفح مباشر مطابق لمنطق <code>index.js</code>. عدّل قيم انعكاس نطاقات Sentinel-2 (من 0 إلى 1) أو المساحة بالمتر المربع.',
        lblB04: "النطاق الأحمر B04 (0–1)",
        lblB08: "الأشعة تحت الحمراء القريبة B08 (0–1)",
        lblB11: "الأشعة تحت الحمراء القصيرة B11 (0–1)",
        lblArea: "مساحة القطعة (م²)",
        outNdvi: "NDVI (الغطاء النباتي)",
        outNdmi: "NDMI (الرطوبة)",
        outFeddan: "المساحة بالفدان المصري",
        outStatus: "حالة الفحص الميداني",
        footer: 'مشروع Open Nile Valley مرخص برخصة MIT مفتوحة المصدر. جميع القطع المعروضة أعلاه بيانات تجريبية محاكاة. راجع ملف <code>CALIBRATION_PROTOCOL.md</code> للاطلاع على بروتوكول المعايرة بين Sentinel-2 وتحاليل التربة المعملية.',
        healthy: "سليم",
        warn: "إجهاد متوسط",
        danger: "إجهاد مرتفع",
        selectedTpl: (p, crop) => `المختارة: <strong>${p.id}</strong> (${crop}) · المساحة: <strong>${p.area_m2.toLocaleString("en-US")} م²</strong> (${p.area_feddan.toFixed(3)} فدان / ${p.area_ha.toFixed(3)} هكتار) · تاريخ الرصد: <strong>${p.date}</strong>`
      }
    };

    const PLOTS = [
      {
        id: "MNY-DEMO-001", crop: { en: "Wheat", ar: "قمح" }, short: { en: "Wheat", ar: "قمح" },
        date: "2026-12-01", area_m2: 7652.0, area_ha: 0.765, area_feddan: 1.822,
        b04: 0.065, b08: 0.48, b11: 0.19,
        rect: { x: 24, y: 24, w: 88, h: 66 }
      },
      {
        id: "MNY-DEMO-002", crop: { en: "Alfalfa (Berseem)", ar: "برسيم" }, short: { en: "Alfalfa", ar: "برسيم" },
        date: "2026-12-01", area_m2: 5903.0, area_ha: 0.590, area_feddan: 1.405,
        b04: 0.11, b08: 0.34, b11: 0.25,
        rect: { x: 132, y: 54, w: 78, h: 58 }
      },
      {
        id: "MNY-DEMO-003", crop: { en: "Citrus Orchard", ar: "بستان موالح" }, short: { en: "Citrus", ar: "موالح" },
        date: "2026-12-01", area_m2: 12790.0, area_ha: 1.279, area_feddan: 3.045,
        b04: 0.16, b08: 0.27, b11: 0.31,
        rect: { x: 228, y: 68, w: 112, h: 80 }
      }
    ];

    const FEDDAN_M2 = 4200.83;
    let currentLang = "en";
    const ndviFn = (r, n) => (r + n === 0 ? 0 : (n - r) / (n + r));
    const ndmiFn = (n, s) => (n + s === 0 ? 0 : (n - s) / (n + s));
    const statusFn = (ndvi, ndmi) => {
      const t = I18N[currentLang];
      if (ndvi >= 0.6 && ndmi >= 0.25) return { label: t.healthy, cls: "healthy", color: "#1f5c3e" };
      if (ndvi >= 0.4 && ndmi >= 0.05) return { label: t.warn, cls: "warn", color: "#c97a16" };
      return { label: t.danger, cls: "danger", color: "#b83232" };
    };

    const tbody = document.getElementById("plot-tbody");
    const svg = document.getElementById("plot-map");
    const detail = document.getElementById("plot-detail");
    let activeId = PLOTS[0].id;

    function applyStaticTranslations() {
      const t = I18N[currentLang];
      document.documentElement.lang = currentLang;
      document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
      document.title = t.pageTitle;
      document.getElementById("btn-en").classList.toggle("active", currentLang === "en");
      document.getElementById("btn-ar").classList.toggle("active", currentLang === "ar");

      document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (t[key]) el.textContent = t[key];
      });
      document.getElementById("map-sub").innerHTML = t.mapSub;
      document.getElementById("calc-sub").innerHTML = t.calcSub;
      document.getElementById("footer-note").innerHTML = t.footer;

      const cap = document.getElementById("map-caption");
      cap.textContent = t.mapCaption;
      cap.setAttribute("x", currentLang === "ar" ? "348" : "12");
      cap.setAttribute("text-anchor", currentLang === "ar" ? "end" : "start");
    }

    function setLang(lang) {
      currentLang = lang;
      applyStaticTranslations();
      updateCalculator();
      render();
    }

    function updateCalculator() {
      const r = parseFloat(document.getElementById("b04").value) || 0;
      const n = parseFloat(document.getElementById("b08").value) || 0;
      const s = parseFloat(document.getElementById("b11").value) || 0;
      const a = parseFloat(document.getElementById("area-m2").value) || 0;
      const ndvi = ndviFn(r, n);
      const ndmi = ndmiFn(n, s);
      const st = statusFn(ndvi, ndmi);
      document.getElementById("out-ndvi").textContent = ndvi.toFixed(3);
      document.getElementById("out-ndmi").textContent = ndmi.toFixed(3);
      document.getElementById("out-feddan").textContent = (a / FEDDAN_M2).toFixed(3);
      document.getElementById("out-status").innerHTML = `<span class="pill ${st.cls}">${st.label}</span>`;
    }

    function selectPlot(id) {
      activeId = id;
      const p = PLOTS.find(x => x.id === id);
      if (!p) return;
      document.getElementById("b04").value = p.b04;
      document.getElementById("b08").value = p.b08;
      document.getElementById("b11").value = p.b11;
      document.getElementById("area-m2").value = p.area_m2;
      updateCalculator();
      render();
    }

    function render() {
      const t = I18N[currentLang];
      tbody.innerHTML = "";
      svg.querySelectorAll(".plot-shape").forEach(el => el.remove());

      PLOTS.forEach(p => {
        const ndvi = ndviFn(p.b04, p.b08);
        const ndmi = ndmiFn(p.b08, p.b11);
        const st = statusFn(ndvi, ndmi);
        const isActive = p.id === activeId;
        const cropLabel = p.crop[currentLang];

        const tr = document.createElement("tr");
        if (isActive) tr.className = "active";
        tr.innerHTML = `
          <td><strong>${p.id}</strong></td>
          <td>${cropLabel}</td>
          <td>${p.area_feddan.toFixed(3)}</td>
          <td>${ndvi.toFixed(3)}</td>
          <td>${ndmi.toFixed(3)}</td>
          <td><span class="pill ${st.cls}">${st.label}</span></td>
        `;
        tr.onclick = () => selectPlot(p.id);
        tbody.appendChild(tr);

        const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
        g.setAttribute("class", "plot-shape");
        g.style.cursor = "pointer";
        g.onclick = () => selectPlot(p.id);

        const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        rect.setAttribute("x", p.rect.x);
        rect.setAttribute("y", p.rect.y);
        rect.setAttribute("width", p.rect.w);
        rect.setAttribute("height", p.rect.h);
        rect.setAttribute("rx", 6);
        rect.setAttribute("fill", st.color);
        rect.setAttribute("fill-opacity", isActive ? "0.9" : "0.52");
        rect.setAttribute("stroke", isActive ? "#1b241e" : "#ffffff");
        rect.setAttribute("stroke-width", isActive ? "2.5" : "1.5");

        const txt = document.createElementNS("http://www.w3.org/2000/svg", "text");
        txt.setAttribute("x", p.rect.x + p.rect.w / 2);
        txt.setAttribute("y", p.rect.y + p.rect.h / 2 + 4);
        txt.setAttribute("text-anchor", "middle");
        txt.setAttribute("font-size", "11");
        txt.setAttribute("font-weight", "600");
        txt.setAttribute("fill", "#fff");
        txt.textContent = p.short[currentLang];

        g.appendChild(rect);
        g.appendChild(txt);
        svg.appendChild(g);

        if (isActive) {
          detail.innerHTML = t.selectedTpl(p, cropLabel);
        }
      });
    }

    ["b04", "b08", "b11", "area-m2"].forEach(id => {
      document.getElementById(id).addEventListener("input", updateCalculator);
    });

    applyStaticTranslations();
    selectPlot(PLOTS[0].id);
  </script>
</body>
</html>
