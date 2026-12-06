window.addEventListener("DOMContentLoaded", function () {
  var state = {
    mode: "scientific",
    angleMode: "DEG",
    shift2nd: false,
    expression: "",
    lastResult: 0,
    memory: 0,
    stdExpr: "",
    stdCurrent: "0",
    stdMemory: 0,
    zoom: 40,
    history: []
  };

  try {
    var saved = localStorage.getItem("mathpro_history_v1");
    if (saved) state.history = JSON.parse(saved);
  } catch (e) {}

  var CONVERTER_DATA = {
    currency: {
      label: "CURRENCY CONVERTER (OFFLINE REFERENCE RATES)",
      isTemp: false,
      rates: {
        "USD ($)": 1,
        "ETB (Br)": 120,
        "EUR (€)": 0.92,
        "GBP (£)": 0.79,
        "KES (KSh)": 129,
        "SAR (﷼)": 3.75,
        "AED (د.إ)": 3.67,
        "CNY (¥)": 7.2,
        "JPY (¥)": 150
      }
    },
    volume: {
      label: "VOLUME CONVERTER (BASE: LITER)",
      isTemp: false,
      rates: {
        "Liters (L)": 1,
        "Milliliters (mL)": 1000,
        "Cubic meters (m³)": 0.001,
        "Cubic centimeters (cm³)": 1000,
        "US gallons (gal)": 0.2641720524,
        "US quarts (qt)": 1.0566882094,
        "US pints (pt)": 2.1133764189,
        "US cups": 4.2267528377,
        "Fluid ounces (fl oz)": 33.8140227018
      }
    },
    length: {
      label: "LENGTH CONVERTER (BASE: METER)",
      isTemp: false,
      rates: {
        "Meters (m)": 1,
        "Kilometers (km)": 0.001,
        "Centimeters (cm)": 100,
        "Millimeters (mm)": 1000,
        "Micrometers (µm)": 1000000,
        "Nanometers (nm)": 1000000000,
        "Miles (mi)": 0.0006213711922,
        "Yards (yd)": 1.0936132983,
        "Feet (ft)": 3.280839895,
        "Inches (in)": 39.3700787402,
        "Nautical miles (nmi)": 0.0005399568035
      }
    },
    weight: {
      label: "WEIGHT AND MASS CONVERTER (BASE: KILOGRAM)",
      isTemp: false,
      rates: {
        "Kilograms (kg)": 1,
        "Grams (g)": 1000,
        "Milligrams (mg)": 1000000,
        "Metric tons (t)": 0.001,
        "Pounds (lb)": 2.2046226218,
        "Ounces (oz)": 35.2739619496,
        "Quintals (q)": 0.01
      }
    },
    temperature: {
      label: "TEMPERATURE CONVERTER (°C / °F / K)",
      isTemp: true,
      units: ["Celsius (°C)", "Fahrenheit (°F)", "Kelvin (K)"]
    },
    energy: {
      label: "ENERGY CONVERTER (BASE: JOULE)",
      isTemp: false,
      rates: {
        "Joules (J)": 1,
        "Kilojoules (kJ)": 0.001,
        "Calories (cal)": 0.2390057361,
        "Kilocalories (kcal)": 0.0002390057361,
        "Watt-hours (Wh)": 1 / 3600,
        "Kilowatt-hours (kWh)": 1 / 3600000,
        "Electronvolts (eV)": 6.241509074e18
      }
    },
    area: {
      label: "AREA CONVERTER (BASE: SQUARE METER)",
      isTemp: false,
      rates: {
        "Square meters (m²)": 1,
        "Square kilometers (km²)": 0.000001,
        "Square centimeters (cm²)": 10000,
        "Square millimeters (mm²)": 1000000,
        "Hectares (ha)": 0.0001,
        "Acres": 0.0002471053815,
        "Square miles (mi²)": 3.861021585e-7,
        "Square feet (ft²)": 10.7639104167,
        "Square inches (in²)": 1550.0031000062
      }
    },
    speed: {
      label: "SPEED CONVERTER (BASE: m/s)",
      isTemp: false,
      rates: {
        "Meters per second (m/s)": 1,
        "Kilometers per hour (km/h)": 3.6,
        "Miles per hour (mph)": 2.2369362921,
        "Knots (kn)": 1.9438444924,
        "Feet per second (ft/s)": 3.280839895
      }
    },
    time: {
      label: "TIME CONVERTER (BASE: SECOND)",
      isTemp: false,
      rates: {
        "Seconds (s)": 1,
        "Milliseconds (ms)": 1000,
        "Microseconds (µs)": 1000000,
        "Nanoseconds (ns)": 1000000000,
        "Minutes (min)": 1 / 60,
        "Hours (hr)": 1 / 3600,
        "Days": 1 / 86400,
        "Weeks": 1 / 604800
      }
    },
    power: {
      label: "POWER CONVERTER (BASE: WATT)",
      isTemp: false,
      rates: {
        "Watts (W)": 1,
        "Kilowatts (kW)": 0.001,
        "Megawatts (MW)": 0.000001,
        "Milliwatts (mW)": 1000,
        "Horsepower (hp)": 1 / 745.6998715823
      }
    },
    data: {
      label: "DATA CONVERTER (BASE: BYTE)",
      isTemp: false,
      rates: {
        "Bytes (B)": 1,
        "Bits (b)": 8,
        "Kilobytes (KB)": 1 / 1000,
        "Megabytes (MB)": 1 / 1000000,
        "Gigabytes (GB)": 1 / 1000000000,
        "Terabytes (TB)": 1 / 1000000000000,
        "Kibibytes (KiB)": 1 / 1024,
        "Mebibytes (MiB)": 1 / (1024 * 1024),
        "Gibibytes (GiB)": 1 / (1024 * 1024 * 1024),
        "Tebibytes (TiB)": 1 / (1024 * 1024 * 1024 * 1024)
      }
    },
    pressure: {
      label: "PRESSURE CONVERTER (BASE: PASCAL)",
      isTemp: false,
      rates: {
        "Pascals (Pa)": 1,
        "Kilopascals (kPa)": 0.001,
        "Megapascals (MPa)": 0.000001,
        "Bar": 0.00001,
        "Atmospheres (atm)": 1 / 101325,
        "PSI": 1 / 6894.757293168,
        "Torr / mmHg": 760 / 101325
      }
    },
    angle: {
      label: "ANGLE CONVERTER (BASE: DEGREE)",
      isTemp: false,
      rates: {
        "Degrees (°)": 1,
        "Radians (rad)": Math.PI / 180,
        "Gradians (grad)": 10 / 9,
        "Revolutions / Turns": 1 / 360
      }
    }
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function fmt(n) {
    if (typeof n !== "number" || !isFinite(n)) return String(n);
    if (Math.abs(n) < 1e-11) return "0";
    return String(Number(n.toPrecision(10)));
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  var toastTimer = null;
  function showToast(msg) {
    var toast = byId("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 3500);
  }

  function updateOfflineStatus() {
    var sub = byId("statusSubtitle");
    if (!sub) return;
    sub.textContent = navigator.onLine
      ? "Ready • Offline PWA Enabled"
      : "Offline Mode Active • All Tools Ready";
  }

  window.addEventListener("online", updateOfflineStatus);
  window.addEventListener("offline", updateOfflineStatus);

  function renderHistory() {
    var list = byId("historyList");
    if (!list) return;
    if (!state.history.length) {
      list.innerHTML = '<li class="empty-history">No calculations yet.</li>';
      return;
    }
    list.innerHTML = state.history
      .map(function (item) {
        return "<li><strong>" + esc(item.expr) + "</strong> = <span>" + esc(String(item.result)) + "</span></li>";
      })
      .join("");
  }

  function saveHistory(expr, result) {
    state.history.unshift({ expr: expr, result: result, ts: Date.now() });
    if (state.history.length > 50) state.history.pop();
    try {
      localStorage.setItem("mathpro_history_v1", JSON.stringify(state.history));
    } catch (e) {}
    renderHistory();
  }

  // Sidebar & Theme
  var sidebar = byId("sidebar");
  var overlay = byId("sidebarOverlay");

  function openSidebar() {
    if (sidebar) sidebar.classList.add("open");
    if (overlay) overlay.classList.add("show");
  }

  function closeSidebar() {
    if (sidebar) sidebar.classList.remove("open");
    if (overlay) overlay.classList.remove("show");
  }

  var menuBtn = byId("menuToggleBtn");
  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      if (sidebar && sidebar.classList.contains("open")) closeSidebar();
      else openSidebar();
    });
  }

  var closeSideBtn = byId("closeSidebarBtn");
  if (closeSideBtn) closeSideBtn.addEventListener("click", closeSidebar);
  if (overlay) overlay.addEventListener("click", closeSidebar);

  var themeBtn = byId("themeToggleBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var isDark = document.body.classList.toggle("dark-theme");
      document.body.classList.toggle("light-theme", !isDark);
      themeBtn.textContent = isDark ? "🌙" : "☀";
      showToast(isDark ? "Dark theme enabled" : "Light theme enabled");
    });
  }

  var PANEL_MAP = {
    standard: { id: "standardPanel", title: "Standard Calculator" },
    scientific: { id: "scientificPanel", title: "Scientific Calculator" },
    graphing: { id: "graphingPanel", title: "Graphing Calculator" },
    programmer: { id: "programmerPanel", title: "Programmer Calculator" },
    date: { id: "dateCalcPanel", title: "Date Calculation" },
    equation: { id: "equationPanel", title: "Quadratic Solver" },
    matrix: { id: "matrixPanel", title: "Matrix (2×2) Calculator" },
    statistics: { id: "statisticsPanel", title: "Descriptive Statistics" },
    numbers: { id: "numbersPanel", title: "Number Systems Converter" },
    mathai: { id: "mathAiPanel", title: "Offline Math AI Pro" }
  };

  var CONV_TITLES = {
    currency: "Currency Converter",
    volume: "Volume Converter",
    length: "Length Converter",
    weight: "Weight and Mass Converter",
    temperature: "Temperature Converter",
    energy: "Energy Converter",
    area: "Area Converter",
    speed: "Speed Converter",
    time: "Time Converter",
    power: "Power Converter",
    data: "Data Converter",
    pressure: "Pressure Converter",
    angle: "Angle Converter"
  };

  var ALL_PANELS = [
    "standardPanel",
    "scientificPanel",
    "graphingPanel",
    "programmerPanel",
    "dateCalcPanel",
    "equationPanel",
    "matrixPanel",
    "statisticsPanel",
    "numbersPanel",
    "unitConverterPanel",
    "mathAiPanel"
  ];

  function activateMode(mode) {
    state.mode = mode;

    document.querySelectorAll(".sidebar-nav .nav-item[data-mode]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-mode") === mode);
    });

    ALL_PANELS.forEach(function (pid) {
      var el = byId(pid);
      if (el) el.classList.add("hidden");
    });

    var titleEl = byId("workspaceTitle");

    if (CONVERTER_DATA[mode]) {
      var uPanel = byId("unitConverterPanel");
      if (uPanel) uPanel.classList.remove("hidden");
      if (titleEl) titleEl.textContent = CONV_TITLES[mode] || "Unit Converter";
      setupUnitConverter(mode);
    } else if (PANEL_MAP[mode]) {
      var pEl = byId(PANEL_MAP[mode].id);
      if (pEl) pEl.classList.remove("hidden");
      if (titleEl) titleEl.textContent = PANEL_MAP[mode].title;
      if (mode === "graphing") drawGraph();
      if (mode === "programmer") runProgrammerCalc();
      if (mode === "date") calcDateDiff();
      if (mode === "mathai") solveMathAiAndExplain();
    }

    closeSidebar();
  }

  document.querySelectorAll(".sidebar-nav .nav-item[data-mode]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var m = btn.getAttribute("data-mode");
      if (m) activateMode(m);
    });
  });

  // History
  var openHistBtn = byId("openHistoryBtn");
  if (openHistBtn) {
    openHistBtn.addEventListener("click", function () {
      var hp = byId("historyPanel");
      if (hp) hp.classList.remove("hidden");
      renderHistory();
      closeSidebar();
    });
  }

  var closeHistBtn = byId("closeHistoryBtn");
  if (closeHistBtn) {
    closeHistBtn.addEventListener("click", function () {
      var hp = byId("historyPanel");
      if (hp) hp.classList.add("hidden");
    });
  }

  function clearHistory() {
    state.history = [];
    try {
      localStorage.removeItem("mathpro_history_v1");
    } catch (e) {}
    renderHistory();
    showToast("History cleared");
  }

  var clrHistBtn = byId("clearHistoryBtn");
  if (clrHistBtn) clrHistBtn.addEventListener("click", clearHistory);

  var clrAllBtn = byId("clearAllDataBtn");
  if (clrAllBtn) {
    clrAllBtn.addEventListener("click", function () {
      clearHistory();
      closeSidebar();
    });
  }

  // Math Functions
  function factorial(n) {
    if (n < 0 || Math.floor(n) !== n) return NaN;
    if (n > 170) return Infinity;
    var r = 1;
    for (var i = 2; i <= n; i++) r *= i;
    return r;
  }

  function nPr(n, r) {
    if (Math.floor(n) !== n || Math.floor(r) !== r || n < 0 || r < 0 || r > n) return NaN;
    return factorial(n) / factorial(n - r);
  }

  function nCr(n, r) {
    if (Math.floor(n) !== n || Math.floor(r) !== r || n < 0 || r < 0 || r > n) return NaN;
    return factorial(n) / (factorial(r) * factorial(n - r));
  }

  function gcd(a, b) {
    a = Math.abs(Math.trunc(a));
    b = Math.abs(Math.trunc(b));
    while (b !== 0) {
      var t = b;
      b = a % b;
      a = t;
    }
    return a;
  }

  function lcm(a, b) {
    if (a === 0 || b === 0) return 0;
    return Math.abs(Math.trunc((a * b) / gcd(a, b)));
  }

  function primeFactors(num) {
    var n = Math.abs(Math.trunc(num));
    if (n < 2) return [];
    var factors = [];
    while (n % 2 === 0) {
      factors.push(2);
      n = Math.floor(n / 2);
    }
    for (var d = 3; d * d <= n; d += 2) {
      while (n % d === 0) {
        factors.push(d);
        n = Math.floor(n / d);
      }
    }
    if (n > 1) factors.push(n);
    return factors;
  }

  function isPrime(num) {
    var n = Math.trunc(num);
    if (n < 2) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;
    for (var d = 3; d * d <= n; d += 2) {
      if (n % d === 0) return false;
    }
    return true;
  }

  function toRad(v) {
    return state.angleMode === "DEG" ? (v * Math.PI) / 180 : v;
  }

  function fromRad(v) {
    return state.angleMode === "DEG" ? (v * 180) / Math.PI : v;
  }

  function evaluateExpression(raw) {
    var expr = String(raw || "").trim();
    if (!expr || expr === "Ready to calculate") return 0;

    expr = expr
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/−/g, "-")
      .replace(/\^/g, "**")
      .replace(/π/g, "(" + Math.PI + ")")
      .replace(/\bANS\b/gi, "(" + state.lastResult + ")")
      .replace(/(\d+)!/g, function (_, k) {
        return "factorial(" + k + ")";
      })
      .replace(/(\d+)\s*[pP]\s*(\d+)/g, function (_, n, r) {
        return "nPr(" + n + "," + r + ")";
      })
      .replace(/(\d+)\s*[cC]\s*(\d+)/g, function (_, n, r) {
        return "nCr(" + n + "," + r + ")";
      });

    // Replace Euler's number e when standalone
    expr = expr.replace(/(^|[^a-zA-Z0-9_.])e(?=$|[^a-zA-Z0-9_.])/g, function (_, pre) {
      return pre + "(" + Math.E + ")";
    });

    expr = expr
      .replace(/\basin\(/g, "__ASIN__(")
      .replace(/\bacos\(/g, "__ACOS__(")
      .replace(/\batan\(/g, "__ATAN__(")
      .replace(/\bsin\(/g, "__SIN__(")
      .replace(/\bcos\(/g, "__COS__(")
      .replace(/\btan\(/g, "__TAN__(")
      .replace(/\bsqrt\(/g, "Math.sqrt(")
      .replace(/\bcbrt\(/g, "Math.cbrt(")
      .replace(/\blog\(/g, "Math.log10(")
      .replace(/\bln\(/g, "Math.log(")
      .replace(/\babs\(/g, "Math.abs(");

    var fn = new Function(
      "factorial",
      "nPr",
      "nCr",
      "__SIN__",
      "__COS__",
      "__TAN__",
      "__ASIN__",
      "__ACOS__",
      "__ATAN__",
      '"use strict"; return (' + expr + ");"
    );

    var out = fn(
      factorial,
      nPr,
      nCr,
      function (x) {
        return Math.sin(toRad(x));
      },
      function (x) {
        return Math.cos(toRad(x));
      },
      function (x) {
        return Math.tan(toRad(x));
      },
      function (x) {
        return fromRad(Math.asin(x));
      },
      function (x) {
        return fromRad(Math.acos(x));
      },
      function (x) {
        return fromRad(Math.atan(x));
      }
    );

    if (typeof out !== "number" || !isFinite(out)) {
      throw new Error("Invalid math value");
    }
    return Number(out.toPrecision(12));
  }

  // Scientific Calculator
  function refreshSci() {
    var eDisp = byId("expressionDisplay");
    var rDisp = byId("resultDisplay");
    var mInd = byId("memIndicator");
    if (eDisp) eDisp.textContent = state.expression || "Ready to calculate";
    if (rDisp) rDisp.textContent = String(state.lastResult);
    if (mInd) mInd.classList.toggle("hidden", state.memory === 0);
  }

  var degBtn = byId("degBtn");
  var radBtn = byId("radBtn");
  if (degBtn) {
    degBtn.addEventListener("click", function () {
      state.angleMode = "DEG";
      degBtn.classList.add("active");
      if (radBtn) radBtn.classList.remove("active");
      showToast("Angle mode: DEG");
    });
  }
  if (radBtn) {
    radBtn.addEventListener("click", function () {
      state.angleMode = "RAD";
      radBtn.classList.add("active");
      if (degBtn) degBtn.classList.remove("active");
      showToast("Angle mode: RAD");
    });
  }

  var shiftBtn = byId("shift2ndBtn");
  if (shiftBtn) {
    shiftBtn.addEventListener("click", function () {
      state.shift2nd = !state.shift2nd;
      shiftBtn.classList.toggle("active", state.shift2nd);
      var pk = byId("powKey");
      if (pk) {
        pk.textContent = state.shift2nd ? "x³" : "x²";
        pk.setAttribute("data-action", state.shift2nd ? "pow3" : "pow2");
      }
      showToast(state.shift2nd ? "2nd mode ON" : "2nd mode OFF");
    });
  }

  var copySciBtn = byId("copyResultBtn");
  if (copySciBtn) {
    copySciBtn.addEventListener("click", function () {
      var txt = (byId("resultDisplay") && byId("resultDisplay").textContent) || "0";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).catch(function () {});
      }
      showToast("Copied: " + txt);
    });
  }

  document.querySelectorAll("#scientificPanel .keypad [data-action]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var act = btn.getAttribute("data-action");
      var val = btn.getAttribute("data-val") || "";

      if (act === "insert" || act === "fn") state.expression += val;
      else if (act === "clear") {
        state.expression = "";
        state.lastResult = 0;
      } else if (act === "backspace") state.expression = state.expression.slice(0, -1);
      else if (act === "pow2") state.expression += "^2";
      else if (act === "pow3") state.expression += "^3";
      else if (act === "fact") state.expression += "!";
      else if (act === "inv") state.expression = state.expression ? "1/(" + state.expression + ")" : "1/";
      else if (act === "ans") state.expression += String(state.lastResult);
      else if (act === "calculate") {
        try {
          var res = evaluateExpression(state.expression);
          saveHistory(state.expression, res);
          state.lastResult = res;
          if (byId("resultDisplay")) byId("resultDisplay").textContent = String(res);
        } catch (e) {
          if (byId("resultDisplay")) byId("resultDisplay").textContent = "Error";
          showToast("Invalid expression");
        }
        return;
      }
      refreshSci();
    });
  });

  document.querySelectorAll("#scientificPanel [data-mem]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var m = btn.getAttribute("data-mem");
      var cur = Number(byId("resultDisplay") && byId("resultDisplay").textContent) || state.lastResult || 0;
      if (m === "MC") state.memory = 0;
      else if (m === "MR") {
        state.expression += String(state.memory);
        refreshSci();
      } else if (m === "M+") state.memory += cur;
      else if (m === "M-") state.memory -= cur;
      if (byId("memIndicator")) byId("memIndicator").classList.toggle("hidden", state.memory === 0);
      showToast("Memory " + m);
    });
  });

  // Standard Calculator
  function refreshStd() {
    if (byId("stdExpressionDisplay")) byId("stdExpressionDisplay").textContent = state.stdExpr || "Ready to calculate";
    if (byId("stdResultDisplay")) byId("stdResultDisplay").textContent = state.stdCurrent;
    if (byId("stdMemIndicator")) byId("stdMemIndicator").classList.toggle("hidden", state.stdMemory === 0);
  }

  var copyStdBtn = byId("copyStdResultBtn");
  if (copyStdBtn) {
    copyStdBtn.addEventListener("click", function () {
      var txt = (byId("stdResultDisplay") && byId("stdResultDisplay").textContent) || "0";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).catch(function () {});
      }
      showToast("Copied: " + txt);
    });
  }

  document.querySelectorAll("#standardPanel [data-std-action]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var act = btn.getAttribute("data-std-action");
      var val = btn.getAttribute("data-val") || "";

      if (act === "insert") {
        if (state.stdCurrent === "0" && /^[0-9.]$/.test(val)) {
          state.stdCurrent = val === "." ? "0." : val;
        } else {
          state.stdCurrent += val;
        }
        state.stdExpr = state.stdCurrent;
      } else if (act === "clear") {
        state.stdCurrent = "0";
        state.stdExpr = "";
      } else if (act === "ce") state.stdCurrent = "0";
      else if (act === "backspace") {
        state.stdCurrent = state.stdCurrent.length > 1 ? state.stdCurrent.slice(0, -1) : "0";
        state.stdExpr = state.stdCurrent;
      } else if (act === "negate") {
        if (state.stdCurrent !== "0") {
          state.stdCurrent = state.stdCurrent.charAt(0) === "-" ? state.stdCurrent.slice(1) : "-" + state.stdCurrent;
          state.stdExpr = state.stdCurrent;
        }
      } else if (act === "percent") {
        var n = parseFloat(state.stdCurrent);
        if (!isNaN(n)) {
          state.stdCurrent = String(Number((n / 100).toPrecision(12)));
          state.stdExpr = state.stdCurrent;
        }
      } else if (act === "inv") {
        var n1 = parseFloat(state.stdCurrent);
        if (!isNaN(n1) && n1 !== 0) {
          var r1 = Number((1 / n1).toPrecision(12));
          saveHistory("1/(" + n1 + ")", r1);
          state.stdCurrent = String(r1);
          state.stdExpr = "1/(" + n1 + ")";
        } else state.stdCurrent = "Error";
      } else if (act === "pow2") {
        var n2 = parseFloat(state.stdCurrent);
        if (!isNaN(n2)) {
          var r2 = Number((n2 * n2).toPrecision(12));
          saveHistory("(" + n2 + ")²", r2);
          state.stdCurrent = String(r2);
          state.stdExpr = "(" + n2 + ")²";
        }
      } else if (act === "sqrt") {
        var n3 = parseFloat(state.stdCurrent);
        if (!isNaN(n3) && n3 >= 0) {
          var r3 = Number(Math.sqrt(n3).toPrecision(12));
          saveHistory("√(" + n3 + ")", r3);
          state.stdCurrent = String(r3);
          state.stdExpr = "√(" + n3 + ")";
        } else state.stdCurrent = "Error";
      } else if (act === "calculate") {
        try {
          var toEval = state.stdExpr || state.stdCurrent;
          var res = evaluateExpression(toEval);
          saveHistory(toEval, res);
          state.stdCurrent = String(res);
          state.lastResult = res;
        } catch (e) {
          state.stdCurrent = "Error";
        }
      }
      refreshStd();
    });
  });

  document.querySelectorAll("#standardPanel [data-std-mem]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var m = btn.getAttribute("data-std-mem");
      var cur = parseFloat(state.stdCurrent) || 0;
      if (m === "MC") state.stdMemory = 0;
      else if (m === "MR") {
        state.stdCurrent = String(state.stdMemory);
        state.stdExpr = state.stdCurrent;
      } else if (m === "MS") state.stdMemory = cur;
      else if (m === "M+") state.stdMemory += cur;
      else if (m === "M-") state.stdMemory -= cur;
      refreshStd();
      showToast("Standard Memory " + m);
    });
  });

  // Graphing
  function drawGraph() {
    var canvas = byId("graphCanvas");
    var input = byId("graphFuncInput");
    if (!canvas || !input) return;
    var ctx = canvas.getContext("2d");
    var w = canvas.width;
    var h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.moveTo(w / 2, 0);
    ctx.lineTo(w / 2, h);
    ctx.stroke();

    var raw = input.value
      .replace(/\^/g, "**")
      .replace(/\bsin\(/g, "Math.sin(")
      .replace(/\bcos\(/g, "Math.cos(")
      .replace(/\btan\(/g, "Math.tan(")
      .replace(/\bsqrt\(/g, "Math.sqrt(")
      .replace(/\blog\(/g, "Math.log10(")
      .replace(/\bln\(/g, "Math.log(")
      .replace(/\babs\(/g, "Math.abs(")
      .replace(/π/g, "Math.PI");

    var fn;
    try {
      fn = new Function("x", '"use strict"; return (' + raw + ");");
    } catch (e) {
      return;
    }

    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    var started = false;
    for (var px = 0; px <= w; px += 2) {
      var x = (px - w / 2) / state.zoom;
      var y;
      try {
        y = fn(x);
      } catch (e) {
        started = false;
        continue;
      }
      if (typeof y !== "number" || !isFinite(y)) {
        started = false;
        continue;
      }
      var py = h / 2 - y * state.zoom;
      if (py < -2000 || py > h + 2000) {
        started = false;
        continue;
      }
      if (!started) {
        ctx.moveTo(px, py);
        started = true;
      } else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }

  if (byId("plotGraphBtn")) byId("plotGraphBtn").addEventListener("click", drawGraph);
  if (byId("zoomInBtn")) {
    byId("zoomInBtn").addEventListener("click", function () {
      state.zoom = Math.min(200, state.zoom + 10);
      drawGraph();
    });
  }
  if (byId("zoomOutBtn")) {
    byId("zoomOutBtn").addEventListener("click", function () {
      state.zoom = Math.max(10, state.zoom - 10);
      drawGraph();
    });
  }

  // Programmer
  function runProgrammerCalc() {
    var out = byId("progResult");
    if (!out) return;
    var base = parseInt((byId("progBase") && byId("progBase").value) || "10", 10);
    var op = (byId("progOp") && byId("progOp").value) || "none";
    var a = parseInt(((byId("progInputA") && byId("progInputA").value) || "0").trim(), base);
    var b = parseInt(((byId("progInputB") && byId("progInputB").value) || "0").trim(), base);
    if (isNaN(a)) {
      out.textContent = "Invalid input A for selected base";
      return;
    }
    var val = a;
    if (op !== "none") {
      if (isNaN(b)) {
        out.textContent = "Invalid input B for selected base";
        return;
      }
      if (op === "+") val = a + b;
      else if (op === "-") val = a - b;
      else if (op === "*") val = a * b;
      else if (op === "/") val = b !== 0 ? Math.trunc(a / b) : NaN;
      else if (op === "&") val = a & b;
      else if (op === "|") val = a | b;
      else if (op === "^") val = a ^ b;
      else if (op === "<<") val = a << b;
      else if (op === ">>") val = a >> b;
    }
    if (isNaN(val)) {
      out.textContent = "Math error";
      return;
    }
    out.textContent = "HEX: " + val.toString(16).toUpperCase() + " | DEC: " + val.toString(10) + " | OCT: " + val.toString(8) + " | BIN: " + (val >>> 0).toString(2);
  }

  if (byId("progCalcBtn")) byId("progCalcBtn").addEventListener("click", runProgrammerCalc);
  ["progInputA", "progInputB", "progBase", "progOp"].forEach(function (id) {
    var el = byId(id);
    if (el) {
      el.addEventListener("input", runProgrammerCalc);
      el.addEventListener("change", runProgrammerCalc);
    }
  });

  // Date Calculation
  function initDates() {
    var today = new Date().toISOString().slice(0, 10);
    if (byId("dateFrom") && !byId("dateFrom").value) byId("dateFrom").value = today;
    if (byId("dateTo") && !byId("dateTo").value) byId("dateTo").value = today;
  }

  function calcDateDiff() {
    initDates();
    var f = byId("dateFrom") && byId("dateFrom").value;
    var t = byId("dateTo") && byId("dateTo").value;
    var box = byId("dateCalcResult");
    if (!f || !t || !box) return;
    var days = Math.round(Math.abs(new Date(t + "T00:00:00") - new Date(f + "T00:00:00")) / 86400000);
    box.textContent = "Difference: " + days + " days (" + (days / 7).toFixed(2) + " weeks)";
  }

  function calcDateAdd() {
    initDates();
    var startVal = byId("dateFrom") && byId("dateFrom").value;
    var offset = parseInt((byId("dateDaysOffset") && byId("dateDaysOffset").value) || "0", 10) || 0;
    var box = byId("dateCalcResult");
    if (!startVal || !box) return;
    var dt = new Date(startVal + "T00:00:00");
    dt.setDate(dt.getDate() + offset);
    box.textContent = "Result Date (" + (offset >= 0 ? "+" + offset : offset) + " days): " + dt.toISOString().slice(0, 10) + " (" + dt.toDateString() + ")";
  }

  if (byId("calcDateDiffBtn")) byId("calcDateDiffBtn").addEventListener("click", calcDateDiff);
  if (byId("calcDateAddBtn")) byId("calcDateAddBtn").addEventListener("click", calcDateAdd);

  // Quadratic
  if (byId("solveQuadBtn")) {
    byId("solveQuadBtn").addEventListener("click", function () {
      var a = parseFloat((byId("coeffA") && byId("coeffA").value) || "0");
      var b = parseFloat((byId("coeffB") && byId("coeffB").value) || "0");
      var c = parseFloat((byId("coeffC") && byId("coeffC").value) || "0");
      var box = byId("quadResult");
      if (!box) return;
      if (a === 0) {
        box.textContent = b === 0 ? (c === 0 ? "Infinite solutions" : "No solution") : "Linear root: x = " + fmt(-c / b);
        return;
      }
      var disc = b * b - 4 * a * c;
      if (disc > 0) {
        box.textContent = "Two real roots: x₁ = " + fmt((-b + Math.sqrt(disc)) / (2 * a)) + ", x₂ = " + fmt((-b - Math.sqrt(disc)) / (2 * a));
      } else if (disc === 0) {
        box.textContent = "Repeated real root: x = " + fmt(-b / (2 * a));
      } else {
        var re = -b / (2 * a);
        var im = Math.sqrt(-disc) / (2 * a);
        box.textContent = "Complex roots: x₁ = " + fmt(re) + " + " + fmt(im) + "i, x₂ = " + fmt(re) + " − " + fmt(im) + "i";
      }
    });
  }

  // Matrix 2x2
  function readMat(p) {
    return [
      [parseFloat((byId(p + "11") && byId(p + "11").value) || "0") || 0, parseFloat((byId(p + "12") && byId(p + "12").value) || "0") || 0],
      [parseFloat((byId(p + "21") && byId(p + "21").value) || "0") || 0, parseFloat((byId(p + "22") && byId(p + "22").value) || "0") || 0]
    ];
  }

  if (byId("matAddBtn")) {
    byId("matAddBtn").addEventListener("click", function () {
      var A = readMat("a");
      var B = readMat("b");
      if (byId("matrixResult")) {
        byId("matrixResult").textContent = "A + B = [[" + (A[0][0] + B[0][0]) + ", " + (A[0][1] + B[0][1]) + "], [" + (A[1][0] + B[1][0]) + ", " + (A[1][1] + B[1][1]) + "]]";
      }
    });
  }

  if (byId("matMulBtn")) {
    byId("matMulBtn").addEventListener("click", function () {
      var A = readMat("a");
      var B = readMat("b");
      if (byId("matrixResult")) {
        byId("matrixResult").textContent = "A × B = [[" + (A[0][0] * B[0][0] + A[0][1] * B[1][0]) + ", " + (A[0][0] * B[0][1] + A[0][1] * B[1][1]) + "], [" + (A[1][0] * B[0][0] + A[1][1] * B[1][0]) + ", " + (A[1][0] * B[0][1] + A[1][1] * B[1][1]) + "]]";
      }
    });
  }

  if (byId("matDetBtn")) {
    byId("matDetBtn").addEventListener("click", function () {
      var A = readMat("a");
      if (byId("matrixResult")) {
        byId("matrixResult").textContent = "det(A) = " + (A[0][0] * A[1][1] - A[0][1] * A[1][0]);
      }
    });
  }

  // Statistics
  if (byId("calcStatsBtn")) {
    byId("calcStatsBtn").addEventListener("click", function () {
      var raw = ((byId("statsInput") && byId("statsInput").value) || "")
        .split(",")
        .map(function (s) {
          return parseFloat(s.trim());
        })
        .filter(function (n) {
          return !isNaN(n);
        });
      var box = byId("statsResult");
      if (!box) return;
      if (!raw.length) {
        box.textContent = "Please enter valid numbers";
        return;
      }
      var sorted = raw.slice().sort(function (x, y) {
        return x - y;
      });
      var sum = raw.reduce(function (a, b) {
        return a + b;
      }, 0);
      var mean = sum / raw.length;
      var mid = Math.floor(sorted.length / 2);
      var median = sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
      box.textContent = "Count: " + raw.length + " | Sum: " + fmt(sum) + " | Mean: " + fmt(mean) + " | Median: " + fmt(median);
    });
  }

  // Number Systems
  function convertBase() {
    var raw = ((byId("baseInput") && byId("baseInput").value) || "").trim();
    var fromB = parseInt((byId("baseFrom") && byId("baseFrom").value) || "10", 10);
    var val = parseInt(raw, fromB);
    if (isNaN(val)) {
      if (byId("outDec")) byId("outDec").textContent = "Err";
      if (byId("outBin")) byId("outBin").textContent = "Err";
      if (byId("outOct")) byId("outOct").textContent = "Err";
      if (byId("outHex")) byId("outHex").textContent = "Err";
      return;
    }
    if (byId("outDec")) byId("outDec").textContent = val.toString(10);
    if (byId("outBin")) byId("outBin").textContent = (val >>> 0).toString(2);
    if (byId("outOct")) byId("outOct").textContent = val.toString(8);
    if (byId("outHex")) byId("outHex").textContent = val.toString(16).toUpperCase();
  }

  if (byId("convertBaseBtn")) byId("convertBaseBtn").addEventListener("click", convertBase);
  if (byId("baseInput")) byId("baseInput").addEventListener("input", convertBase);
  if (byId("baseFrom")) byId("baseFrom").addEventListener("change", convertBase);

  // Unit Converters
  var activeConvKey = "length";

  function setupUnitConverter(key) {
    activeConvKey = key;
    var cfg = CONVERTER_DATA[key];
    if (!cfg) return;
    if (byId("unitConverterBadge")) byId("unitConverterBadge").textContent = cfg.label;
    var units = cfg.isTemp ? cfg.units : Object.keys(cfg.rates);
    var fromSel = byId("unitFromSelect");
    var toSel = byId("unitToSelect");
    if (!fromSel || !toSel) return;

    fromSel.innerHTML = units
      .map(function (u, i) {
        return '<option value="' + esc(u) + '"' + (i === 0 ? " selected" : "") + ">" + esc(u) + "</option>";
      })
      .join("");
    toSel.innerHTML = units
      .map(function (u, i) {
        return '<option value="' + esc(u) + '"' + (i === 1 ? " selected" : "") + ">" + esc(u) + "</option>";
      })
      .join("");
    runUnitConv();
  }

  function runUnitConv() {
    var cfg = CONVERTER_DATA[activeConvKey];
    var valEl = byId("unitValueInput");
    var fromSel = byId("unitFromSelect");
    var toSel = byId("unitToSelect");
    var box = byId("unitConverterResult");
    if (!cfg || !valEl || !fromSel || !toSel || !box) return;

    var num = parseFloat(valEl.value);
    if (isNaN(num)) {
      box.textContent = "Enter a valid number";
      return;
    }

    if (cfg.isTemp) {
      var c;
      if (fromSel.value.indexOf("Celsius") !== -1) c = num;
      else if (fromSel.value.indexOf("Fahrenheit") !== -1) c = ((num - 32) * 5) / 9;
      else c = num - 273.15;

      var out;
      if (toSel.value.indexOf("Celsius") !== -1) out = c;
      else if (toSel.value.indexOf("Fahrenheit") !== -1) out = (c * 9) / 5 + 32;
      else out = c + 273.15;

      box.textContent = num + " " + fromSel.value + " = " + fmt(out) + " " + toSel.value;
      return;
    }

    var rFrom = cfg.rates[fromSel.value];
    var rTo = cfg.rates[toSel.value];
    if (!rFrom || !rTo) return;
    box.textContent = num + " " + fromSel.value + " = " + fmt((num / rFrom) * rTo) + " " + toSel.value;
  }

  if (byId("convertUnitBtn")) byId("convertUnitBtn").addEventListener("click", runUnitConv);
  if (byId("unitValueInput")) byId("unitValueInput").addEventListener("input", runUnitConv);
  if (byId("unitFromSelect")) byId("unitFromSelect").addEventListener("change", runUnitConv);
  if (byId("unitToSelect")) byId("unitToSelect").addEventListener("change", runUnitConv);

  // Offline Math AI Pro + Step-by-Step Explanation
  function parseLinear2D(eqStr) {
    var sides = eqStr.split("=");
    if (sides.length !== 2) return null;
    var expr = "(" + sides[0] + ") - (" + sides[1] + ")";
    expr = expr
      .replace(/\s+/g, "")
      .replace(/(\d)([xy])/gi, "$1*$2")
      .replace(/([+-])([xy])/gi, "$11*$2")
      .replace(/(^|[+\-(])([xy])/gi, "$11*$2");
    try {
      var fn = new Function("x", "y", '"use strict"; return (' + expr + ");");
      var c00 = fn(0, 0);
      var c10 = fn(1, 0) - c00;
      var c01 = fn(0, 1) - c00;
      if (Math.abs(fn(2, 3) - (c00 + 2 * c10 + 3 * c01)) > 1e-7) return null;
      return { a: c10, b: c01, rhs: -c00 };
    } catch (e) {
      return null;
    }
  }

  function solveSim2x2(raw) {
    var parts = raw.split(/[,;\n]+/).map(function (s) {
      return s.trim();
    }).filter(Boolean);
    if (parts.length !== 2 || raw.toLowerCase().indexOf("x") === -1 || raw.toLowerCase().indexOf("y") === -1) return null;
    var e1 = parseLinear2D(parts[0]);
    var e2 = parseLinear2D(parts[1]);
    if (!e1 || !e2) return null;
    var det = e1.a * e2.b - e1.b * e2.a;
    if (Math.abs(det) < 1e-10) {
      return "📌 System of 2×2 Equations\nEquations: " + parts[0] + " & " + parts[1] + "\nExplanation: Determinant D = 0.\n✅ No unique solution.";
    }
    var detX = e1.rhs * e2.b - e1.b * e2.rhs;
    var detY = e1.a * e2.rhs - e1.rhs * e2.a;
    var x = detX / det;
    var y = detY / det;
    return [
      "📌 Topic: Simultaneous Linear Equations (Cramer's Rule)",
      "Given: (1) " + parts[0] + "   |   (2) " + parts[1],
      "Step 1 (Determinant D): " + fmt(det),
      "Step 2 (Dₓ & Dᵧ): Dₓ = " + fmt(detX) + ",  Dᵧ = " + fmt(detY),
      "✅ Final Answer: x = " + fmt(x) + ",  y = " + fmt(y)
    ].join("\n");
  }

  function diffPolySteps(polyStr) {
    var clean = polyStr.trim();
    var parts = clean.replace(/\s+/g, "").replace(/-/g, "+-").replace(/^\+/, "").split("+").filter(Boolean);
    var terms = [];
    var steps = [];
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i];
      if (part.indexOf("x") === -1) {
        steps.push("• d/dx(" + part + ") = 0");
        continue;
      }
      var powM = part.match(/^([+-]?\d*(?:\.\d+)?)?\*?x\^([+-]?\d+(?:\.\d+)?)$/);
      var linM = part.match(/^([+-]?\d*(?:\.\d+)?)?\*?x$/);
      if (powM) {
        var rc = powM[1];
        var c = rc === "" || rc === "+" ? 1 : rc === "-" ? -1 : parseFloat(rc);
        var p = parseFloat(powM[2]);
        var nc = c * p;
        var np = p - 1;
        steps.push("• Power rule: d/dx(" + part + ") = " + fmt(nc) + "x^" + fmt(np));
        if (nc === 0) continue;
        if (np === 0) terms.push(fmt(nc));
        else if (np === 1) terms.push(fmt(nc) + "x");
        else terms.push(fmt(nc) + "x^" + fmt(np));
      } else if (linM) {
        var rc2 = linM[1];
        var c2 = rc2 === "" || rc2 === "+" ? 1 : rc2 === "-" ? -1 : parseFloat(rc2);
        steps.push("• Linear rule: d/dx(" + part + ") = " + fmt(c2));
        if (c2 !== 0) terms.push(fmt(c2));
      } else return null;
    }
    return [
      "📌 Topic: Differentiation (Power Rule)",
      "Function: " + clean,
      steps.join("\n"),
      "✅ f'(x) = " + (terms.length ? terms.join(" + ").replace(/\+ -/g, "- ") : "0")
    ].join("\n");
  }

  function intPolySteps(polyStr, loStr, hiStr) {
    var clean = polyStr.trim();
    var parts = clean.replace(/\s+/g, "").replace(/-/g, "+-").replace(/^\+/, "").split("+").filter(Boolean);
    var terms = [];
    var steps = [];
    var antiJs = [];
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i];
      var powM = part.match(/^([+-]?\d*(?:\.\d+)?)?\*?x\^([+-]?\d+(?:\.\d+)?)$/);
      var linM = part.match(/^([+-]?\d*(?:\.\d+)?)?\*?x$/);
      var numM = part.match(/^([+-]?\d+(?:\.\d+)?)$/);
      if (powM) {
        var rc = powM[1];
        var c = rc === "" || rc === "+" ? 1 : rc === "-" ? -1 : parseFloat(rc);
        var p = parseFloat(powM[2]);
        if (p === -1) return null;
        var np = p + 1;
        var nc = c / np;
        steps.push("• ∫ " + part + " dx = " + fmt(nc) + "x^" + fmt(np));
        terms.push(fmt(nc) + "x^" + fmt(np));
        antiJs.push("(" + nc + ")*(x**(" + np + "))");
      } else if (linM) {
        var rc2 = linM[1];
        var c2 = rc2 === "" || rc2 === "+" ? 1 : rc2 === "-" ? -1 : parseFloat(rc2);
        steps.push("• ∫ " + part + " dx = " + fmt(c2 / 2) + "x^2");
        terms.push(fmt(c2 / 2) + "x^2");
        antiJs.push("(" + c2 / 2 + ")*(x**2)");
      } else if (numM) {
        var c3 = parseFloat(numM[1]);
        steps.push("• ∫ " + part + " dx = " + fmt(c3) + "x");
        if (c3 !== 0) {
          terms.push(fmt(c3) + "x");
          antiJs.push("(" + c3 + ")*x");
        }
      } else return null;
    }

    if (loStr !== undefined && hiStr !== undefined) {
      var a = evaluateExpression(loStr);
      var b = evaluateExpression(hiStr);
      var F = new Function("x", '"use strict"; return (' + (antiJs.length ? antiJs.join(" + ") : "0") + ");");
      return [
        "📌 Topic: Definite Integral (" + loStr + " to " + hiStr + ")",
        "Integrand: " + clean,
        steps.join("\n"),
        "✅ Value: " + fmt(F(b) - F(a))
      ].join("\n");
    }

    return [
      "📌 Topic: Indefinite Integral",
      "Integrand: " + clean,
      steps.join("\n"),
      "✅ Integral: " + ((terms.length ? terms.join(" + ").replace(/\+ -/g, "- ") : "0") + " + C")
    ].join("\n");
  }

  function solveEqSteps(eqStr) {
    var sides = eqStr.split("=");
    if (sides.length !== 2) return null;
    function coeffs(side) {
      var expr = side.replace(/(\d)(x)/gi, "$1*$2").replace(/\^/g, "**");
      var f = new Function("x", '"use strict"; return (' + expr + ");");
      var c = f(0);
      var yp = f(1);
      var yn = f(-1);
      var a = (yp + yn - 2 * c) / 2;
      var b = yp - c - a;
      return { a: a, b: b, c: c };
    }
    try {
      var L = coeffs(sides[0]);
      var R = coeffs(sides[1]);
      var a = L.a - R.a;
      var b = L.b - R.b;
      var c = L.c - R.c;
      if (Math.abs(a) < 1e-10) {
        if (Math.abs(b) < 1e-10) return Math.abs(c) < 1e-10 ? "✅ Infinitely many solutions" : "✅ No solution";
        return "📌 Linear Equation: " + eqStr + "\nStep 1: " + fmt(b) + "x = " + fmt(-c) + "\n✅ x = " + fmt(-c / b);
      }
      var disc = b * b - 4 * a * c;
      var lines = [
        "📌 Topic: Quadratic Equation",
        "Standard Form: " + fmt(a) + "x² + (" + fmt(b) + ")x + (" + fmt(c) + ") = 0",
        "Discriminant Δ = " + fmt(disc)
      ];
      if (disc > 0) {
        lines.push("✅ x₁ = " + fmt((-b + Math.sqrt(disc)) / (2 * a)) + ",  x₂ = " + fmt((-b - Math.sqrt(disc)) / (2 * a)));
      } else if (Math.abs(disc) < 1e-10) {
        lines.push("✅ x = " + fmt(-b / (2 * a)));
      } else {
        var re = -b / (2 * a);
        var im = Math.sqrt(-disc) / (2 * a);
        lines.push("✅ x₁ = " + fmt(re) + " + " + fmt(im) + "i,  x₂ = " + fmt(re) + " − " + fmt(im) + "i");
      }
      return lines.join("\n");
    } catch (e) {
      return null;
    }
  }

  function renderAiGraph(query) {
    var wrap = byId("mathAiGraphWrap");
    var canvas = byId("mathAiGraphCanvas");
    if (!wrap || !canvas) return;
    var m = query.match(/^(?:y\s*=|f\(x\)\s*=)\s*(.+)$/i);
    if (!m) {
      wrap.classList.add("hidden");
      return;
    }
    var expr = m[1]
      .replace(/(\d)(x)/gi, "$1*$2")
      .replace(/\^/g, "**")
      .replace(/\bsin\(/g, "Math.sin(")
      .replace(/\bcos\(/g, "Math.cos(")
      .replace(/\btan\(/g, "Math.tan(")
      .replace(/\bsqrt\(/g, "Math.sqrt(")
      .replace(/\blog\(/g, "Math.log10(")
      .replace(/\bln\(/g, "Math.log(")
      .replace(/\babs\(/g, "Math.abs(");

    var fn;
    try {
      fn = new Function("x", '"use strict"; return (' + expr + ");");
    } catch (e) {
      wrap.classList.add("hidden");
      return;
    }

    wrap.classList.remove("hidden");
    var ctx = canvas.getContext("2d");
    var w = canvas.width;
    var h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = "#94a3b8";
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.moveTo(w / 2, 0);
    ctx.lineTo(w / 2, h);
    ctx.stroke();

    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    var started = false;
    for (var px = 0; px <= w; px += 2) {
      var x = (px - w / 2) / 32;
      var y;
      try {
        y = fn(x);
      } catch (e) {
        started = false;
        continue;
      }
      if (typeof y !== "number" || !isFinite(y)) {
        started = false;
        continue;
      }
      var py = h / 2 - y * 32;
      if (py < -1500 || py > h + 1500) {
        started = false;
        continue;
      }
      if (!started) {
        ctx.moveTo(px, py);
        started = true;
      } else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }

  function solveMathAiQuestion(rawQ) {
    var q = String(rawQ || "").trim();
    renderAiGraph(q);
    if (!q) return "Enter a math problem or snap/upload a photo.";

    var gcdM = q.match(/^gcd\s*\(\s*([+-]?\d+)\s*,\s*([+-]?\d+)\s*\)$/i);
    if (gcdM) {
      var ga = parseInt(gcdM[1], 10);
      var gb = parseInt(gcdM[2], 10);
      return "📌 GCD & LCM\n✅ GCD(" + ga + ", " + gb + ") = " + gcd(ga, gb) + " | LCM(" + ga + ", " + gb + ") = " + lcm(ga, gb);
    }

    var lcmM = q.match(/^lcm\s*\(\s*([+-]?\d+)\s*,\s*([+-]?\d+)\s*\)$/i);
    if (lcmM) {
      var la = parseInt(lcmM[1], 10);
      var lb = parseInt(lcmM[2], 10);
      return "📌 LCM & GCD\n✅ LCM(" + la + ", " + lb + ") = " + lcm(la, lb) + " | GCD(" + la + ", " + lb + ") = " + gcd(la, lb);
    }

    var primeM = q.match(/^(?:prime|factors|factorize)\s*\(\s*([+-]?\d+)\s*\)$/i);
    if (primeM) {
      var pn = parseInt(primeM[1], 10);
      var pf = primeFactors(pn);
      return "📌 Prime Factorization (" + pn + ")\nIs Prime: " + (isPrime(pn) ? "Yes" : "No") + "\n✅ Factors: " + (pf.length ? pf.join(" × ") : "N/A");
    }

    var defIntM = q.match(/^(?:integrate|integral\s+of|∫)\s+(.+?)\s+from\s+([^\s]+)\s+to\s+([^\s]+)$/i);
    if (defIntM) {
      var dRes = intPolySteps(defIntM[1], defIntM[2], defIntM[3]);
      if (dRes) return dRes;
    }

    var intM = q.match(/^(?:integrate|integral\s+of|∫\s*)([\s\S]+?)(?:\s*dx)?$/i);
    if (intM) {
      var iRes = intPolySteps(intM[1]);
      if (iRes) return iRes;
    }

    var derivM = q.match(/^(?:derivative\s+of|d\/dx\s*\(?|diff\s+)([\s\S]+?)(?:\))?$/i);
    if (derivM) {
      var dvRes = diffPolySteps(derivM[1]);
      if (dvRes) return dvRes;
    }

    var simRes = solveSim2x2(q);
    if (simRes) return simRes;

    if (q.indexOf("=") !== -1 && !/^(?:y|f\(x\))\s*=/i.test(q)) {
      var eqRes = solveEqSteps(q);
      if (eqRes) return eqRes;
    }

    try {
      var cleanExpr = /^(?:y|f\(x\))\s*=\s*(.+)$/i.test(q) ? q.replace(/^(?:y|f\(x\))\s*=\s*/i, "") : q;
      var val = evaluateExpression(cleanExpr);
      return "📌 Mathematical Evaluation\nInput: " + q + "\n✅ Final Answer: " + fmt(val);
    } catch (e) {
      return "Could not parse \"" + q + "\". Try: 2x + 5 = 15, x^2 - 5x + 6 = 0, derivative of x^3, integrate x^2, gcd(48, 18)";
    }
  }

  function solveMathAiAndExplain() {
    var box = byId("mathAiResult");
    var inp = byId("mathAiInput");
    if (!box || !inp) return;
    var output = solveMathAiQuestion(inp.value);
    box.textContent = output;
    var lines = output.split("\n");
    saveHistory("AI: " + inp.value, lines[lines.length - 1] || output);
  }

  if (byId("solveMathAiBtn")) byId("solveMathAiBtn").addEventListener("click", solveMathAiAndExplain);
  if (byId("mathAiInput")) {
    byId("mathAiInput").addEventListener("keydown", function (e) {
      if (e.key === "Enter") solveMathAiAndExplain();
    });
  }

  document.querySelectorAll(".ai-sample-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (byId("mathAiInput")) byId("mathAiInput").value = btn.getAttribute("data-q") || "";
      solveMathAiAndExplain();
    });
  });

  // Camera Capture + Auto-Solve
  var camStream = null;

  function stopAiCamera() {
    if (camStream) {
      camStream.getTracks().forEach(function (t) {
        t.stop();
      });
      camStream = null;
    }
    if (byId("snapAndSolveBtn")) byId("snapAndSolveBtn").classList.add("hidden");
    if (byId("closeCameraBtn")) byId("closeCameraBtn").classList.add("hidden");
  }

  function processCapturedCanvas(canvas) {
    var statusEl = byId("cameraOcrStatus");
    if (byId("mathSnapshotCanvas")) byId("mathSnapshotCanvas").classList.remove("hidden");

    if (window.Tesseract && typeof window.Tesseract.recognize === "function") {
      if (statusEl) statusEl.textContent = "Recognizing math text from captured photo...";
      window.Tesseract.recognize(canvas, "eng")
        .then(function (res) {
          var detected = ((res && res.data && res.data.text) || "").replace(/\s+/g, " ").trim();
          if (detected && byId("mathAiInput")) {
            byId("mathAiInput").value = detected;
            if (statusEl) statusEl.textContent = "Detected: \"" + detected + "\"";
          }
          solveMathAiAndExplain();
        })
        .catch(function () {
          if (statusEl) statusEl.textContent = "Photo captured! Enter/confirm expression above and click 'Solve & Explain'.";
          if (byId("mathAiInput")) byId("mathAiInput").focus();
        });
      return;
    }

    if (statusEl) {
      statusEl.textContent = "Photo captured! Type/verify the math question in the box above and click 'Solve & Explain'.";
    }
    if (byId("mathAiInput")) byId("mathAiInput").focus();
  }

  if (byId("openCameraBtn")) {
    byId("openCameraBtn").addEventListener("click", function () {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (byId("mathImageUpload")) byId("mathImageUpload").click();
        return;
      }
      navigator.mediaDevices
        .getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false })
        .then(function (stream) {
          camStream = stream;
          if (byId("mathCameraVideo")) byId("mathCameraVideo").srcObject = stream;
          if (byId("cameraStage")) byId("cameraStage").classList.remove("hidden");
          if (byId("snapAndSolveBtn")) byId("snapAndSolveBtn").classList.remove("hidden");
          if (byId("closeCameraBtn")) byId("closeCameraBtn").classList.remove("hidden");
        })
        .catch(function () {
          if (byId("mathImageUpload")) byId("mathImageUpload").click();
        });
    });
  }

  if (byId("snapAndSolveBtn")) {
    byId("snapAndSolveBtn").addEventListener("click", function () {
      var video = byId("mathCameraVideo");
      var canvas = byId("mathSnapshotCanvas");
      if (!video || !canvas) return;
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 360;
      canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
      stopAiCamera();
      processCapturedCanvas(canvas);
    });
  }

  if (byId("closeCameraBtn")) {
    byId("closeCameraBtn").addEventListener("click", function () {
      stopAiCamera();
      if (byId("cameraStage")) byId("cameraStage").classList.add("hidden");
    });
  }

  if (byId("mathImageUpload")) {
    byId("mathImageUpload").addEventListener("change", function (e) {
      var file = e.target.files && e.target.files[0];
      var canvas = byId("mathSnapshotCanvas");
      if (!file || !canvas) return;
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        if (byId("cameraStage")) byId("cameraStage").classList.remove("hidden");
        canvas.width = img.width || 640;
        canvas.height = img.height || 360;
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        processCapturedCanvas(canvas);
      };
      img.src = url;
    });
  }

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    });
  }

  updateOfflineStatus();
  renderHistory();
  refreshSci();
  refreshStd();
  initDates();
  solveMathAiAndExplain();
});