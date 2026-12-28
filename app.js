(function () {
  "use strict";

  var STORAGE_KEY = "plan600_dashboard_state_v1";
  var TOTAL_PLAN_DAYS = 600;
  var DAYS_PER_MONTH_REF = 20;
  var MAX_IMPORT_BYTES = 5 * 1024 * 1024; // 5 MB
  var NOTE_SAVE_DEBOUNCE_MS = 400;
  var NOTE_TOAST_DEBOUNCE_MS = 1100;
  var SEARCH_DEBOUNCE_MS = 160;
  var STAGE_KEYS = ["etapa1", "etapa2", "etapa3", "etapa4", "etapa5"];
  var VALID_TABS = ["ejecucion", "direccion", "negocio"];
  var VALID_ROI_CHOICES = ["optima", "gratis", "pendiente"];

  // Iconos SVG minimalistas en línea (trazo fino 1.5px, cero emojis)
  var ICONS = {
    sun: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    target: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',
    arrowRight: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    copy: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    check: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    checkCircle: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
    alertCircle: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
    alertTriangle: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    chevronDown: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    chevronUp: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>',
    close: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    lock: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    listChecks: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/></svg>',
    compass: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    briefcase: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    terminal: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    fileText: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    shield: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    cpu: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>',
    award: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    scale: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>',
    layers: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>'
  };

  var storageAvailable = checkStorageAvailability();
  var memoryFallbackState = null;

  var noteSaveTimer = null;
  var noteToastTimer = null;
  var pendingNoteSave = false;
  var searchDebounceTimer = null;

  var cachedPlan = null;
  var blockSearchCache = {};

  var state = loadState();
  var uiState = {
    activeStageKey: state.activeStageKey || "etapa1",
    openBlocks: {},
    activeTabs: {},
    openNotes: {},
    stageDetailsOpen: {},
    validatorExpanded: false,
    validatorDismissed: false,
    searchQuery: "",
    roiFilter: "all",
    statusFilter: "all"
  };

  var dom = {
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    themeToggleIcon: document.getElementById("themeToggleIcon"),
    themeToggleText: document.getElementById("themeToggleText"),
    exportBtn: document.getElementById("exportBtn"),
    importBtn: document.getElementById("importBtn"),
    importFileInput: document.getElementById("importFileInput"),
    resetBtn: document.getElementById("resetBtn"),
    validatorBannerSection: document.getElementById("validatorBannerSection"),
    focusHeroSection: document.getElementById("focusHeroSection"),
    daysLoggedInput: document.getElementById("daysLoggedInput"),
    decDayBtn: document.getElementById("decDayBtn"),
    incDayBtn: document.getElementById("incDayBtn"),
    daysProgressBar: document.getElementById("daysProgressBar"),
    daysProgressPct: document.getElementById("daysProgressPct"),
    monthsEstimate: document.getElementById("monthsEstimate"),
    temarioProgressBar: document.getElementById("temarioProgressBar"),
    temarioProgressPct: document.getElementById("temarioProgressPct"),
    temarioStatsText: document.getElementById("temarioStatsText"),
    blocksLoadedSummary: document.getElementById("blocksLoadedSummary"),
    countDecisionOptima: document.getElementById("countDecisionOptima"),
    countDecisionGratis: document.getElementById("countDecisionGratis"),
    countDecisionPendiente: document.getElementById("countDecisionPendiente"),
    stageNav: document.getElementById("stageNav"),
    stageContent: document.getElementById("stageContent"),
    toastContainer: document.getElementById("toastContainer")
  };

  // =========================================================================
  // UTILIDADES BASE Y SEGURIDAD DOM/HTML
  // =========================================================================
  function checkStorageAvailability() {
    try {
      var testKey = "__plan600_test__";
      window.localStorage.setItem(testKey, "1");
      window.localStorage.removeItem(testKey);
      return true;
    } catch (e) {
      return false;
    }
  }

  function isPlainObject(val) {
    return val !== null && typeof val === "object" && !Array.isArray(val);
  }

  function clampNumber(num, min, max) {
    if (typeof num !== "number" || !isFinite(num)) {
      return min;
    }
    return Math.max(min, Math.min(max, num));
  }

  function toNonNegativeInt(val, fallback) {
    var parsed = typeof val === "number" ? val : parseInt(String(val), 10);
    if (!isFinite(parsed) || parsed < 0) {
      return fallback;
    }
    return Math.floor(parsed);
  }

  function toSafeString(val, fallback) {
    if (val === null || val === undefined) {
      return fallback || "";
    }
    var str = String(val);
    return str.trim() === "" ? fallback || "" : str;
  }

  function toSafeStringArray(val) {
    if (!Array.isArray(val)) {
      return [];
    }
    var out = [];
    for (var i = 0; i < val.length; i++) {
      if (val[i] !== null && val[i] !== undefined) {
        var s = String(val[i]).trim();
        if (s !== "") {
          out.push(s);
        }
      }
    }
    return out;
  }

  function escapeHTML(str) {
    if (str === null || str === undefined) {
      return "";
    }
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function findByDataAttr(root, attrName, expectedValue) {
    if (!root) {
      return null;
    }
    var nodes = root.querySelectorAll("[" + attrName + "]");
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].getAttribute(attrName) === expectedValue) {
        return nodes[i];
      }
    }
    return null;
  }

  function findAllByDataAttr(root, attrName, expectedValue) {
    var matches = [];
    if (!root) {
      return matches;
    }
    var nodes = root.querySelectorAll("[" + attrName + "]");
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].getAttribute(attrName) === expectedValue) {
        matches.push(nodes[i]);
      }
    }
    return matches;
  }

  function closestFromEvent(e, selector) {
    var target = e && e.target;
    if (!target || typeof target.closest !== "function") {
      return null;
    }
    return target.closest(selector);
  }

  // =========================================================================
  // ESTADO Y PERSISTENCIA EN LOCALSTORAGE (CON DEBOUNCE EN NOTAS)
  // =========================================================================
  function createDefaultState() {
    return {
      version: 1,
      theme: "dark",
      activeStageKey: "etapa1",
      heroMinimized: false,
      daysLogged: 0,
      checkedTemas: {},
      checkedProjects: {},
      checkedMastery: {},
      checkedEntregables: {},
      investmentChoices: {},
      notes: {}
    };
  }

  function sanitizeBoolMap(obj) {
    var out = {};
    if (!isPlainObject(obj)) {
      return out;
    }
    var keys = Object.keys(obj);
    for (var i = 0; i < keys.length; i++) {
      if (obj[keys[i]]) {
        out[keys[i]] = true;
      }
    }
    return out;
  }

  function sanitizeChoiceMap(obj) {
    var out = {};
    if (!isPlainObject(obj)) {
      return out;
    }
    var keys = Object.keys(obj);
    for (var i = 0; i < keys.length; i++) {
      var val = obj[keys[i]];
      if (VALID_ROI_CHOICES.indexOf(val) !== -1) {
        out[keys[i]] = val;
      }
    }
    return out;
  }

  function sanitizeStringMap(obj) {
    var out = {};
    if (!isPlainObject(obj)) {
      return out;
    }
    var keys = Object.keys(obj);
    for (var i = 0; i < keys.length; i++) {
      if (obj[keys[i]] !== null && obj[keys[i]] !== undefined) {
        out[keys[i]] = String(obj[keys[i]]);
      }
    }
    return out;
  }

  function sanitizeState(raw) {
    var base = createDefaultState();
    if (!isPlainObject(raw)) {
      return base;
    }
    base.theme = raw.theme === "light" ? "light" : "dark";
    base.activeStageKey = STAGE_KEYS.indexOf(raw.activeStageKey) !== -1 ? raw.activeStageKey : "etapa1";
    base.heroMinimized = !!raw.heroMinimized;
    base.daysLogged = clampNumber(toNonNegativeInt(raw.daysLogged, 0), 0, TOTAL_PLAN_DAYS);
    base.checkedTemas = sanitizeBoolMap(raw.checkedTemas);
    base.checkedProjects = sanitizeBoolMap(raw.checkedProjects);
    base.checkedMastery = sanitizeBoolMap(raw.checkedMastery);
    base.checkedEntregables = sanitizeBoolMap(raw.checkedEntregables);
    base.investmentChoices = sanitizeChoiceMap(raw.investmentChoices);
    base.notes = sanitizeStringMap(raw.notes);
    return base;
  }

  function loadState() {
    if (!storageAvailable) {
      return memoryFallbackState ? sanitizeState(memoryFallbackState) : createDefaultState();
    }
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return createDefaultState();
      }
      return sanitizeState(JSON.parse(raw));
    } catch (e) {
      return createDefaultState();
    }
  }

  function saveState() {
    state.activeStageKey = uiState.activeStageKey;
    pendingNoteSave = false;
    if (!storageAvailable) {
      memoryFallbackState = state;
      return true;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      showToast("No se pudo guardar en localStorage. Usa Exportar JSON.", "warn");
      return false;
    }
  }

  function scheduleNoteSave() {
    pendingNoteSave = true;
    if (noteSaveTimer) {
      window.clearTimeout(noteSaveTimer);
    }
    noteSaveTimer = window.setTimeout(function () {
      noteSaveTimer = null;
      saveState();
    }, NOTE_SAVE_DEBOUNCE_MS);

    if (noteToastTimer) {
      window.clearTimeout(noteToastTimer);
    }
    noteToastTimer = window.setTimeout(function () {
      noteToastTimer = null;
      showToast("Notas guardadas automáticamente.");
    }, NOTE_TOAST_DEBOUNCE_MS);
  }

  function flushPendingNoteSave() {
    if (noteSaveTimer) {
      window.clearTimeout(noteSaveTimer);
      noteSaveTimer = null;
    }
    if (pendingNoteSave) {
      saveState();
    }
  }

  // =========================================================================
  // VALIDADOR ANTI-DISOCIACIÓN DE DATOS (/data/etapa1.js .. etapa5.js)
  // =========================================================================
  function buildNormalizedPlan() {
    var warnings = [];
    var stages = [];
    var stagesByKey = {};
    var seenBlockIds = {};
    var seenTemaIds = {};
    var source = isPlainObject(window.PLAN_DATA) ? window.PLAN_DATA : null;

    if (!source) {
      warnings.push({
        file: "data/etapa1.js - etapa5.js",
        message: "No se encontró window.PLAN_DATA. Verifica que la carpeta data/ exista junto a index.html."
      });
      return { stages: stages, stagesByKey: stagesByKey, warnings: warnings };
    }

    for (var i = 0; i < STAGE_KEYS.length; i++) {
      var key = STAGE_KEYS[i];
      var fileName = "data/" + key + ".js";
      var rawStage = source[key];

      if (!isPlainObject(rawStage)) {
        warnings.push({
          file: fileName,
          message: "Etapa no cargada o con formato inválido. Se creó una vista de respaldo vacía."
        });
        var fallbackStage = {
          numero: i + 1,
          titulo: "Etapa " + (i + 1) + " (sin cargar)",
          diasTotales: 0,
          rangoDias: "Por definir",
          tiempoReferencia: "Por definir",
          meta: "Archivo de datos no encontrado.",
          hitoEconomico: "Por definir.",
          estrategiaFinanciera: {
            inversionOptima: "No especificada en este archivo.",
            alternativaSinGasto: "No especificada en este archivo.",
            retornoYAutofinanciacion: "No especificada en este archivo."
          },
          bloques: [],
          proyectoIntegrador: {
            titulo: "",
            descripcion: "",
            valorComercial: "",
            entregables: []
          }
        };
        stages.push({ key: key, data: fallbackStage });
        stagesByKey[key] = fallbackStage;
        continue;
      }

      var numero = toNonNegativeInt(rawStage.numero, i + 1);
      var diasTotales = toNonNegativeInt(rawStage.diasTotales, 0);
      if (typeof rawStage.diasTotales !== "number" || !isFinite(rawStage.diasTotales) || rawStage.diasTotales <= 0) {
        warnings.push({
          file: fileName,
          message: "diasTotales falta o no es un número válido mayor a 0."
        });
      }

      if (!isPlainObject(rawStage.estrategiaFinanciera)) {
        warnings.push({
          file: fileName,
          message: "Falta el objeto estrategiaFinanciera (se muestran textos de respaldo)."
        });
      }
      var rawFin = isPlainObject(rawStage.estrategiaFinanciera) ? rawStage.estrategiaFinanciera : {};

      if (!isPlainObject(rawStage.proyectoIntegrador)) {
        warnings.push({
          file: fileName,
          message: "Falta el objeto proyectoIntegrador (se muestran textos de respaldo)."
        });
      }
      var rawInteg = isPlainObject(rawStage.proyectoIntegrador) ? rawStage.proyectoIntegrador : {};

      var rawBloques = rawStage.bloques;
      if (!Array.isArray(rawBloques)) {
        warnings.push({
          file: fileName,
          message: "Falta el arreglo bloques (se esperaba una lista [])."
        });
        rawBloques = [];
      }

      var normalizedBloques = [];
      var sumDiasBloques = 0;

      for (var b = 0; b < rawBloques.length; b++) {
        var rb = rawBloques[b];
        if (!isPlainObject(rb)) {
          warnings.push({
            file: fileName,
            message: "El bloque en posición " + (b + 1) + " no es un objeto válido y fue omitido."
          });
          continue;
        }

        var bId = toSafeString(rb.id, key + "-b" + (b + 1));
        if (!rb.id) {
          warnings.push({
            file: fileName,
            message: "Bloque #" + (b + 1) + " sin id. Se asignó respaldo '" + bId + "'."
          });
        } else if (seenBlockIds[bId]) {
          var uniqueId = bId + "-dup-" + (b + 1);
          warnings.push({
            file: fileName,
            message: "ID de bloque duplicado ('" + bId + "'). Renombrado temporalmente a '" + uniqueId + "'."
          });
          bId = uniqueId;
        }
        seenBlockIds[bId] = true;

        var bDuracion = toNonNegativeInt(rb.diasDuracion, 0);
        if (typeof rb.diasDuracion !== "number" || !isFinite(rb.diasDuracion) || rb.diasDuracion <= 0) {
          warnings.push({
            file: fileName,
            message: "Bloque '" + bId + "' sin diasDuracion numérico válido (se usa 0)."
          });
        }
        sumDiasBloques += bDuracion;

        if (!isPlainObject(rb.herramientaGanadora)) {
          warnings.push({
            file: fileName,
            message: "Bloque '" + bId + "' sin objeto herramientaGanadora."
          });
        }
        var rawTool = isPlainObject(rb.herramientaGanadora) ? rb.herramientaGanadora : {};

        if (!isPlainObject(rb.decisionInversion)) {
          warnings.push({
            file: fileName,
            message: "Bloque '" + bId + "' sin objeto decisionInversion."
          });
        }
        var rawInv = isPlainObject(rb.decisionInversion) ? rb.decisionInversion : {};

        if (!isPlainObject(rb.proyectoPractico)) {
          warnings.push({
            file: fileName,
            message: "Bloque '" + bId + "' sin objeto proyectoPractico."
          });
        }
        var rawProj = isPlainObject(rb.proyectoPractico) ? rb.proyectoPractico : {};

        var rawTemas = Array.isArray(rb.temasClave) ? rb.temasClave : [];
        if (!Array.isArray(rb.temasClave)) {
          warnings.push({
            file: fileName,
            message: "Bloque '" + bId + "' sin arreglo temasClave."
          });
        }

        var normalizedTemas = [];
        for (var t = 0; t < rawTemas.length; t++) {
          var rt = rawTemas[t];
          var temaId = "";
          var temaTexto = "";
          if (isPlainObject(rt)) {
            temaId = toSafeString(rt.id, bId + "-t" + (t + 1));
            temaTexto = toSafeString(rt.texto, "Subtema sin descripción");
            if (!rt.id) {
              warnings.push({
                file: fileName,
                message: "Bloque '" + bId + "', tema #" + (t + 1) + " sin id (asignado '" + temaId + "')."
              });
            }
          } else if (typeof rt === "string" && rt.trim() !== "") {
            temaId = bId + "-t" + (t + 1);
            temaTexto = rt.trim();
            warnings.push({
              file: fileName,
              message: "Bloque '" + bId + "', tema #" + (t + 1) + " era texto plano; adaptado automáticamente."
            });
          } else {
            continue;
          }

          if (seenTemaIds[temaId]) {
            var uniqueTemaId = temaId + "-dup-" + (t + 1);
            warnings.push({
              file: fileName,
              message: "ID de tema duplicado ('" + temaId + "'). Renombrado temporalmente a '" + uniqueTemaId + "'."
            });
            temaId = uniqueTemaId;
          }
          seenTemaIds[temaId] = true;
          normalizedTemas.push({ id: temaId, texto: temaTexto });
        }

        normalizedBloques.push({
          id: bId,
          rangoDias: toSafeString(rb.rangoDias, "Días por definir"),
          diasDuracion: bDuracion,
          titulo: toSafeString(rb.titulo, "Bloque sin título (" + bId + ")"),
          objetivoComercial: toSafeString(rb.objetivoComercial, "Objetivo comercial pendiente de definir."),
          herramientaGanadora: {
            nombre: toSafeString(rawTool.nombre, "Por definir"),
            costoAproximado: toSafeString(rawTool.costoAproximado, "Por definir"),
            porQueGana: toSafeString(rawTool.porQueGana, "Pendiente de especificar.")
          },
          decisionInversion: {
            veredictoROI: toSafeString(rawInv.veredictoROI, "ROI por definir"),
            opcionOptima: toSafeString(rawInv.opcionOptima, "Opción óptima pendiente de definir."),
            planBGratuito: toSafeString(rawInv.planBGratuito, "Alternativa gratuita pendiente de definir.")
          },
          tuRolDirector: toSafeStringArray(rb.tuRolDirector),
          delegadoAIA: toSafeStringArray(rb.delegadoAIA),
          temasClave: normalizedTemas,
          proyectoPractico: {
            titulo: toSafeString(rawProj.titulo, "Proyecto práctico por definir"),
            descripcion: toSafeString(rawProj.descripcion, "Descripción pendiente de definir."),
            entregable: toSafeString(rawProj.entregable, "Entregable por definir.")
          },
          criterioDominio: toSafeString(rb.criterioDominio, "Criterio de dominio pendiente de definir."),
          promptEjecucion: toSafeString(rb.promptEjecucion, "")
        });
      }

      if (normalizedBloques.length > 0 && diasTotales > 0 && sumDiasBloques !== diasTotales) {
        warnings.push({
          file: fileName,
          message:
            "Suma de diasDuracion en bloques (" +
            sumDiasBloques +
            " días) no coincide con diasTotales (" +
            diasTotales +
            " días). El cálculo global seguirá acotado sin superar " +
            diasTotales +
            " días."
        });
      }

      var safeStage = {
        numero: numero,
        titulo: toSafeString(rawStage.titulo, "Etapa " + numero),
        diasTotales: diasTotales,
        rangoDias: toSafeString(rawStage.rangoDias, diasTotales + " días"),
        tiempoReferencia: toSafeString(rawStage.tiempoReferencia, "Por definir"),
        meta: toSafeString(rawStage.meta, "Meta de etapa pendiente de definir."),
        hitoEconomico: toSafeString(rawStage.hitoEconomico, "Hito económico pendiente de definir."),
        estrategiaFinanciera: {
          inversionOptima: toSafeString(rawFin.inversionOptima, "Inversión óptima pendiente de definir."),
          alternativaSinGasto: toSafeString(rawFin.alternativaSinGasto, "Alternativa sin gasto pendiente de definir."),
          retornoYAutofinanciacion: toSafeString(
            rawFin.retornoYAutofinanciacion,
            "Retorno y autofinanciación pendiente de definir."
          )
        },
        bloques: normalizedBloques,
        proyectoIntegrador: {
          titulo: toSafeString(rawInteg.titulo, ""),
          descripcion: toSafeString(rawInteg.descripcion, ""),
          valorComercial: toSafeString(rawInteg.valorComercial, ""),
          entregables: toSafeStringArray(rawInteg.entregables)
        }
      };

      stages.push({ key: key, data: safeStage });
      stagesByKey[key] = safeStage;
    }

    return { stages: stages, stagesByKey: stagesByKey, warnings: warnings };
  }

  function getPlan() {
    if (!cachedPlan) {
      cachedPlan = buildNormalizedPlan();
    }
    return cachedPlan;
  }

  function getPlanData() {
    return getPlan().stages;
  }

  function getStageByKey(key) {
    return getPlan().stagesByKey[key] || null;
  }

  // =========================================================================
  // CÁLCULOS EXACTOS SOBRE 600 DÍAS (NUNCA > 100%, NUNCA NaN)
  // =========================================================================
  function getRoiMeta(veredicto) {
    var text = String(veredicto || "").toLowerCase();
    if (text.indexOf("alto") !== -1) {
      return { category: "alto", badgeClass: "roi-high" };
    }
    if (text.indexOf("medio") !== -1) {
      return { category: "medio", badgeClass: "roi-mid" };
    }
    if (text.indexOf("innecesario") !== -1 || text.indexOf("gratis") !== -1) {
      return { category: "gratis", badgeClass: "roi-free" };
    }
    return { category: "otro", badgeClass: "roi-neutral" };
  }

  function getBlockStats(block) {
    var temas = Array.isArray(block.temasClave) ? block.temasClave : [];
    var total = temas.length + 2; // temasClave + proyectoPractico + criterioDominio
    var done = 0;

    for (var i = 0; i < temas.length; i++) {
      if (state.checkedTemas[temas[i].id]) {
        done++;
      }
    }
    if (state.checkedProjects[block.id]) {
      done++;
    }
    if (state.checkedMastery[block.id]) {
      done++;
    }

    var safeDone = clampNumber(done, 0, total);
    var ratio = total > 0 ? safeDone / total : 0;
    var pct = clampNumber(Math.round(ratio * 100), 0, 100);
    var earnedDays = Math.min(block.diasDuracion, block.diasDuracion * ratio);

    return {
      done: safeDone,
      total: total,
      ratio: ratio,
      pct: pct,
      earnedDays: earnedDays,
      isComplete: total > 0 && safeDone === total
    };
  }

  function getNextUncheckedTask(block) {
    var temas = Array.isArray(block.temasClave) ? block.temasClave : [];
    for (var i = 0; i < temas.length; i++) {
      if (!state.checkedTemas[temas[i].id]) {
        return {
          kind: "Próxima tarea",
          text: temas[i].texto
        };
      }
    }
    if (!state.checkedProjects[block.id]) {
      return {
        kind: "Proyecto práctico",
        text: block.proyectoPractico.titulo
      };
    }
    if (!state.checkedMastery[block.id]) {
      return {
        kind: "Criterio de dominio",
        text: block.criterioDominio
      };
    }
    return null;
  }

  function getStageStats(stageKey, stage) {
    var bloques = stage.bloques;
    var total = 0;
    var done = 0;
    var blocksComplete = 0;
    var rawEarnedDays = 0;

    for (var i = 0; i < bloques.length; i++) {
      var bStats = getBlockStats(bloques[i]);
      total += bStats.total;
      done += bStats.done;
      rawEarnedDays += bStats.earnedDays;
      if (bStats.isComplete) {
        blocksComplete++;
      }
    }

    var entregables = stage.proyectoIntegrador.entregables;
    var validEntregables = entregables.length;
    var doneEntregables = 0;

    for (var j = 0; j < validEntregables; j++) {
      total++;
      var eKey = stageKey + "-entregable-" + j;
      if (state.checkedEntregables[eKey]) {
        done++;
        doneEntregables++;
      }
    }

    var safeDone = clampNumber(done, 0, total);
    var pct = total > 0 ? clampNumber(Math.round((safeDone / total) * 100), 0, 100) : 0;
    var maxStageDays = stage.diasTotales > 0 ? stage.diasTotales : TOTAL_PLAN_DAYS;
    var cappedEarnedDays = clampNumber(rawEarnedDays, 0, maxStageDays);

    return {
      total: total,
      done: safeDone,
      pct: pct,
      blocksCount: bloques.length,
      blocksComplete: blocksComplete,
      validEntregables: validEntregables,
      doneEntregables: doneEntregables,
      earnedDays: cappedEarnedDays
    };
  }

  function findFocusTarget() {
    var stages = getPlanData();
    var firstWaitingStage = null;
    var loadedBlocksTotal = 0;

    for (var i = 0; i < stages.length; i++) {
      var sKey = stages[i].key;
      var stage = stages[i].data;
      var bloques = stage.bloques;

      if (bloques.length === 0) {
        if (!firstWaitingStage) {
          firstWaitingStage = { stageKey: sKey, stage: stage };
        }
        continue;
      }

      loadedBlocksTotal += bloques.length;
      for (var j = 0; j < bloques.length; j++) {
        var block = bloques[j];
        var bStats = getBlockStats(block);
        if (!bStats.isComplete) {
          return {
            mode: "block",
            stageKey: sKey,
            stage: stage,
            block: block,
            stats: bStats,
            nextTask: getNextUncheckedTask(block)
          };
        }
      }
    }

    if (loadedBlocksTotal === 0) {
      return { mode: "empty", nextWaiting: firstWaitingStage };
    }

    return {
      mode: "all-loaded-complete",
      nextWaiting: firstWaitingStage
    };
  }

  function getRoadmapStageStatus(stageKey, stage, stats, focusTarget) {
    if (stats.blocksCount === 0) {
      return {
        statusClass: "status-waiting",
        badgeClass: "badge-waiting",
        label: "En espera",
        subLabel: "Sin cargar"
      };
    }
    if (stats.total > 0 && stats.done === stats.total) {
      return {
        statusClass: "status-completed",
        badgeClass: "badge-completed",
        label: "Completada",
        subLabel: "100%"
      };
    }
    if ((focusTarget && focusTarget.mode === "block" && focusTarget.stageKey === stageKey) || stats.done > 0) {
      return {
        statusClass: "status-in-progress",
        badgeClass: "badge-in-progress",
        label: "En curso",
        subLabel: stats.pct + "%"
      };
    }
    return {
      statusClass: "status-available",
      badgeClass: "badge-available",
      label: "Disponible",
      subLabel: stats.pct + "%"
    };
  }

  // =========================================================================
  // TEMA, TOASTS Y COPIADO BLINDADO (FILE:// + MÓVIL + DESKTOP)
  // =========================================================================
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    if (dom.themeToggleIcon && dom.themeToggleText) {
      if (state.theme === "dark") {
        dom.themeToggleIcon.innerHTML = ICONS.sun;
        dom.themeToggleText.textContent = "Claro";
      } else {
        dom.themeToggleIcon.innerHTML = ICONS.moon;
        dom.themeToggleText.textContent = "Oscuro";
      }
    }
  }

  function showToast(message, type) {
    if (!dom.toastContainer) {
      return;
    }
    while (dom.toastContainer.children.length >= 3) {
      dom.toastContainer.removeChild(dom.toastContainer.firstChild);
    }
    var toast = document.createElement("div");
    toast.className = "toast";
    var iconMarkup =
      type === "warn"
        ? '<span class="toast-icon-warn">' + ICONS.alertCircle + "</span>"
        : '<span class="toast-icon-ok">' + ICONS.checkCircle + "</span>";
    toast.innerHTML = iconMarkup + "<span>" + escapeHTML(message) + "</span>";
    dom.toastContainer.appendChild(toast);
    window.setTimeout(function () {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 2800);
  }

  function setCopyButtonFeedback(btnEl) {
    if (!btnEl) {
      return;
    }
    if (btnEl._copyResetTimer) {
      window.clearTimeout(btnEl._copyResetTimer);
    }
    if (!btnEl.getAttribute("data-orig-html")) {
      btnEl.setAttribute("data-orig-html", btnEl.innerHTML);
    }
    btnEl.classList.add("is-copied");
    btnEl.innerHTML = ICONS.check + "<span>Copiado</span>";

    btnEl._copyResetTimer = window.setTimeout(function () {
      btnEl.classList.remove("is-copied");
      var orig = btnEl.getAttribute("data-orig-html");
      if (orig) {
        btnEl.innerHTML = orig;
      }
    }, 1800);
  }

  function fallbackCopy(text, sourceBtn) {
    var textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "-9999px";
    textarea.style.opacity = "0";
    textarea.style.fontSize = "12pt";
    document.body.appendChild(textarea);

    var ok = false;
    try {
      textarea.focus();
      textarea.select();
      if (typeof textarea.setSelectionRange === "function") {
        textarea.setSelectionRange(0, text.length);
      }
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }

    document.body.removeChild(textarea);

    if (ok) {
      setCopyButtonFeedback(sourceBtn);
      showToast("Prompt copiado al portapapeles.");
    } else {
      showToast("No se pudo copiar automáticamente. Selecciona el texto del prompt.", "warn");
    }
  }

  function copyTextToClipboard(text, sourceBtn) {
    if (!text) {
      showToast("Este bloque todavía no tiene un prompt configurado.", "warn");
      return;
    }
    var canUseModernClipboard =
      window.isSecureContext && navigator.clipboard && typeof navigator.clipboard.writeText === "function";

    if (canUseModernClipboard) {
      try {
        navigator.clipboard.writeText(text).then(
          function () {
            setCopyButtonFeedback(sourceBtn);
            showToast("Prompt copiado al portapapeles.");
          },
          function () {
            fallbackCopy(text, sourceBtn);
          }
        );
      } catch (e) {
        fallbackCopy(text, sourceBtn);
      }
    } else {
      fallbackCopy(text, sourceBtn);
    }
  }

  // =========================================================================
  // RENDER 0: AVISO DISCRETO DEL VALIDADOR DE DATOS
  // =========================================================================
  function renderValidatorBanner() {
    if (!dom.validatorBannerSection) {
      return;
    }
    var warnings = getPlan().warnings;
    if (warnings.length === 0 || uiState.validatorDismissed) {
      dom.validatorBannerSection.hidden = true;
      dom.validatorBannerSection.innerHTML = "";
      return;
    }

    var count = warnings.length;
    var itemsHtml = "";
    for (var i = 0; i < count; i++) {
      itemsHtml +=
        "<li><code>" +
        escapeHTML(warnings[i].file) +
        "</code> — " +
        escapeHTML(warnings[i].message) +
        "</li>";
    }

    dom.validatorBannerSection.hidden = false;
    dom.validatorBannerSection.innerHTML =
      '<div class="validator-banner">' +
      '<div class="validator-bar">' +
      '<div class="validator-summary">' +
      '<span class="validator-icon">' +
      ICONS.alertTriangle +
      "</span>" +
      "<span><strong>Validador de datos:</strong> " +
      count +
      (count === 1 ? " observación detectada" : " observaciones detectadas") +
      " (la app sigue funcionando con normalidad).</span>" +
      "</div>" +
      '<div class="validator-actions">' +
      '<button type="button" class="btn btn-ghost btn-sm" data-validator-action="toggle">' +
      (uiState.validatorExpanded ? ICONS.chevronUp : ICONS.chevronDown) +
      "<span>" +
      (uiState.validatorExpanded ? "Ocultar detalle" : "Revisar") +
      "</span></button>" +
      '<button type="button" class="btn btn-ghost btn-sm" data-validator-action="dismiss" title="Ocultar aviso en esta sesión" aria-label="Ocultar aviso">' +
      ICONS.close +
      "</button>" +
      "</div>" +
      "</div>" +
      '<ul class="validator-list"' +
      (uiState.validatorExpanded ? "" : " hidden") +
      ">" +
      itemsHtml +
      "</ul>" +
      "</div>";
  }

  // =========================================================================
  // RENDER 1: TARJETA HERO "TU FOCO HOY"
  // =========================================================================
  function renderFocusHero() {
    if (!dom.focusHeroSection) {
      return;
    }
    var focus = findFocusTarget();

    if (focus.mode === "empty") {
      dom.focusHeroSection.innerHTML =
        '<div class="focus-hero">' +
        '<div class="focus-hero-top">' +
        '<div class="focus-kicker-group">' +
        '<span class="focus-pill">' +
        ICONS.target +
        "<span>Tu foco hoy</span></span>" +
        '<span class="focus-stage-tag">Sin bloques cargados todavía</span>' +
        "</div>" +
        "</div>" +
        '<p class="kpi-footnote" style="margin-top:10px;">Agrega bloques en <code>data/etapa1.js</code> para activar el detector automático de tu próxima tarea.</p>' +
        "</div>";
      return;
    }

    if (focus.mode === "all-loaded-complete") {
      var nextMsg = focus.nextWaiting
        ? "Siguiente paso: cargar los bloques de la Etapa " +
          focus.nextWaiting.stage.numero +
          " (" +
          focus.nextWaiting.stage.titulo +
          ")."
        : "Has completado el 100% de los bloques cargados en todo tu plan de 600 días.";

      if (state.heroMinimized) {
        dom.focusHeroSection.innerHTML =
          '<div class="focus-hero is-minimized">' +
          '<div class="focus-mini-bar">' +
          '<div class="focus-mini-info">' +
          '<span class="focus-pill focus-pill-done">' +
          ICONS.check +
          "<span>Al día</span></span>" +
          '<span class="focus-mini-text">Todos los bloques cargados están dominados</span>' +
          "</div>" +
          '<div class="focus-mini-actions">' +
          '<button type="button" class="btn btn-ghost btn-sm" data-hero-action="toggle-min">' +
          ICONS.chevronDown +
          "<span>Expandir</span></button>" +
          "</div>" +
          "</div>" +
          "</div>";
        return;
      }

      dom.focusHeroSection.innerHTML =
        '<div class="focus-hero">' +
        '<div class="focus-hero-top">' +
        '<div class="focus-kicker-group">' +
        '<span class="focus-pill focus-pill-done">' +
        ICONS.check +
        "<span>Temario al día</span></span>" +
        '<span class="focus-stage-tag">Sin tareas pendientes en el temario cargado</span>' +
        "</div>" +
        '<button type="button" class="btn btn-ghost btn-sm" data-hero-action="toggle-min">' +
        ICONS.chevronUp +
        "<span>Minimizar</span></button>" +
        "</div>" +
        '<div class="focus-hero-body">' +
        '<div class="focus-main-col">' +
        '<h2 class="focus-block-title">Completaste todos los bloques cargados</h2>' +
        '<p class="kpi-footnote" style="font-size:0.86rem;">' +
        escapeHTML(nextMsg) +
        "</p>" +
        "</div>" +
        (focus.nextWaiting
          ? '<div class="focus-actions">' +
            '<button type="button" class="btn btn-primary" data-hero-action="goto-stage" data-stage-key="' +
            escapeHTML(focus.nextWaiting.stageKey) +
            '"><span>Ver Etapa ' +
            escapeHTML(focus.nextWaiting.stage.numero) +
            "</span>" +
            ICONS.arrowRight +
            "</button>" +
            "</div>"
          : "") +
        "</div>" +
        "</div>";
      return;
    }

    var stage = focus.stage;
    var block = focus.block;
    var bStats = focus.stats;
    var nextTask = focus.nextTask || { kind: "Siguiente paso", text: "Revisar bloque" };

    if (state.heroMinimized) {
      dom.focusHeroSection.innerHTML =
        '<div class="focus-hero is-minimized">' +
        '<div class="focus-mini-bar">' +
        '<div class="focus-mini-info">' +
        '<span class="focus-pill">' +
        ICONS.target +
        "<span>Tu foco hoy</span></span>" +
        '<span class="focus-stage-tag">Etapa ' +
        escapeHTML(stage.numero) +
        ' · <span class="mono">' +
        escapeHTML(block.rangoDias) +
        "</span></span>" +
        '<span class="focus-mini-text">' +
        escapeHTML(block.titulo) +
        ' <span class="mono" style="color:var(--text-muted);">(' +
        bStats.pct +
        "%)</span></span>" +
        "</div>" +
        '<div class="focus-mini-actions">' +
        '<button type="button" class="btn btn-primary btn-sm" data-hero-action="continue" data-stage-key="' +
        escapeHTML(focus.stageKey) +
        '" data-block-id="' +
        escapeHTML(block.id) +
        '" title="Ir a mi bloque actual"><span>Continuar</span>' +
        ICONS.arrowRight +
        "</button>" +
        '<button type="button" class="btn btn-ghost btn-sm" data-hero-action="toggle-min">' +
        ICONS.chevronDown +
        "<span>Expandir</span></button>" +
        "</div>" +
        "</div>" +
        "</div>";
      return;
    }

    dom.focusHeroSection.innerHTML =
      '<div class="focus-hero">' +
      '<div class="focus-hero-top">' +
      '<div class="focus-kicker-group">' +
      '<span class="focus-pill">' +
      ICONS.target +
      "<span>Tu foco hoy</span></span>" +
      '<span class="focus-stage-tag">Etapa ' +
      escapeHTML(stage.numero) +
      ": " +
      escapeHTML(stage.titulo) +
      ' · <span class="mono">' +
      escapeHTML(block.rangoDias) +
      "</span></span>" +
      "</div>" +
      '<button type="button" class="btn btn-ghost btn-sm" data-hero-action="toggle-min">' +
      ICONS.chevronUp +
      "<span>Minimizar</span></button>" +
      "</div>" +
      '<div class="focus-hero-body">' +
      '<div class="focus-main-col">' +
      '<h2 class="focus-block-title">' +
      escapeHTML(block.titulo) +
      "</h2>" +
      '<div class="focus-next-task">' +
      '<span class="focus-next-label">' +
      escapeHTML(nextTask.kind) +
      "</span>" +
      "<span>" +
      escapeHTML(nextTask.text) +
      "</span>" +
      "</div>" +
      '<div class="focus-progress-row">' +
      '<div class="progress-track" aria-hidden="true">' +
      '<div class="progress-fill progress-fill-emerald" style="width:' +
      bStats.pct +
      '%;"></div>' +
      "</div>" +
      '<span class="focus-progress-text mono">' +
      bStats.done +
      "/" +
      bStats.total +
      " · " +
      bStats.pct +
      "%</span>" +
      "</div>" +
      "</div>" +
      '<div class="focus-actions">' +
      '<button type="button" class="btn btn-primary" data-hero-action="continue" data-stage-key="' +
      escapeHTML(focus.stageKey) +
      '" data-block-id="' +
      escapeHTML(block.id) +
      '" title="Ir a mi bloque actual"><span>Continuar ahora</span>' +
      ICONS.arrowRight +
      "</button>" +
      '<button type="button" class="btn btn-secondary" data-hero-action="copy-prompt" data-block-id="' +
      escapeHTML(block.id) +
      '">' +
      ICONS.copy +
      "<span>Copiar prompt del bloque</span></button>" +
      "</div>" +
      "</div>" +
      "</div>";
  }

  // =========================================================================
  // RENDER KPIs GLOBALES
  // =========================================================================
  function renderGlobalKPIs() {
    var days = clampNumber(toNonNegativeInt(state.daysLogged, 0), 0, TOTAL_PLAN_DAYS);
    state.daysLogged = days;
    var daysPct = clampNumber(Math.round((days / TOTAL_PLAN_DAYS) * 100), 0, 100);
    var monthsDone = (days / DAYS_PER_MONTH_REF).toFixed(1);
    var monthsTotal = (TOTAL_PLAN_DAYS / DAYS_PER_MONTH_REF).toFixed(0);

    dom.daysLoggedInput.value = days;
    dom.daysProgressBar.style.width = daysPct + "%";
    dom.daysProgressPct.textContent = daysPct + "%";
    dom.monthsEstimate.textContent = monthsDone + " / " + monthsTotal + " meses · base 20 d/mes";

    var stages = getPlanData();
    var globalTotal = 0;
    var globalDone = 0;
    var totalBlocks = 0;
    var earnedDaysTotal = 0;
    var countOptima = 0;
    var countGratis = 0;
    var countPendiente = 0;

    for (var i = 0; i < stages.length; i++) {
      var sItem = stages[i];
      var sStats = getStageStats(sItem.key, sItem.data);
      globalTotal += sStats.total;
      globalDone += sStats.done;
      totalBlocks += sStats.blocksCount;
      earnedDaysTotal += sStats.earnedDays;

      var bloques = sItem.data.bloques;
      for (var b = 0; b < bloques.length; b++) {
        var choice = state.investmentChoices[bloques[b].id] || "pendiente";
        if (choice === "optima") {
          countOptima++;
        } else if (choice === "gratis") {
          countGratis++;
        } else {
          countPendiente++;
        }
      }
    }

    var cappedEarnedDays = clampNumber(earnedDaysTotal, 0, TOTAL_PLAN_DAYS);
    var plan600TemarioPct = clampNumber(Math.round((cappedEarnedDays / TOTAL_PLAN_DAYS) * 100), 0, 100);
    var temarioPct = globalTotal > 0 ? clampNumber(Math.round((globalDone / globalTotal) * 100), 0, 100) : 0;

    dom.temarioProgressBar.style.width = temarioPct + "%";
    dom.temarioProgressPct.textContent = temarioPct + "%";
    dom.temarioStatsText.textContent = globalDone + " / " + globalTotal + " hitos";
    dom.blocksLoadedSummary.textContent =
      cappedEarnedDays.toFixed(1) +
      " / 600 días equivalentes (" +
      plan600TemarioPct +
      "%) · " +
      totalBlocks +
      " bloques";

    dom.countDecisionOptima.textContent = countOptima;
    dom.countDecisionGratis.textContent = countGratis;
    dom.countDecisionPendiente.textContent = countPendiente;
  }

  // =========================================================================
  // RENDER 2: MAPA VISUAL DE RUTA (ROADMAP STEPPER)
  // =========================================================================
  function renderStageNav() {
    var stages = getPlanData();
    var focusTarget = findFocusTarget();
    var html = "";

    for (var i = 0; i < stages.length; i++) {
      var key = stages[i].key;
      var stage = stages[i].data;
      var stats = getStageStats(key, stage);
      var statusMeta = getRoadmapStageStatus(key, stage, stats, focusTarget);
      var isSelected = key === uiState.activeStageKey;

      var circleContent = String(stage.numero);
      if (statusMeta.statusClass === "status-completed") {
        circleContent = ICONS.check;
      } else if (statusMeta.statusClass === "status-waiting") {
        circleContent = ICONS.lock;
      }

      html += '<div class="roadmap-step-wrap">';
      html +=
        '<button type="button" class="roadmap-node ' +
        statusMeta.statusClass +
        (isSelected ? " is-selected" : "") +
        '" data-stage-key="' +
        escapeHTML(key) +
        '" aria-current="' +
        (isSelected ? "step" : "false") +
        '">' +
        '<div class="roadmap-node-top">' +
        '<span class="roadmap-circle">' +
        circleContent +
        "</span>" +
        '<span class="roadmap-status-badge ' +
        statusMeta.badgeClass +
        '">' +
        escapeHTML(statusMeta.label) +
        "</span>" +
        "</div>" +
        '<div class="roadmap-node-title">' +
        escapeHTML(stage.titulo) +
        "</div>" +
        '<div class="roadmap-node-meta">' +
        '<span class="mono">' +
        escapeHTML(stage.rangoDias || stage.diasTotales + " d") +
        "</span>" +
        '<span class="roadmap-node-pct mono">' +
        escapeHTML(statusMeta.subLabel) +
        "</span>" +
        "</div>" +
        '<div class="roadmap-node-bar"><div class="roadmap-node-bar-fill" style="width:' +
        stats.pct +
        '%;"></div></div>' +
        "</button>";

      if (i < stages.length - 1) {
        var passed = statusMeta.statusClass === "status-completed";
        html += '<div class="roadmap-connector' + (passed ? " is-passed" : "") + '" aria-hidden="true"></div>';
      }

      html += "</div>";
    }

    dom.stageNav.innerHTML = html;
  }

  // =========================================================================
  // ÍNDICE DE BÚSQUEDA CACHEADO (RÁPIDO CON 25+ BLOQUES EN MÓVIL)
  // =========================================================================
  function getStaticSearchIndex(block) {
    if (blockSearchCache[block.id]) {
      return blockSearchCache[block.id];
    }

    var temasText = block.temasClave
      .map(function (t) {
        return t.texto;
      })
      .join(" ");

    var entry = {
      header: (block.titulo + " " + block.rangoDias).toLowerCase(),
      tab1Static: [
        temasText,
        block.proyectoPractico.titulo,
        block.proyectoPractico.descripcion,
        block.proyectoPractico.entregable,
        block.criterioDominio
      ]
        .join(" ")
        .toLowerCase(),
      tab2: [block.tuRolDirector.join(" "), block.delegadoAIA.join(" "), block.promptEjecucion]
        .join(" ")
        .toLowerCase(),
      tab3: [
        block.objetivoComercial,
        block.herramientaGanadora.nombre,
        block.herramientaGanadora.costoAproximado,
        block.herramientaGanadora.porQueGana,
        block.decisionInversion.veredictoROI,
        block.decisionInversion.opcionOptima,
        block.decisionInversion.planBGratuito
      ]
        .join(" ")
        .toLowerCase()
    };

    blockSearchCache[block.id] = entry;
    return entry;
  }

  function evaluateBlockSearchMatch(block, query) {
    if (!query) {
      return { matched: true, tabs: [] };
    }
    var idx = getStaticSearchIndex(block);
    var noteLower = String(state.notes[block.id] || "").toLowerCase();

    var matchedTabs = [];
    if (idx.tab1Static.indexOf(query) !== -1 || noteLower.indexOf(query) !== -1) {
      matchedTabs.push("ejecucion");
    }
    if (idx.tab2.indexOf(query) !== -1) {
      matchedTabs.push("direccion");
    }
    if (idx.tab3.indexOf(query) !== -1) {
      matchedTabs.push("negocio");
    }

    return {
      matched: idx.header.indexOf(query) !== -1 || matchedTabs.length > 0,
      tabs: matchedTabs
    };
  }

  function filterBlocksWithMeta(bloques) {
    var query = uiState.searchQuery.trim().toLowerCase();
    var result = [];

    for (var i = 0; i < bloques.length; i++) {
      var b = bloques[i];
      var roiMeta = getRoiMeta(b.decisionInversion.veredictoROI);
      var stats = getBlockStats(b);

      if (uiState.roiFilter !== "all" && roiMeta.category !== uiState.roiFilter) {
        continue;
      }

      if (uiState.statusFilter === "done" && !stats.isComplete) {
        continue;
      }
      if (uiState.statusFilter === "pending" && stats.isComplete) {
        continue;
      }

      var searchInfo = evaluateBlockSearchMatch(b, query);
      if (!searchInfo.matched) {
        continue;
      }

      result.push({
        block: b,
        matchedTabs: searchInfo.tabs
      });
    }

    return result;
  }

  function getTabLabelName(tabKey) {
    if (tabKey === "ejecucion") {
      return "Ejecución";
    }
    if (tabKey === "direccion") {
      return "Dirección e IA";
    }
    if (tabKey === "negocio") {
      return "Negocio y ROI";
    }
    return "";
  }

  function getBlockStateMarkup(stats) {
    if (stats.isComplete) {
      return {
        cssClass: "done",
        innerHTML: ICONS.check + "<span>Dominado</span>"
      };
    }
    if (stats.done > 0) {
      return {
        cssClass: "active",
        innerHTML: "<span>En curso</span>"
      };
    }
    return {
      cssClass: "",
      innerHTML: "<span>Pendiente</span>"
    };
  }

  // =========================================================================
  // RENDER 3: BLOQUE CON 3 PESTAÑAS INTERNAS
  // =========================================================================
  function renderBlockCard(block, matchedTabs) {
    var stats = getBlockStats(block);
    var isOpen = !!uiState.openBlocks[block.id];
    var activeTab = VALID_TABS.indexOf(uiState.activeTabs[block.id]) !== -1 ? uiState.activeTabs[block.id] : "ejecucion";
    var roiMeta = getRoiMeta(block.decisionInversion.veredictoROI);
    var currentChoice = state.investmentChoices[block.id] || "pendiente";
    var stateBadge = getBlockStateMarkup(stats);

    var matchBadgeHtml = "";
    if (uiState.searchQuery.trim() !== "" && matchedTabs && matchedTabs.length > 0) {
      var tabNames = matchedTabs.map(getTabLabelName).join(" · ");
      matchBadgeHtml = '<span class="search-match-pill">En: ' + escapeHTML(tabNames) + "</span>";
    }

    var temasHtml = "";
    if (block.temasClave.length === 0) {
      temasHtml = '<p class="kpi-footnote">No hay subtemas definidos para este bloque todavía.</p>';
    } else {
      for (var t = 0; t < block.temasClave.length; t++) {
        var tema = block.temasClave[t];
        var isTemaChecked = !!state.checkedTemas[tema.id];
        temasHtml +=
          '<label class="check-item' +
          (isTemaChecked ? " checked" : "") +
          '">' +
          '<input type="checkbox" data-check-type="tema" data-item-id="' +
          escapeHTML(tema.id) +
          '" data-block-id="' +
          escapeHTML(block.id) +
          '"' +
          (isTemaChecked ? " checked" : "") +
          ">" +
          '<span class="check-text">' +
          escapeHTML(tema.texto) +
          "</span>" +
          "</label>";
      }
    }

    var projectChecked = !!state.checkedProjects[block.id];
    var masteryChecked = !!state.checkedMastery[block.id];
    var savedNote = state.notes[block.id] || "";
    var hasNoteContent = savedNote.trim().length > 0;
    var isNotesOpen = uiState.openNotes[block.id] === true;
    var proj = block.proyectoPractico;

    var directorHtml =
      block.tuRolDirector.length > 0
        ? block.tuRolDirector
            .map(function (item) {
              return "<li>" + escapeHTML(item) + "</li>";
            })
            .join("")
        : "<li>Pendiente de definir en el archivo de etapa.</li>";

    var iaHtml =
      block.delegadoAIA.length > 0
        ? block.delegadoAIA
            .map(function (item) {
              return "<li>" + escapeHTML(item) + "</li>";
            })
            .join("")
        : "<li>Pendiente de definir en el archivo de etapa.</li>";

    var tool = block.herramientaGanadora;
    var inv = block.decisionInversion;

    var dotTab1 = matchedTabs && matchedTabs.indexOf("ejecucion") !== -1 ? '<span class="tab-dot-match" title="Coincidencia"></span>' : "";
    var dotTab2 = matchedTabs && matchedTabs.indexOf("direccion") !== -1 ? '<span class="tab-dot-match" title="Coincidencia"></span>' : "";
    var dotTab3 = matchedTabs && matchedTabs.indexOf("negocio") !== -1 ? '<span class="tab-dot-match" title="Coincidencia"></span>' : "";

    return (
      '<article class="block-card' +
      (isOpen ? " is-open" : "") +
      (stats.isComplete ? " is-complete" : "") +
      '" data-block-card="' +
      escapeHTML(block.id) +
      '">' +
      '<button type="button" class="block-header" data-toggle-block="' +
      escapeHTML(block.id) +
      '" aria-expanded="' +
      (isOpen ? "true" : "false") +
      '">' +
      '<div class="block-header-left">' +
      '<div class="block-meta-row">' +
      '<span class="block-days-badge">' +
      escapeHTML(block.rangoDias) +
      " · " +
      escapeHTML(block.diasDuracion) +
      "d</span>" +
      '<span class="block-state-badge ' +
      stateBadge.cssClass +
      '" data-block-state="' +
      escapeHTML(block.id) +
      '">' +
      stateBadge.innerHTML +
      "</span>" +
      '<span class="roi-badge ' +
      roiMeta.badgeClass +
      '">' +
      escapeHTML(inv.veredictoROI) +
      "</span>" +
      matchBadgeHtml +
      "</div>" +
      '<h3 class="block-title">' +
      escapeHTML(block.titulo) +
      "</h3>" +
      "</div>" +
      '<div class="block-header-right">' +
      '<div class="block-mini-progress">' +
      '<span class="block-mini-progress-label' +
      (stats.isComplete ? " done" : "") +
      '" data-block-pill="' +
      escapeHTML(block.id) +
      '">' +
      stats.done +
      "/" +
      stats.total +
      " · " +
      stats.pct +
      "%</span>" +
      '<div class="block-mini-bar" aria-hidden="true">' +
      '<div class="block-mini-bar-fill" data-block-bar="' +
      escapeHTML(block.id) +
      '" style="width:' +
      stats.pct +
      '%;"></div>' +
      "</div>" +
      "</div>" +
      '<span class="accordion-chevron" aria-hidden="true">' +
      ICONS.chevronDown +
      "</span>" +
      "</div>" +
      "</button>" +
      '<div class="block-body">' +
      '<div class="block-body-inner">' +
      '<div class="block-tabs-bar" role="tablist" aria-label="Secciones del bloque">' +
      '<button type="button" role="tab" class="block-tab-btn' +
      (activeTab === "ejecucion" ? " is-active" : "") +
      '" aria-selected="' +
      (activeTab === "ejecucion" ? "true" : "false") +
      '" data-tab-block="' +
      escapeHTML(block.id) +
      '" data-tab-target="ejecucion">' +
      ICONS.listChecks +
      "<span>Ejecución diaria</span>" +
      dotTab1 +
      "</button>" +
      '<button type="button" role="tab" class="block-tab-btn' +
      (activeTab === "direccion" ? " is-active" : "") +
      '" aria-selected="' +
      (activeTab === "direccion" ? "true" : "false") +
      '" data-tab-block="' +
      escapeHTML(block.id) +
      '" data-tab-target="direccion">' +
      ICONS.compass +
      "<span>Dirección e IA</span>" +
      dotTab2 +
      "</button>" +
      '<button type="button" role="tab" class="block-tab-btn' +
      (activeTab === "negocio" ? " is-active" : "") +
      '" aria-selected="' +
      (activeTab === "negocio" ? "true" : "false") +
      '" data-tab-block="' +
      escapeHTML(block.id) +
      '" data-tab-target="negocio">' +
      ICONS.briefcase +
      "<span>Negocio y ROI</span>" +
      dotTab3 +
      "</button>" +
      "</div>" +
      // PANEL 1: EJECUCIÓN DIARIA
      '<div class="block-tab-panel" role="tabpanel" data-panel-block="' +
      escapeHTML(block.id) +
      '" data-panel-name="ejecucion"' +
      (activeTab !== "ejecucion" ? " hidden" : "") +
      ">" +
      '<div class="panel-stack">' +
      "<div>" +
      '<h4 class="block-section-title">Temas clave accionables</h4>' +
      '<div class="checklist">' +
      temasHtml +
      "</div>" +
      "</div>" +
      '<div class="two-col-grid">' +
      '<div class="project-card">' +
      "<div>" +
      '<h4 class="block-section-title">' +
      ICONS.layers +
      "<span>Proyecto práctico</span></h4>" +
      '<h5 class="project-title">' +
      escapeHTML(proj.titulo) +
      "</h5>" +
      '<p style="margin-top:6px;">' +
      escapeHTML(proj.descripcion) +
      "</p>" +
      "</div>" +
      '<div class="entregable-pill"><strong>Entregable:</strong> ' +
      escapeHTML(proj.entregable) +
      "</div>" +
      '<label class="check-item' +
      (projectChecked ? " checked" : "") +
      '">' +
      '<input type="checkbox" data-check-type="proyecto" data-item-id="' +
      escapeHTML(block.id) +
      '" data-block-id="' +
      escapeHTML(block.id) +
      '"' +
      (projectChecked ? " checked" : "") +
      ">" +
      '<span class="check-text">Proyecto práctico construido y guardado</span>' +
      "</label>" +
      "</div>" +
      '<div class="project-card project-card-mastery">' +
      "<div>" +
      '<h4 class="block-section-title">' +
      ICONS.checkCircle +
      "<span>Criterio de dominio</span></h4>" +
      "<p>" +
      escapeHTML(block.criterioDominio) +
      "</p>" +
      "</div>" +
      '<label class="check-item' +
      (masteryChecked ? " checked" : "") +
      '">' +
      '<input type="checkbox" data-check-type="criterio" data-item-id="' +
      escapeHTML(block.id) +
      '" data-block-id="' +
      escapeHTML(block.id) +
      '"' +
      (masteryChecked ? " checked" : "") +
      ">" +
      '<span class="check-text">Superé la prueba de dominio de este bloque</span>' +
      "</label>" +
      "</div>" +
      "</div>" +
      '<details class="notes-collapsible" data-notes-details="' +
      escapeHTML(block.id) +
      '"' +
      (isNotesOpen ? " open" : "") +
      ">" +
      "<summary>" +
      '<span class="notes-summary-left">' +
      ICONS.fileText +
      "<span>Mis notas, enlaces y gastos reales</span></span>" +
      '<span class="notes-badge' +
      (hasNoteContent ? " has-content" : "") +
      '" data-notes-badge="' +
      escapeHTML(block.id) +
      '">' +
      (hasNoteContent ? "Con notas" : "Vacío") +
      "</span>" +
      "</summary>" +
      '<div class="notes-collapsible-body">' +
      '<textarea class="notes-textarea" data-note-block="' +
      escapeHTML(block.id) +
      '" placeholder="Guarda enlaces a entregables, dudas resueltas o tus gastos reales en este bloque...">' +
      escapeHTML(savedNote) +
      "</textarea>" +
      "</div>" +
      "</details>" +
      "</div>" +
      "</div>" +
      // PANEL 2: DIRECCIÓN E IA
      '<div class="block-tab-panel" role="tabpanel" data-panel-block="' +
      escapeHTML(block.id) +
      '" data-panel-name="direccion"' +
      (activeTab !== "direccion" ? " hidden" : "") +
      ">" +
      '<div class="panel-stack">' +
      '<div class="two-col-grid">' +
      '<div class="role-card">' +
      '<h4 class="block-section-title">' +
      ICONS.shield +
      "<span>Tu rol (Director de Obra)</span></h4>" +
      '<ul class="bullet-list">' +
      directorHtml +
      "</ul>" +
      "</div>" +
      '<div class="role-card role-card-ai">' +
      '<h4 class="block-section-title">' +
      ICONS.cpu +
      "<span>Delegado a la IA</span></h4>" +
      '<ul class="bullet-list">' +
      iaHtml +
      "</ul>" +
      "</div>" +
      "</div>" +
      "<div>" +
      '<h4 class="block-section-title">Prompt profesional de ejecución</h4>' +
      '<div class="prompt-box">' +
      '<div class="prompt-box-header">' +
      '<span class="prompt-box-label">' +
      ICONS.terminal +
      "<span>prompt_ejecucion.txt</span></span>" +
      '<button type="button" class="btn btn-primary btn-sm" data-copy-prompt="' +
      escapeHTML(block.id) +
      '">' +
      ICONS.copy +
      "<span>Copiar prompt</span></button>" +
      "</div>" +
      '<pre class="prompt-code">' +
      escapeHTML(block.promptEjecucion || "Sin prompt configurado en este bloque.") +
      "</pre>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      // PANEL 3: NEGOCIO Y ROI
      '<div class="block-tab-panel" role="tabpanel" data-panel-block="' +
      escapeHTML(block.id) +
      '" data-panel-name="negocio"' +
      (activeTab !== "negocio" ? " hidden" : "") +
      ">" +
      '<div class="panel-stack">' +
      '<div class="two-col-grid">' +
      '<div class="detail-card">' +
      '<h4 class="block-section-title">' +
      ICONS.award +
      "<span>Herramienta ganadora #1</span></h4>" +
      '<div class="tool-head">' +
      '<h5 class="tool-name">' +
      escapeHTML(tool.nombre) +
      "</h5>" +
      '<span class="tool-cost">' +
      escapeHTML(tool.costoAproximado) +
      "</span>" +
      "</div>" +
      "<p><strong>Por qué gana:</strong> " +
      escapeHTML(tool.porQueGana) +
      "</p>" +
      "</div>" +
      '<div class="detail-card">' +
      '<h4 class="block-section-title">' +
      ICONS.scale +
      "<span>Decisión de inversión (ROI)</span></h4>" +
      '<div class="roi-verdict-row">' +
      '<span class="roi-badge ' +
      roiMeta.badgeClass +
      '">' +
      escapeHTML(inv.veredictoROI) +
      "</span>" +
      "</div>" +
      '<p class="roi-option-primary"><strong>Opción óptima:</strong> ' +
      escapeHTML(inv.opcionOptima) +
      "</p>" +
      '<div class="roi-plan-b"><strong>Plan B gratuito:</strong> ' +
      escapeHTML(inv.planBGratuito) +
      "</div>" +
      '<div class="investment-choice-bar">' +
      '<span class="investment-choice-label">Tu decisión:</span>' +
      '<div class="choice-group">' +
      '<button type="button" class="choice-btn' +
      (currentChoice === "optima" ? " active-optima" : "") +
      '" data-choice-block="' +
      escapeHTML(block.id) +
      '" data-choice-value="optima">Invertir</button>' +
      '<button type="button" class="choice-btn' +
      (currentChoice === "gratis" ? " active-gratis" : "") +
      '" data-choice-block="' +
      escapeHTML(block.id) +
      '" data-choice-value="gratis">Plan B</button>' +
      '<button type="button" class="choice-btn' +
      (currentChoice === "pendiente" ? " active-pendiente" : "") +
      '" data-choice-block="' +
      escapeHTML(block.id) +
      '" data-choice-value="pendiente">Sin definir</button>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "<div>" +
      '<h4 class="block-section-title">Objetivo comercial (Por qué pagan por esto)</h4>' +
      '<div class="commercial-box">' +
      escapeHTML(block.objetivoComercial) +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</article>"
    );
  }

  function updateToggleAllButtonLabel(stage) {
    var btn = document.getElementById("toggleAllBlocksBtn");
    if (!btn) {
      return;
    }
    var visibleItems = filterBlocksWithMeta(stage.bloques);
    if (visibleItems.length === 0) {
      btn.textContent = "Expandir todos";
      btn.disabled = true;
      return;
    }
    btn.disabled = false;
    var allOpen = true;
    for (var i = 0; i < visibleItems.length; i++) {
      if (!uiState.openBlocks[visibleItems[i].block.id]) {
        allOpen = false;
        break;
      }
    }
    btn.textContent = allOpen ? "Contraer todos" : "Expandir todos";
  }

  function renderBlocksListOnly(stage) {
    var container = document.getElementById("blocksListContainer");
    if (!container) {
      return;
    }

    var filteredItems = filterBlocksWithMeta(stage.bloques);

    if (filteredItems.length === 0) {
      container.innerHTML =
        '<div class="empty-stage-card">' +
        "<h3>Sin coincidencias con los filtros actuales</h3>" +
        "<p>Prueba borrando la búsqueda o cambiando el filtro de ROI o estado.</p>" +
        "</div>";
      updateToggleAllButtonLabel(stage);
      return;
    }

    var chunks = new Array(filteredItems.length);
    for (var i = 0; i < filteredItems.length; i++) {
      chunks[i] = renderBlockCard(filteredItems[i].block, filteredItems[i].matchedTabs);
    }
    container.innerHTML = chunks.join("");
    updateToggleAllButtonLabel(stage);
  }

  // =========================================================================
  // RENDER 4: ETAPA ACTIVA COMPACTA
  // =========================================================================
  function renderActiveStage() {
    var stageKey = uiState.activeStageKey;
    var stage = getStageByKey(stageKey);

    if (!stage) {
      dom.stageContent.innerHTML =
        '<div class="empty-stage-card"><h3>No se encontró información de esta etapa</h3><p>Verifica que los archivos <code>data/etapa1.js</code> a <code>data/etapa5.js</code> estén en la carpeta <code>data/</code>.</p></div>';
      return;
    }

    var stats = getStageStats(stageKey, stage);
    var fin = stage.estrategiaFinanciera;
    var bloques = stage.bloques;
    var hasBlocks = bloques.length > 0;
    var isDetailsOpen = !!uiState.stageDetailsOpen[stageKey];

    if (hasBlocks) {
      var anyDefined = false;
      for (var k = 0; k < bloques.length; k++) {
        if (uiState.openBlocks[bloques[k].id] !== undefined) {
          anyDefined = true;
          break;
        }
      }
      if (!anyDefined) {
        var defaultOpenId = bloques[0].id;
        for (var m = 0; m < bloques.length; m++) {
          if (!getBlockStats(bloques[m]).isComplete) {
            defaultOpenId = bloques[m].id;
            break;
          }
        }
        uiState.openBlocks[defaultOpenId] = true;
      }
    }

    var integ = stage.proyectoIntegrador;
    var entregables = integ.entregables;
    var entregablesHtml = "";

    for (var e = 0; e < entregables.length; e++) {
      var eId = stageKey + "-entregable-" + e;
      var eChecked = !!state.checkedEntregables[eId];
      entregablesHtml +=
        '<label class="check-item' +
        (eChecked ? " checked" : "") +
        '">' +
        '<input type="checkbox" data-check-type="entregable" data-item-id="' +
        escapeHTML(eId) +
        '"' +
        (eChecked ? " checked" : "") +
        ">" +
        '<span class="check-text">' +
        escapeHTML(entregables[e]) +
        "</span>" +
        "</label>";
    }

    var drawerHintText =
      entregables.length > 0
        ? "Integrador: " + stats.doneEntregables + "/" + stats.validEntregables + " entregables listos"
        : "Presupuesto recomendado, Plan B y proyecto integrador";

    var html =
      '<section class="stage-overview">' +
      '<div class="stage-overview-top">' +
      "<div>" +
      '<div class="stage-kicker">Etapa ' +
      escapeHTML(stage.numero) +
      " · " +
      escapeHTML(stage.tiempoReferencia) +
      "</div>" +
      '<h2 class="stage-heading">' +
      escapeHTML(stage.titulo) +
      "</h2>" +
      "</div>" +
      '<div class="stage-badges">' +
      '<span class="chip mono">' +
      escapeHTML(stage.rangoDias) +
      "</span>" +
      '<span class="chip mono">' +
      escapeHTML(stage.diasTotales) +
      " días</span>" +
      '<span class="chip mono" id="stageOverviewPctChip">' +
      stats.pct +
      "% (" +
      stats.done +
      "/" +
      stats.total +
      ")</span>" +
      "</div>" +
      "</div>" +
      '<div class="stage-compact-summary">' +
      '<div class="compact-pill-box"><strong>Meta de la etapa</strong>' +
      escapeHTML(stage.meta) +
      "</div>" +
      '<div class="compact-pill-box"><strong>Hito económico / laboral</strong>' +
      escapeHTML(stage.hitoEconomico) +
      "</div>" +
      "</div>" +
      '<div class="stage-drawer-bar">' +
      '<span class="stage-drawer-hint" id="stageDrawerHint">' +
      escapeHTML(drawerHintText) +
      "</span>" +
      '<button type="button" class="btn btn-secondary btn-sm" id="toggleStageDetailsBtn" aria-expanded="' +
      (isDetailsOpen ? "true" : "false") +
      '">' +
      (isDetailsOpen ? ICONS.chevronUp : ICONS.chevronDown) +
      "<span>" +
      (isDetailsOpen
        ? "Ocultar estrategia financiera e integrador"
        : "Ver estrategia financiera y proyecto integrador") +
      "</span></button>" +
      "</div>" +
      '<div class="stage-extra-drawer" id="stageExtraDrawer"' +
      (isDetailsOpen ? "" : " hidden") +
      ">" +
      "<div>" +
      '<h3 class="finance-section-title">Estrategia financiera e inversión inteligente (ROI)</h3>' +
      '<div class="finance-grid">' +
      '<div class="finance-card">' +
      "<h4>Inversión óptima</h4>" +
      "<p>" +
      escapeHTML(fin.inversionOptima) +
      "</p>" +
      "</div>" +
      '<div class="finance-card finance-free">' +
      "<h4>Alternativa sin gasto (Plan B)</h4>" +
      "<p>" +
      escapeHTML(fin.alternativaSinGasto) +
      "</p>" +
      "</div>" +
      '<div class="finance-card finance-return">' +
      "<h4>Retorno y autofinanciación</h4>" +
      "<p>" +
      escapeHTML(fin.retornoYAutofinanciacion) +
      "</p>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="integrator-inline">' +
      '<div class="integrator-kicker">Proyecto integrador · Etapa ' +
      escapeHTML(stage.numero) +
      "</div>" +
      '<h3 class="integrator-title">' +
      escapeHTML(integ.titulo || "Por definir al completar el temario de la etapa") +
      "</h3>" +
      '<div class="integrator-meta">' +
      '<div class="info-panel">' +
      '<h4 class="info-panel-title">Qué integra y cómo se construye</h4>' +
      "<p>" +
      escapeHTML(integ.descripcion || "Pendiente de definir en el archivo de datos.") +
      "</p>" +
      "</div>" +
      '<div class="info-panel">' +
      '<h4 class="info-panel-title">Valor comercial / portafolio</h4>' +
      "<p>" +
      escapeHTML(integ.valorComercial || "Pendiente de definir en el archivo de datos.") +
      "</p>" +
      "</div>" +
      "</div>" +
      (entregables.length > 0
        ? '<h4 class="block-section-title">Entregables del integrador</h4><div class="checklist">' +
          entregablesHtml +
          "</div>"
        : "") +
      "</div>" +
      "</div>" +
      "</section>";

    if (!hasBlocks) {
      html +=
        '<section class="empty-stage-card">' +
        "<h3>Etapa " +
        escapeHTML(stage.numero) +
        " en espera (sin bloques cargados aún)</h3>" +
        "<p>La estructura ya está conectada. Cuando diseñemos esta etapa, reemplaza el archivo <code>data/" +
        escapeHTML(stageKey) +
        ".js</code> y recarga la página.</p>" +
        "</section>";
    } else {
      html +=
        '<section class="blocks-toolbar" aria-label="Filtros y controles de bloques">' +
        '<div class="toolbar-filters">' +
        '<input type="search" id="blockSearchInput" class="input-control" placeholder="Buscar en temas, herramientas, ROI, prompts o notas..." value="' +
        escapeHTML(uiState.searchQuery) +
        '">' +
        '<select id="roiFilterSelect" class="select-control" aria-label="Filtrar por veredicto ROI">' +
        '<option value="all"' +
        (uiState.roiFilter === "all" ? " selected" : "") +
        ">Todos los ROI</option>" +
        '<option value="alto"' +
        (uiState.roiFilter === "alto" ? " selected" : "") +
        ">Alto ROI</option>" +
        '<option value="medio"' +
        (uiState.roiFilter === "medio" ? " selected" : "") +
        ">ROI medio</option>" +
        '<option value="gratis"' +
        (uiState.roiFilter === "gratis" ? " selected" : "") +
        ">Innecesario pagar</option>" +
        "</select>" +
        '<select id="statusFilterSelect" class="select-control" aria-label="Filtrar por estado">' +
        '<option value="all"' +
        (uiState.statusFilter === "all" ? " selected" : "") +
        ">Todos los estados</option>" +
        '<option value="pending"' +
        (uiState.statusFilter === "pending" ? " selected" : "") +
        ">Pendientes</option>" +
        '<option value="done"' +
        (uiState.statusFilter === "done" ? " selected" : "") +
        ">Dominados</option>" +
        "</select>" +
        "</div>" +
        '<div class="toolbar-actions">' +
        '<button type="button" class="btn btn-secondary btn-sm" id="toggleAllBlocksBtn">Expandir todos</button>' +
        "</div>" +
        "</section>" +
        '<section class="blocks-list" id="blocksListContainer"></section>';
    }

    dom.stageContent.innerHTML = html;

    var detailsBtn = document.getElementById("toggleStageDetailsBtn");
    var detailsDrawer = document.getElementById("stageExtraDrawer");
    if (detailsBtn && detailsDrawer) {
      detailsBtn.addEventListener("click", function () {
        var nextOpen = !uiState.stageDetailsOpen[stageKey];
        uiState.stageDetailsOpen[stageKey] = nextOpen;
        detailsDrawer.hidden = !nextOpen;
        detailsBtn.setAttribute("aria-expanded", nextOpen ? "true" : "false");
        detailsBtn.innerHTML =
          (nextOpen ? ICONS.chevronUp : ICONS.chevronDown) +
          "<span>" +
          (nextOpen
            ? "Ocultar estrategia financiera e integrador"
            : "Ver estrategia financiera y proyecto integrador") +
          "</span>";
      });
    }

    if (hasBlocks) {
      renderBlocksListOnly(stage);
      bindStageToolbarEvents(stage);
    }
  }

  function bindStageToolbarEvents(stage) {
    var searchInput = document.getElementById("blockSearchInput");
    var roiSelect = document.getElementById("roiFilterSelect");
    var statusSelect = document.getElementById("statusFilterSelect");
    var toggleAllBtn = document.getElementById("toggleAllBlocksBtn");

    if (searchInput) {
      searchInput.addEventListener("input", function (e) {
        uiState.searchQuery = e.target.value;
        if (searchDebounceTimer) {
          window.clearTimeout(searchDebounceTimer);
        }
        searchDebounceTimer = window.setTimeout(function () {
          searchDebounceTimer = null;
          renderBlocksListOnly(stage);
        }, SEARCH_DEBOUNCE_MS);
      });
    }
    if (roiSelect) {
      roiSelect.addEventListener("change", function (e) {
        uiState.roiFilter = e.target.value;
        renderBlocksListOnly(stage);
      });
    }
    if (statusSelect) {
      statusSelect.addEventListener("change", function (e) {
        uiState.statusFilter = e.target.value;
        renderBlocksListOnly(stage);
      });
    }
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", function () {
        var visibleItems = filterBlocksWithMeta(stage.bloques);
        if (visibleItems.length === 0) {
          return;
        }
        var allOpen = true;
        for (var i = 0; i < visibleItems.length; i++) {
          if (!uiState.openBlocks[visibleItems[i].block.id]) {
            allOpen = false;
            break;
          }
        }
        var nextState = !allOpen;
        for (var j = 0; j < visibleItems.length; j++) {
          var bId = visibleItems[j].block.id;
          uiState.openBlocks[bId] = nextState;
          var card = findByDataAttr(dom.stageContent, "data-block-card", bId);
          var headerBtn = findByDataAttr(dom.stageContent, "data-toggle-block", bId);
          if (card) {
            card.classList.toggle("is-open", nextState);
          }
          if (headerBtn) {
            headerBtn.setAttribute("aria-expanded", nextState ? "true" : "false");
          }
        }
        updateToggleAllButtonLabel(stage);
      });
    }
  }

  // =========================================================================
  // ACTUALIZACIONES EN SITIO (CERO RE-RENDER COMPLETO EN CHECKBOXES / TABS)
  // =========================================================================
  function updateProgressInPlace(blockId) {
    renderFocusHero();
    renderGlobalKPIs();
    renderStageNav();

    var stage = getStageByKey(uiState.activeStageKey);
    if (!stage) {
      return;
    }

    var stageStats = getStageStats(uiState.activeStageKey, stage);
    var stageChip = document.getElementById("stageOverviewPctChip");
    if (stageChip) {
      stageChip.textContent = stageStats.pct + "% (" + stageStats.done + "/" + stageStats.total + ")";
    }

    var drawerHint = document.getElementById("stageDrawerHint");
    if (drawerHint && stageStats.validEntregables > 0) {
      drawerHint.textContent =
        "Integrador: " + stageStats.doneEntregables + "/" + stageStats.validEntregables + " entregables listos";
    }

    if (blockId) {
      for (var i = 0; i < stage.bloques.length; i++) {
        if (stage.bloques[i].id === blockId) {
          var bStats = getBlockStats(stage.bloques[i]);
          var badgeMeta = getBlockStateMarkup(bStats);
          var pill = findByDataAttr(dom.stageContent, "data-block-pill", blockId);
          var bar = findByDataAttr(dom.stageContent, "data-block-bar", blockId);
          var stateBadge = findByDataAttr(dom.stageContent, "data-block-state", blockId);
          var card = findByDataAttr(dom.stageContent, "data-block-card", blockId);

          if (pill) {
            pill.textContent = bStats.done + "/" + bStats.total + " · " + bStats.pct + "%";
            pill.classList.toggle("done", bStats.isComplete);
          }
          if (bar) {
            bar.style.width = bStats.pct + "%";
          }
          if (stateBadge) {
            stateBadge.className = "block-state-badge" + (badgeMeta.cssClass ? " " + badgeMeta.cssClass : "");
            stateBadge.innerHTML = badgeMeta.innerHTML;
          }
          if (card) {
            card.classList.toggle("is-complete", bStats.isComplete);
          }
          break;
        }
      }
    }
  }

  function switchBlockTabInPlace(blockId, targetTab) {
    if (VALID_TABS.indexOf(targetTab) === -1) {
      return;
    }
    uiState.activeTabs[blockId] = targetTab;

    var tabButtons = findAllByDataAttr(dom.stageContent, "data-tab-block", blockId);
    for (var i = 0; i < tabButtons.length; i++) {
      var btn = tabButtons[i];
      var isTarget = btn.getAttribute("data-tab-target") === targetTab;
      btn.classList.toggle("is-active", isTarget);
      btn.setAttribute("aria-selected", isTarget ? "true" : "false");
    }

    var panels = findAllByDataAttr(dom.stageContent, "data-panel-block", blockId);
    for (var j = 0; j < panels.length; j++) {
      var panel = panels[j];
      var showPanel = panel.getAttribute("data-panel-name") === targetTab;
      panel.hidden = !showPanel;
    }
  }

  function jumpToFocusBlock(stageKey, blockId) {
    flushPendingNoteSave();
    if (searchDebounceTimer) {
      window.clearTimeout(searchDebounceTimer);
      searchDebounceTimer = null;
    }

    var stageChanged = uiState.activeStageKey !== stageKey;
    var hadFilters =
      uiState.searchQuery.trim() !== "" || uiState.roiFilter !== "all" || uiState.statusFilter !== "all";

    uiState.activeStageKey = stageKey;
    uiState.searchQuery = "";
    uiState.roiFilter = "all";
    uiState.statusFilter = "all";
    uiState.openBlocks[blockId] = true;
    uiState.activeTabs[blockId] = "ejecucion";
    saveState();

    if (stageChanged || hadFilters) {
      renderStageNav();
      renderActiveStage();
    } else {
      var cardExisting = findByDataAttr(dom.stageContent, "data-block-card", blockId);
      var headerExisting = findByDataAttr(dom.stageContent, "data-toggle-block", blockId);
      if (cardExisting) {
        cardExisting.classList.add("is-open");
      }
      if (headerExisting) {
        headerExisting.setAttribute("aria-expanded", "true");
      }
      switchBlockTabInPlace(blockId, "ejecucion");
      var currentStage = getStageByKey(stageKey);
      if (currentStage) {
        updateToggleAllButtonLabel(currentStage);
      }
    }

    var targetCard = findByDataAttr(dom.stageContent, "data-block-card", blockId);
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: "smooth", block: "start" });
      targetCard.classList.remove("focus-pulse");
      void targetCard.offsetWidth;
      targetCard.classList.add("focus-pulse");
    }
  }

  function findPromptByBlockId(blockId) {
    var stages = getPlanData();
    for (var i = 0; i < stages.length; i++) {
      var bloques = stages[i].data.bloques;
      for (var j = 0; j < bloques.length; j++) {
        if (bloques[j].id === blockId) {
          return bloques[j].promptEjecucion || "";
        }
      }
    }
    return "";
  }

  // =========================================================================
  // EXPORTAR / IMPORTAR JSON BLINDADO
  // =========================================================================
  function isValidBackupStateShape(obj) {
    if (!isPlainObject(obj)) {
      return false;
    }
    var expectedKeys = [
      "daysLogged",
      "checkedTemas",
      "checkedProjects",
      "checkedMastery",
      "checkedEntregables",
      "investmentChoices",
      "notes"
    ];
    var matchedCount = 0;
    for (var i = 0; i < expectedKeys.length; i++) {
      if (Object.prototype.hasOwnProperty.call(obj, expectedKeys[i])) {
        matchedCount++;
      }
    }
    if (matchedCount < 2) {
      return false;
    }
    if (obj.daysLogged !== undefined && typeof obj.daysLogged !== "number") {
      return false;
    }
    if (obj.checkedTemas !== undefined && !isPlainObject(obj.checkedTemas)) {
      return false;
    }
    if (obj.notes !== undefined && !isPlainObject(obj.notes)) {
      return false;
    }
    if (obj.investmentChoices !== undefined && !isPlainObject(obj.investmentChoices)) {
      return false;
    }
    return true;
  }

  function exportBackupJSON() {
    flushPendingNoteSave();
    var payload = {
      schema: "plan-600-dias-backup-v1",
      exportedAt: new Date().toISOString(),
      app: "Plan Maestro 600 Dias",
      state: state
    };
    try {
      var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      var today = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = "plan-600-dias-respaldo-" + today + ".json";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 1000);
      showToast("Respaldo JSON descargado.");
    } catch (e) {
      showToast("No se pudo generar el archivo JSON.", "warn");
    }
  }

  function handleImportFile(file) {
    if (!file) {
      return;
    }
    if (file.size > MAX_IMPORT_BYTES) {
      showToast("El archivo supera 5 MB. Progreso actual intacto.", "warn");
      return;
    }

    var reader = new FileReader();
    reader.onerror = function () {
      showToast("Error al leer el archivo. Tu progreso actual no cambió.", "warn");
    };
    reader.onload = function (event) {
      try {
        var text = event && event.target ? String(event.target.result || "") : "";
        var parsed = JSON.parse(text);
        if (!isPlainObject(parsed)) {
          throw new Error("Raíz JSON no válida");
        }
        var incoming = isPlainObject(parsed.state) ? parsed.state : parsed;
        if (!isValidBackupStateShape(incoming)) {
          throw new Error("Estructura incompatible");
        }

        flushPendingNoteSave();
        state = sanitizeState(incoming);
        uiState.activeStageKey = state.activeStageKey;
        uiState.searchQuery = "";
        uiState.roiFilter = "all";
        uiState.statusFilter = "all";
        uiState.openBlocks = {};
        uiState.activeTabs = {};
        saveState();
        applyTheme();
        renderAll();
        showToast("Progreso restaurado correctamente desde JSON.");
      } catch (e) {
        showToast("Archivo JSON inválido o incompatible. Tu progreso actual sigue intacto.", "warn");
      }
    };
    reader.readAsText(file);
  }

  function renderAll() {
    renderValidatorBanner();
    renderFocusHero();
    renderGlobalKPIs();
    renderStageNav();
    renderActiveStage();
  }

  // =========================================================================
  // EVENTOS GLOBALES Y DELEGACIÓN
  // =========================================================================
  if (dom.themeToggleBtn) {
    dom.themeToggleBtn.addEventListener("click", function () {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
    });
  }

  if (dom.decDayBtn) {
    dom.decDayBtn.addEventListener("click", function () {
      state.daysLogged = clampNumber(state.daysLogged - 1, 0, TOTAL_PLAN_DAYS);
      saveState();
      renderGlobalKPIs();
    });
  }

  if (dom.incDayBtn) {
    dom.incDayBtn.addEventListener("click", function () {
      state.daysLogged = clampNumber(state.daysLogged + 1, 0, TOTAL_PLAN_DAYS);
      saveState();
      renderGlobalKPIs();
      showToast("Día " + state.daysLogged + " de 600 registrado.");
    });
  }

  if (dom.daysLoggedInput) {
    dom.daysLoggedInput.addEventListener("change", function (e) {
      state.daysLogged = clampNumber(toNonNegativeInt(e.target.value, 0), 0, TOTAL_PLAN_DAYS);
      saveState();
      renderGlobalKPIs();
    });
  }

  if (dom.exportBtn) {
    dom.exportBtn.addEventListener("click", exportBackupJSON);
  }

  if (dom.importBtn && dom.importFileInput) {
    dom.importBtn.addEventListener("click", function () {
      dom.importFileInput.value = "";
      dom.importFileInput.click();
    });

    dom.importFileInput.addEventListener("change", function (e) {
      if (e.target.files && e.target.files[0]) {
        handleImportFile(e.target.files[0]);
      }
    });
  }

  if (dom.resetBtn) {
    dom.resetBtn.addEventListener("click", function () {
      var ok = window.confirm(
        "¿Seguro que quieres borrar todo tu progreso, días registrados, decisiones de ROI y notas? Exporta primero un respaldo JSON si deseas conservarlo."
      );
      if (!ok) {
        return;
      }
      if (noteSaveTimer) {
        window.clearTimeout(noteSaveTimer);
        noteSaveTimer = null;
      }
      if (noteToastTimer) {
        window.clearTimeout(noteToastTimer);
        noteToastTimer = null;
      }
      pendingNoteSave = false;

      var currentTheme = state.theme;
      state = createDefaultState();
      state.theme = currentTheme;
      uiState.activeStageKey = "etapa1";
      uiState.openBlocks = {};
      uiState.activeTabs = {};
      uiState.openNotes = {};
      uiState.stageDetailsOpen = {};
      uiState.searchQuery = "";
      uiState.roiFilter = "all";
      uiState.statusFilter = "all";
      saveState();
      renderAll();
      showToast("Progreso reiniciado a cero.");
    });
  }

  if (dom.validatorBannerSection) {
    dom.validatorBannerSection.addEventListener("click", function (e) {
      var btn = closestFromEvent(e, "[data-validator-action]");
      if (!btn) {
        return;
      }
      var action = btn.getAttribute("data-validator-action");
      if (action === "toggle") {
        uiState.validatorExpanded = !uiState.validatorExpanded;
        renderValidatorBanner();
      } else if (action === "dismiss") {
        uiState.validatorDismissed = true;
        renderValidatorBanner();
      }
    });
  }

  if (dom.focusHeroSection) {
    dom.focusHeroSection.addEventListener("click", function (e) {
      var actionBtn = closestFromEvent(e, "[data-hero-action]");
      if (!actionBtn) {
        return;
      }
      var action = actionBtn.getAttribute("data-hero-action");
      if (action === "toggle-min") {
        state.heroMinimized = !state.heroMinimized;
        saveState();
        renderFocusHero();
        return;
      }
      if (action === "continue") {
        var targetStage = actionBtn.getAttribute("data-stage-key");
        var targetBlock = actionBtn.getAttribute("data-block-id");
        if (targetStage && targetBlock) {
          jumpToFocusBlock(targetStage, targetBlock);
        }
        return;
      }
      if (action === "copy-prompt") {
        var promptBlock = actionBtn.getAttribute("data-block-id");
        copyTextToClipboard(findPromptByBlockId(promptBlock), actionBtn);
        return;
      }
      if (action === "goto-stage") {
        var goStage = actionBtn.getAttribute("data-stage-key");
        if (goStage) {
          flushPendingNoteSave();
          uiState.activeStageKey = goStage;
          saveState();
          renderStageNav();
          renderActiveStage();
        }
      }
    });
  }

  if (dom.stageNav) {
    dom.stageNav.addEventListener("click", function (e) {
      var node = closestFromEvent(e, "[data-stage-key]");
      if (!node) {
        return;
      }
      var nextKey = node.getAttribute("data-stage-key");
      if (nextKey && nextKey !== uiState.activeStageKey) {
        flushPendingNoteSave();
        if (searchDebounceTimer) {
          window.clearTimeout(searchDebounceTimer);
          searchDebounceTimer = null;
        }
        uiState.activeStageKey = nextKey;
        uiState.searchQuery = "";
        uiState.roiFilter = "all";
        uiState.statusFilter = "all";
        saveState();
        renderStageNav();
        renderActiveStage();
      }
    });
  }

  if (dom.stageContent) {
    dom.stageContent.addEventListener("click", function (e) {
      var toggleBtn = closestFromEvent(e, "[data-toggle-block]");
      if (toggleBtn) {
        var blockId = toggleBtn.getAttribute("data-toggle-block");
        var nextOpen = !uiState.openBlocks[blockId];
        uiState.openBlocks[blockId] = nextOpen;
        var card = findByDataAttr(dom.stageContent, "data-block-card", blockId);
        if (card) {
          card.classList.toggle("is-open", nextOpen);
          toggleBtn.setAttribute("aria-expanded", nextOpen ? "true" : "false");
        }
        var activeStage = getStageByKey(uiState.activeStageKey);
        if (activeStage) {
          updateToggleAllButtonLabel(activeStage);
        }
        return;
      }

      var tabBtn = closestFromEvent(e, "[data-tab-block]");
      if (tabBtn) {
        var tabBlockId = tabBtn.getAttribute("data-tab-block");
        var tabTarget = tabBtn.getAttribute("data-tab-target");
        switchBlockTabInPlace(tabBlockId, tabTarget);
        return;
      }

      var copyBtn = closestFromEvent(e, "[data-copy-prompt]");
      if (copyBtn) {
        var promptBlockId = copyBtn.getAttribute("data-copy-prompt");
        copyTextToClipboard(findPromptByBlockId(promptBlockId), copyBtn);
        return;
      }

      var choiceBtn = closestFromEvent(e, "[data-choice-block]");
      if (choiceBtn) {
        var cBlockId = choiceBtn.getAttribute("data-choice-block");
        var cValue = choiceBtn.getAttribute("data-choice-value");
        if (VALID_ROI_CHOICES.indexOf(cValue) === -1) {
          return;
        }
        state.investmentChoices[cBlockId] = cValue;
        saveState();

        var siblingButtons = findAllByDataAttr(dom.stageContent, "data-choice-block", cBlockId);
        for (var i = 0; i < siblingButtons.length; i++) {
          var btn = siblingButtons[i];
          var val = btn.getAttribute("data-choice-value");
          btn.classList.remove("active-optima", "active-gratis", "active-pendiente");
          if (val === cValue) {
            btn.classList.add("active-" + val);
          }
        }
        renderGlobalKPIs();
        showToast("Decisión de inversión guardada.");
      }
    });

    dom.stageContent.addEventListener("change", function (e) {
      var input = e.target;
      if (!input || input.type !== "checkbox") {
        return;
      }
      var checkType = input.getAttribute("data-check-type");
      var itemId = input.getAttribute("data-item-id");
      var blockId = input.getAttribute("data-block-id");
      if (!checkType || !itemId) {
        return;
      }

      var checked = !!input.checked;
      if (checkType === "tema") {
        state.checkedTemas[itemId] = checked;
      } else if (checkType === "proyecto") {
        state.checkedProjects[itemId] = checked;
      } else if (checkType === "criterio") {
        state.checkedMastery[itemId] = checked;
      } else if (checkType === "entregable") {
        state.checkedEntregables[itemId] = checked;
      }

      var label = closestFromEvent(e, ".check-item");
      if (label) {
        label.classList.toggle("checked", checked);
      }

      saveState();
      updateProgressInPlace(blockId);
    });

    dom.stageContent.addEventListener("input", function (e) {
      var target = e.target;
      if (!target || typeof target.matches !== "function" || !target.matches("[data-note-block]")) {
        return;
      }
      var noteBlockId = target.getAttribute("data-note-block");
      var prevHadContent = String(state.notes[noteBlockId] || "").trim().length > 0;
      state.notes[noteBlockId] = target.value;
      var nowHasContent = target.value.trim().length > 0;

      if (prevHadContent !== nowHasContent) {
        var badge = findByDataAttr(dom.stageContent, "data-notes-badge", noteBlockId);
        if (badge) {
          badge.classList.toggle("has-content", nowHasContent);
          badge.textContent = nowHasContent ? "Con notas" : "Vacío";
        }
      }

      scheduleNoteSave();
    });

    dom.stageContent.addEventListener(
      "blur",
      function (e) {
        var target = e.target;
        if (target && typeof target.matches === "function" && target.matches("[data-note-block]")) {
          flushPendingNoteSave();
        }
      },
      true
    );

    dom.stageContent.addEventListener(
      "toggle",
      function (e) {
        var detailsEl = e.target;
        if (detailsEl && typeof detailsEl.matches === "function" && detailsEl.matches("[data-notes-details]")) {
          var nBlockId = detailsEl.getAttribute("data-notes-details");
          uiState.openNotes[nBlockId] = !!detailsEl.open;
        }
      },
      true
    );
  }

  window.addEventListener("beforeunload", flushPendingNoteSave);
  window.addEventListener("pagehide", flushPendingNoteSave);
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") {
      flushPendingNoteSave();
    }
  });

  applyTheme();
  renderAll();
})();