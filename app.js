/* ==========================================================================
   AgriShield AI - Premium WeatherAI Integration Script
   ========================================================================== */

// 1. High-Fidelity Mock Database for Agricultural Zones
const MOCK_DATA = {
  nairobi: {
    name: "Nairobi, Kenya (Tea Farm)",
    lat: -1.2921,
    lon: 36.8219,
    current: {
      temp: 19.5,
      feels_like: 19.1,
      humidity: 82,
      wind_speed: 12,
      wind_deg: 135,
      uv: 4.2,
      pressure: 1015,
      weather_desc: "Light morning showers, clearing by afternoon"
    },
    hourly: {
      labels: ["06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00", "00:00", "02:00", "04:00"],
      temp: [16.2, 17.5, 19.0, 21.4, 22.8, 22.1, 19.5, 18.0, 17.2, 16.5, 15.8, 15.5],
      precip: [65, 40, 20, 10, 15, 30, 45, 60, 50, 40, 30, 50]
    },
    daily: [
      { day: "Today", temp_high: 22.8, temp_low: 15.5, icon: "cloud-rain", precip_pct: 65 },
      { day: "Tue", temp_high: 23.1, temp_low: 15.2, icon: "cloud-drizzle", precip_pct: 45 },
      { day: "Wed", temp_high: 24.0, temp_low: 14.8, icon: "cloud-sun", precip_pct: 20 },
      { day: "Thu", temp_high: 23.5, temp_low: 16.0, icon: "cloud-rain", precip_pct: 70 },
      { day: "Fri", temp_high: 22.2, temp_low: 15.8, icon: "cloud-rain", precip_pct: 85 },
      { day: "Sat", temp_high: 24.1, temp_low: 14.9, icon: "sun", precip_pct: 10 },
      { day: "Sun", temp_high: 23.8, temp_low: 15.1, icon: "cloud", precip_pct: 25 }
    ],
    ai_summary: "Nairobi Tea Farm conditions are highly favorable. Warm daylight intervals interspersed with light evening rain will support strong leaf-flush growth. Relative humidity is elevated (82%), creating moderate risk for blister blight fungal infection. Delay overhead sprinkler runs; current soil moisture profile is saturated. Wind gusts are stable; optimal chemical application window is open between 08:00 and 11:00.",
    ai_insights: [
      { text: "Favorable soil saturation: Skip overhead irrigation today.", icon: "droplet" },
      { text: "Optimal spray window: 08:00 - 11:00 (Wind speed below 15 km/h)", icon: "check-circle" },
      { text: "Fungal Blight Warning: Keep crop scouts monitoring shaded zones.", icon: "alert-triangle", warning: true }
    ],
    forestry: {
      total_trees: 284,
      health: { healthy: 86, care: 10, replace: 4 }, // percentages
      counts: { healthy: 246, care: 26, replace: 12 },
      canopy: 74,
      density: 113,
      confidence: 94,
      observations: [
        "Uniform canopy spacing detected across tea hedgerows in the western sector.",
        "Identified 12 locations showing sparse crowns or bare earth, flagged for immediate replacement.",
        "Confidence score is high (94.2%). Minimal cloud shadows observed."
      ],
      recommendations: [
        "Procure and transplant 12 fresh tea clones in identified gap vectors.",
        "Target copper fungicide sprays specifically to the 26 'Needs Care' stressed bushes.",
        "Continue current 4-week pruning schedule. Leaf canopy density is at optimal metrics."
      ],
      underlay: "assets/farm_aerial.png",
      overlay: "assets/farm_aerial_annotated.png"
    }
  },
  
  iowa: {
    name: "Iowa, USA (Corn Belt)",
    lat: 41.8780,
    lon: -93.0977,
    current: {
      temp: 26.5,
      feels_like: 27.8,
      humidity: 58,
      wind_speed: 19,
      wind_deg: 210,
      uv: 7.8,
      pressure: 1012,
      weather_desc: "Sunny, moderate breeze with light humidity"
    },
    hourly: {
      labels: ["06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00", "00:00", "02:00", "04:00"],
      temp: [19.0, 22.1, 24.8, 26.5, 27.8, 27.2, 25.0, 22.4, 21.0, 19.8, 18.5, 18.0],
      precip: [5, 5, 0, 0, 5, 10, 10, 15, 20, 35, 40, 25]
    },
    daily: [
      { day: "Today", temp_high: 27.8, temp_low: 18.0, icon: "sun", precip_pct: 10 },
      { day: "Tue", temp_high: 29.2, temp_low: 19.1, icon: "sun", precip_pct: 5 },
      { day: "Wed", temp_high: 28.5, temp_low: 18.8, icon: "cloud-sun", precip_pct: 15 },
      { day: "Thu", temp_high: 26.1, temp_low: 17.2, icon: "cloud-lightning", precip_pct: 60 },
      { day: "Fri", temp_high: 25.4, temp_low: 16.5, icon: "cloud-rain", precip_pct: 45 },
      { day: "Sat", temp_high: 27.0, temp_low: 17.0, icon: "cloud-sun", precip_pct: 20 },
      { day: "Sun", temp_high: 28.9, temp_low: 18.2, icon: "sun", precip_pct: 5 }
    ],
    ai_summary: "High sunlight (UV index 7.8) and moderate southwesterly winds will accelerate evapotranspiration rates. Soil moisture is declining in the top 10cm. Plan irrigation runs for early morning to minimize evaporation loss. Wind speeds exceeding 18 km/h between 11:00 and 16:00 make chemical spraying inefficient due to drift potential. Corn growth stage is currently peaking; nitrogen uptake is high.",
    ai_insights: [
      { text: "Evaporation rate: High. Water crops before 07:30.", icon: "droplet" },
      { text: "Chemical spraying: Avoid between 11:00 and 17:00 due to wind drift.", icon: "wind", warning: true },
      { text: "Severe weather: Front moving in Thursday may bring localized hail risk.", icon: "alert-triangle", warning: true }
    ],
    forestry: {
      total_trees: 142,
      health: { healthy: 92, care: 6, replace: 2 },
      counts: { healthy: 131, care: 8, replace: 3 },
      canopy: 38,
      density: 56,
      confidence: 89,
      observations: [
        "Scattered windbreak oak tree line in healthy condition.",
        "Identified 3 dead standing ash trees affected by Emerald Ash Borer infestation.",
        "Minor foliage canopy density reduction noted in 8 care zones due to wind shear."
      ],
      recommendations: [
        "Fell and burn the 3 infested ash trees immediately to prevent pest vector migration.",
        "Introduce multi-tiered shrub layers to reinforce windbreaks against summer storms.",
        "No supplemental fertilizer required; soil chemical balance remains stable."
      ],
      underlay: "assets/farm_aerial.png", // reusing assets for consistency
      overlay: "assets/farm_aerial_annotated.png"
    }
  },
  
  almeria: {
    name: "Almeria, Spain (Greenhouses)",
    lat: 36.8381,
    lon: -2.4597,
    current: {
      temp: 31.2,
      feels_like: 33.5,
      humidity: 39,
      wind_speed: 9,
      wind_deg: 90,
      uv: 9.6,
      pressure: 1014,
      weather_desc: "Clear sky, extreme UV index, hot and arid"
    },
    hourly: {
      labels: ["06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00", "00:00", "02:00", "04:00"],
      temp: [22.0, 25.5, 29.0, 31.2, 32.5, 31.8, 29.0, 26.5, 25.0, 24.2, 23.5, 22.8],
      precip: [0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 5, 0]
    },
    daily: [
      { day: "Today", temp_high: 32.5, temp_low: 22.8, icon: "sun", precip_pct: 0 },
      { day: "Tue", temp_high: 33.1, temp_low: 23.0, icon: "sun", precip_pct: 0 },
      { day: "Wed", temp_high: 34.0, temp_low: 23.5, icon: "sun", precip_pct: 0 },
      { day: "Thu", temp_high: 33.2, temp_low: 24.1, icon: "sun", precip_pct: 0 },
      { day: "Fri", temp_high: 31.8, temp_low: 22.9, icon: "sun", precip_pct: 0 },
      { day: "Sat", temp_high: 32.0, temp_low: 22.5, icon: "sun", precip_pct: 0 },
      { day: "Sun", temp_high: 32.5, temp_low: 23.1, icon: "sun", precip_pct: 0 }
    ],
    ai_summary: "Arid Mediterranean profile dominates. Extreme UV index (9.6) warrants engaging shade screens inside tunnels to prevent leaf scorch. Relative humidity is very low (39%); crop transpiration is extreme. Drip irrigation must run on automated micro-cycles (3 runs of 15 min each). Sprayer applications are viable all day due to negligible winds, but avoid midday heat to prevent chemical phytotoxicity.",
    ai_insights: [
      { text: "Extreme UV Hazard: Deploy thermal shade screens.", icon: "sun", warning: true },
      { text: "Automated drip irrigation: Run 15-minute micro-cycles at 08:00, 13:00, 18:00.", icon: "droplet" },
      { text: "Spraying: Postpone until evening to avoid high-temperature chemical burning.", icon: "info" }
    ],
    forestry: {
      total_trees: 76,
      health: { healthy: 95, care: 5, replace: 0 },
      counts: { healthy: 72, care: 4, replace: 0 },
      canopy: 18,
      density: 22,
      confidence: 96,
      observations: [
        "Olive trees flanking access paths are in prime physiological condition.",
        "Zero replacements required. Canopy segmentation matches structural spacing parameters.",
        "Excellent sunlight transmission; confidence rating is high."
      ],
      recommendations: [
        "Maintain current drip lines; watering is highly optimized.",
        "Apply organic mulch around olive root structures to reduce soil moisture evaporation.",
        "Prune lower lateral limbs to maintain tractor clearpaths."
      ],
      underlay: "assets/farm_aerial.png",
      overlay: "assets/farm_aerial_annotated.png"
    }
  }
};

// 2. Global State Management
const STATE = {
  activeTab: "tab-dashboard",
  apiKey: localStorage.getItem("wai_key") || "",
  selectedPreset: "nairobi",
  units: "metric",
  isLive: false,
  apiUsage: { used: 142, limit: 1000 },
  treeQuota: { used: 18, limit: 100 },
  chartInstance: null,
  activeForestryData: null,
  uploadedImage: null
};

// Base URL for WeatherAI REST APIs
const API_BASE = "https://api.weather-ai.co";

// 3. Document Elements Cache
const DOM = {
  tabItems: document.querySelectorAll(".nav-item"),
  tabViews: document.querySelectorAll(".tab-view"),
  presetSelector: document.getElementById("location-preset"),
  btnGps: document.getElementById("btn-gps"),
  apiKeyInput: document.getElementById("api-key-input"),
  btnSaveKey: document.getElementById("btn-save-key"),
  modeText: document.getElementById("mode-text"),
  modeIndicator: document.getElementById("mode-indicator"),
  
  // Dashboard fields
  lastUpdatedText: document.getElementById("last-updated-text"),
  valTemp: document.getElementById("val-temp"),
  valHumidity: document.getElementById("val-humidity"),
  valWind: document.getElementById("val-wind"),
  valUv: document.getElementById("val-uv"),
  aiSummaryBody: document.getElementById("ai-summary-body"),
  aiInsightsGrid: document.getElementById("ai-insights-grid"),
  btnRefresh: document.getElementById("btn-refresh"),
  
  // Forecast fields
  daysForecastList: document.getElementById("days-forecast-list"),
  
  // Forestry fields
  dropzone: document.getElementById("image-dropzone"),
  fileUploaderInput: document.getElementById("file-uploader-input"),
  btnBrowseFile: document.getElementById("btn-browse-file"),
  dropzoneDefault: document.getElementById("dropzone-default"),
  dropzonePreview: document.getElementById("dropzone-preview"),
  imageUploadPreview: document.getElementById("image-upload-preview"),
  selectedFileName: document.getElementById("selected-file-name"),
  btnClearImage: document.getElementById("btn-clear-image"),
  btnLoadSample: document.getElementById("btn-load-sample"),
  btnAnalyzeForest: document.getElementById("btn-analyze-forest"),
  uploadProgressWrap: document.getElementById("upload-progress-wrap"),
  uploadProgressFill: document.getElementById("upload-progress-fill"),
  uploadProgressStatus: document.getElementById("upload-progress-status"),
  forestryResultsCard: document.getElementById("forestry-results-card"),
  analysisTimestamp: document.getElementById("analysis-timestamp"),
  
  // Image comparison slider
  treeUnderlayImg: document.getElementById("tree-underlay-img"),
  treeOverlayImg: document.getElementById("tree-overlay-img"),
  splitSliderBar: document.getElementById("split-slider-bar"),
  splitSliderInput: document.getElementById("split-slider-input"),
  
  // Forestry gauge counters
  gaugeHealthyFill: document.getElementById("gauge-healthy-fill"),
  gaugeHealthyVal: document.getElementById("gauge-healthy-val"),
  gaugeWarningFill: document.getElementById("gauge-warning-fill"),
  gaugeWarningVal: document.getElementById("gauge-warning-val"),
  gaugeDangerFill: document.getElementById("gauge-danger-fill"),
  gaugeDangerVal: document.getElementById("gauge-danger-val"),
  resTotalTrees: document.getElementById("res-total-trees"),
  resCanopy: document.getElementById("res-canopy"),
  resDensity: document.getElementById("res-density"),
  resConfidence: document.getElementById("res-confidence"),
  resObservationsList: document.getElementById("res-observations-list"),
  
  // Settings & quota fields
  settingsKeyInput: document.getElementById("settings-key-input"),
  settingsUnits: document.getElementById("settings-units"),
  btnSaveSettings: document.getElementById("btn-save-settings"),
  btnResetDemo: document.getElementById("btn-reset-demo"),
  quotaPlanBadge: document.getElementById("quota-plan-badge"),
  ringApiFill: document.getElementById("ring-api-fill"),
  ringApiPct: document.getElementById("ring-api-pct"),
  ringApiCaption: document.getElementById("ring-api-caption"),
  ringTreesFill: document.getElementById("ring-trees-fill"),
  ringTreesPct: document.getElementById("ring-trees-pct"),
  ringTreesCaption: document.getElementById("ring-trees-caption"),
  debugJsonPre: document.getElementById("debug-json-pre"),
  btnCopyDebugJson: document.getElementById("btn-copy-debug-json")
};

// 4. Initialisation
document.addEventListener("DOMContentLoaded", () => {
  // Setup API key initial state
  if (STATE.apiKey) {
    DOM.apiKeyInput.value = STATE.apiKey;
    DOM.settingsKeyInput.value = STATE.apiKey;
    STATE.isLive = true;
    updateModeBadge(true);
  } else {
    updateModeBadge(false);
  }
  
  // Add listeners
  setupEventListeners();
  
  // Render Preset data
  loadPresetData(STATE.selectedPreset);
  
  // Run quota ring animations
  updateQuotaRings();
});

// Update indicators for Live/Demo Mode
function updateModeBadge(isLive) {
  STATE.isLive = isLive;
  if (isLive) {
    DOM.modeText.textContent = "Live Mode";
    DOM.modeIndicator.className = "badge-indicator live";
    DOM.quotaPlanBadge.textContent = "PRO PLAN (LIVE)";
    DOM.quotaPlanBadge.style.color = "var(--teal)";
    DOM.quotaPlanBadge.style.borderColor = "rgba(45, 212, 191, 0.3)";
    DOM.quotaPlanBadge.style.background = "rgba(45, 212, 191, 0.08)";
  } else {
    DOM.modeText.textContent = "Demo Mode";
    DOM.modeIndicator.className = "badge-indicator";
    DOM.quotaPlanBadge.textContent = "FREE PLAN (DEMO)";
    DOM.quotaPlanBadge.style.color = "var(--amber)";
    DOM.quotaPlanBadge.style.borderColor = "rgba(245, 158, 11, 0.3)";
    DOM.quotaPlanBadge.style.background = "rgba(245, 158, 11, 0.08)";
  }
}

// 5. Event Listeners Config
function setupEventListeners() {
  // Tab switching
  DOM.tabItems.forEach(item => {
    item.addEventListener("click", () => {
      const targetTab = item.getAttribute("data-tab");
      switchTab(targetTab);
    });
  });
  
  // Preset selector
  DOM.presetSelector.addEventListener("change", (e) => {
    const val = e.target.value;
    if (val !== "gps") {
      STATE.selectedPreset = val;
      loadPresetData(val);
    }
  });
  
  // GPS Location Trigger
  DOM.btnGps.addEventListener("click", () => {
    if (!STATE.isLive) {
      alert("Live Mode required. Please enter a valid WeatherAI API key first to use GPS location detection.");
      return;
    }
    
    if (navigator.geolocation) {
      DOM.btnGps.innerHTML = `<i class="spinner-small" style="display:inline-block; width:12px; height:12px; border:2px solid; border-top-color:transparent; border-radius:50%; animation:rotate 0.8s linear infinite;"></i>`;
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          DOM.btnGps.innerHTML = `<i data-lucide="navigation" style="width: 14px;"></i>`;
          lucide.createIcons();
          const lat = position.coords.latitude.toFixed(4);
          const lon = position.coords.longitude.toFixed(4);
          
          // Add temporary select option for detected location
          const option = document.createElement("option");
          option.value = "gps";
          option.text = `GPS Detect (${lat}, ${lon})`;
          DOM.presetSelector.add(option);
          DOM.presetSelector.value = "gps";
          
          await fetchLiveWeatherData(lat, lon);
        },
        (error) => {
          DOM.btnGps.innerHTML = `<i data-lucide="navigation" style="width: 14px;"></i>`;
          lucide.createIcons();
          alert(`GPS geolocation failed: ${error.message}`);
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  });
  
  // Save API Key
  DOM.btnSaveKey.addEventListener("click", () => {
    const key = DOM.apiKeyInput.value.trim();
    saveApiKey(key);
  });
  
  DOM.btnSaveSettings.addEventListener("click", () => {
    const key = DOM.settingsKeyInput.value.trim();
    const unit = DOM.settingsUnits.value;
    STATE.units = unit;
    saveApiKey(key);
    loadPresetData(STATE.selectedPreset);
    alert("Configuration parameters applied successfully.");
  });
  
  // Reset key and demo
  DOM.btnResetDemo.addEventListener("click", () => {
    DOM.apiKeyInput.value = "";
    DOM.settingsKeyInput.value = "";
    localStorage.removeItem("wai_key");
    STATE.apiKey = "";
    updateModeBadge(false);
    loadPresetData(STATE.selectedPreset);
    alert("Successfully returned to Demo Mode (API key removed).");
  });
  
  // Copy Debug JSON
  DOM.btnCopyDebugJson.addEventListener("click", () => {
    const code = DOM.debugJsonPre.textContent;
    navigator.clipboard.writeText(code).then(() => {
      const orig = DOM.btnCopyDebugJson.innerHTML;
      DOM.btnCopyDebugJson.innerHTML = `<i data-lucide="check" style="width:12px; margin-right:4px;"></i><span>Copied!</span>`;
      lucide.createIcons();
      setTimeout(() => {
        DOM.btnCopyDebugJson.innerHTML = orig;
        lucide.createIcons();
      }, 1500);
    });
  });
  
  // Refresh weather
  DOM.btnRefresh.addEventListener("click", () => {
    if (STATE.isLive) {
      if (DOM.presetSelector.value === "gps") {
        const option = DOM.presetSelector.options[DOM.presetSelector.selectedIndex];
        const coords = option.text.match(/-?\d+\.\d+/g);
        if (coords && coords.length === 2) {
          fetchLiveWeatherData(coords[0], coords[1]);
          return;
        }
      }
      const coords = MOCK_DATA[STATE.selectedPreset];
      fetchLiveWeatherData(coords.lat, coords.lon);
    } else {
      // Refresh simulation loader
      DOM.btnRefresh.disabled = true;
      DOM.btnRefresh.innerHTML = `<i data-lucide="refresh-cw" class="spinner" style="width:14px; margin-right:6px;"></i><span>Syncing...</span>`;
      lucide.createIcons();
      setTimeout(() => {
        loadPresetData(STATE.selectedPreset);
        DOM.btnRefresh.disabled = false;
        DOM.btnRefresh.innerHTML = `<i data-lucide="refresh-cw" style="width:14px; margin-right:6px;"></i><span>Refresh Data</span>`;
        lucide.createIcons();
      }, 800);
    }
  });
  
  // Image comparison slider listener
  DOM.splitSliderInput.addEventListener("input", (e) => {
    const val = e.target.value;
    DOM.splitSliderBar.parentNode.style.setProperty("--slider-pos", `${val}%`);
  });
  
  // File upload click triggers
  DOM.btnBrowseFile.addEventListener("click", () => DOM.fileUploaderInput.click());
  DOM.dropzone.addEventListener("click", (e) => {
    // Prevent double triggers when clicking browse button inside dropzone
    if (e.target !== DOM.btnBrowseFile) {
      DOM.fileUploaderInput.click();
    }
  });
  
  // Drag & drop logic
  DOM.dropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    DOM.dropzone.style.borderColor = "var(--teal)";
  });
  DOM.dropzone.addEventListener("dragleave", () => {
    DOM.dropzone.style.borderColor = "var(--border-normal)";
  });
  DOM.dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    DOM.dropzone.style.borderColor = "var(--border-normal)";
    if (e.dataTransfer.files.length) {
      handleImageSelection(e.dataTransfer.files[0]);
    }
  });
  
  // Input file selection
  DOM.fileUploaderInput.addEventListener("change", (e) => {
    if (e.target.files.length) {
      handleImageSelection(e.target.files[0]);
    }
  });
  
  // Clear image uploader
  DOM.btnClearImage.addEventListener("click", (e) => {
    e.stopPropagation();
    clearImageUpload();
  });
  
  // Use sample farm photo
  DOM.btnLoadSample.addEventListener("click", () => {
    loadSampleForestryImage();
  });
  
  // Analyze farm image
  DOM.btnAnalyzeForest.addEventListener("click", () => {
    runForestryAnalysis();
  });
}

// Save Key helper
function saveApiKey(key) {
  if (key) {
    localStorage.setItem("wai_key", key);
    STATE.apiKey = key;
    DOM.apiKeyInput.value = key;
    DOM.settingsKeyInput.value = key;
    updateModeBadge(true);
    // Refresh weather details with live API
    const coords = MOCK_DATA[STATE.selectedPreset];
    fetchLiveWeatherData(coords.lat, coords.lon);
    fetchLiveUsage();
  } else {
    alert("Please enter a non-empty token prefix `wai_`.");
  }
}

// 6. Tab switching helper
function switchTab(tabId) {
  STATE.activeTab = tabId;
  DOM.tabItems.forEach(item => {
    item.classList.toggle("active", item.getAttribute("data-tab") === tabId);
  });
  DOM.tabViews.forEach(view => {
    view.classList.toggle("active", view.id === tabId);
  });
  
  // Special action: render chart if switching to forecast tab
  if (tabId === "tab-forecast") {
    // Give browser brief layout render frame before plotting
    setTimeout(() => {
      const data = STATE.isLive ? STATE.activeLiveWeatherData : MOCK_DATA[STATE.selectedPreset];
      if (data) {
        renderForecastChart(data.hourly);
      }
    }, 50);
  }
  lucide.createIcons();
}

// 7. Load Weather Preset Data (Demo Mode)
function loadPresetData(presetKey) {
  const data = MOCK_DATA[presetKey];
  if (!data) return;
  
  // Update state values if imperial toggle active
  const tempVal = STATE.units === "imperial" ? (data.current.temp * 1.8 + 32).toFixed(1) + "°F" : data.current.temp + "°C";
  const windVal = STATE.units === "imperial" ? (data.current.wind_speed * 0.621371).toFixed(1) + " mph" : data.current.wind_speed + " km/h";
  
  DOM.valTemp.textContent = tempVal;
  DOM.valHumidity.textContent = data.current.humidity + "%";
  DOM.valWind.textContent = windVal;
  DOM.valUv.textContent = data.current.uv;
  DOM.lastUpdatedText.textContent = `Displaying simulated agronomic report based on ${data.name} parameters.`;
  
  // AI summary
  DOM.aiSummaryBody.textContent = data.ai_summary;
  
  // Bullet items
  DOM.aiInsightsGrid.innerHTML = data.ai_insights.map(item => `
    <div class="ai-bullet ${item.warning ? 'warning' : ''}">
      <i data-lucide="${item.icon}"></i>
      <span>${item.text}</span>
    </div>
  `).join("");
  
  // Populate Daily list
  DOM.daysForecastList.innerHTML = data.daily.map(day => {
    const icon = day.icon === "sun" ? "sun" : (day.icon === "cloud" ? "cloud" : (day.icon === "cloud-rain" ? "cloud-rain" : "cloud-drizzle"));
    const high = STATE.units === "imperial" ? (day.temp_high * 1.8 + 32).toFixed(0) : day.temp_high.toFixed(0);
    const low = STATE.units === "imperial" ? (day.temp_low * 1.8 + 32).toFixed(0) : day.temp_low.toFixed(0);
    return `
      <div class="day-row">
        <span class="day-name">${day.day}</span>
        <div class="day-icon"><i data-lucide="${icon}"></i></div>
        <div class="day-bar-wrap">
          <div class="day-bar" style="width: ${day.precip_pct}%;"></div>
        </div>
        <div class="day-temp-bounds">
          <span class="day-temp-high">${high}°</span>
          <span class="day-temp-low">${low}°</span>
        </div>
      </div>
    `;
  }).join("");
  
  // JSON Debug block
  DOM.debugJsonPre.textContent = JSON.stringify({
    info: "Aggregated WeatherAI datasets",
    location: data.name,
    coords: { lat: data.lat, lon: data.lon },
    api_endpoint: `/v1/weather?lat=${data.lat}&lon=${data.lon}`,
    payload: {
      current: data.current,
      forecast_days: data.daily,
      ai_summary: data.ai_summary
    }
  }, null, 2);
  
  // If user is currently looking at Forecast tab, refresh the chart
  if (STATE.activeTab === "tab-forecast") {
    renderForecastChart(data.hourly);
  }
  
  lucide.createIcons();
}

// 8. Live Weather Data Request
async function fetchLiveWeatherData(lat, lon) {
  try {
    DOM.lastUpdatedText.textContent = "Querying live WeatherAI endpoint...";
    DOM.btnRefresh.disabled = true;
    
    const url = `${API_BASE}/v1/weather?lat=${lat}&lon=${lon}&days=7&units=${STATE.units}&ai=true`;
    const response = await fetch(url, {
      headers: {
        "Authorization": `Bearer ${STATE.apiKey}`
      }
    });
    
    const json = await response.json();
    DOM.debugJsonPre.textContent = JSON.stringify(json, null, 2);
    
    if (!response.ok) {
      throw new Error(json.error || `HTTP error ${response.status}: ${response.statusText}`);
    }
    
    // Process response and update UI
    // WeatherAI schema maps to: current, hourly, daily, ai_summary
    STATE.activeLiveWeatherData = {
      name: json.location ? `${json.location.city}, ${json.location.country}` : `Location (${lat}, ${lon})`,
      current: {
        temp: json.current.temp,
        feels_like: json.current.feels_like,
        humidity: json.current.humidity,
        wind_speed: json.current.wind_speed,
        uv: json.current.uv,
        pressure: json.current.pressure,
        weather_desc: json.current.weather_desc || "Clear skies"
      },
      hourly: {
        labels: json.hourly.map(h => h.time),
        temp: json.hourly.map(h => h.temp),
        precip: json.hourly.map(h => h.precip_prob ?? 0)
      },
      daily: json.daily.map(d => ({
        day: d.day,
        temp_high: d.temp_high,
        temp_low: d.temp_low,
        icon: d.precip_pct > 50 ? "cloud-rain" : (d.precip_pct > 20 ? "cloud" : "sun"),
        precip_pct: d.precip_pct
      })),
      ai_summary: json.ai_summary || "Live weather details fetched successfully. Crop conditions are normal.",
      ai_insights: json.ai_insights || [
        { text: "Soil conditions: Stable", icon: "check-circle" },
        { text: "Crop weather indices checked.", icon: "info" }
      ]
    };
    
    // Render
    const data = STATE.activeLiveWeatherData;
    const tempVal = data.current.temp + (STATE.units === "imperial" ? "°F" : "°C");
    const windVal = data.current.wind_speed + (STATE.units === "imperial" ? " mph" : " km/h");
    
    DOM.valTemp.textContent = tempVal;
    DOM.valHumidity.textContent = data.current.humidity + "%";
    DOM.valWind.textContent = windVal;
    DOM.valUv.textContent = data.current.uv;
    DOM.lastUpdatedText.textContent = `Live report for ${data.name}. Lat: ${lat}, Lon: ${lon}.`;
    DOM.aiSummaryBody.textContent = data.ai_summary;
    
    DOM.aiInsightsGrid.innerHTML = data.ai_insights.map(item => `
      <div class="ai-bullet ${item.warning ? 'warning' : ''}">
        <i data-lucide="${item.icon || 'check-circle'}"></i>
        <span>${item.text}</span>
      </div>
    `).join("");
    
    DOM.daysForecastList.innerHTML = data.daily.map(day => `
      <div class="day-row">
        <span class="day-name">${day.day}</span>
        <div class="day-icon"><i data-lucide="${day.icon}"></i></div>
        <div class="day-bar-wrap">
          <div class="day-bar" style="width: ${day.precip_pct}%;"></div>
        </div>
        <div class="day-temp-bounds">
          <span class="day-temp-high">${day.temp_high.toFixed(0)}°</span>
          <span class="day-temp-low">${day.temp_low.toFixed(0)}°</span>
        </div>
      </div>
    `).join("");
    
    if (STATE.activeTab === "tab-forecast") {
      renderForecastChart(data.hourly);
    }
    
    lucide.createIcons();
    
  } catch (err) {
    console.error("WeatherAI Live Fetch Error:", err);
    DOM.lastUpdatedText.textContent = `Failed to get live weather data. Error: ${err.message}`;
    alert(`WeatherAI API Request failed.\n\nMessage: ${err.message}\n\nFalling back to high-fidelity simulated database for selected location.`);
    
    // Fall back to preset mockup for visual integrity
    loadPresetData(STATE.selectedPreset);
  } finally {
    DOM.btnRefresh.disabled = false;
  }
}

// 9. Chart.js Render
function renderForecastChart(hourlyData) {
  const ctx = document.getElementById("forecastChart").getContext("2d");
  
  // Clear previous instance
  if (STATE.chartInstance) {
    STATE.chartInstance.destroy();
  }
  
  // Generate visual gradients
  const tempGrad = ctx.createLinearGradient(0, 0, 0, 260);
  tempGrad.addColorStop(0, "rgba(45, 212, 191, 0.4)");
  tempGrad.addColorStop(1, "rgba(45, 212, 191, 0.0)");
  
  const precipGrad = ctx.createLinearGradient(0, 0, 0, 260);
  precipGrad.addColorStop(0, "rgba(56, 189, 248, 0.5)");
  precipGrad.addColorStop(1, "rgba(56, 189, 248, 0.05)");
  
  // Custom double Y-axis chart configurations
  STATE.chartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels: hourlyData.labels,
      datasets: [
        {
          label: `Temp (${STATE.units === 'imperial' ? '°F' : '°C'})`,
          data: STATE.units === 'imperial' ? hourlyData.temp.map(t => parseFloat((t * 1.8 + 32).toFixed(1))) : hourlyData.temp,
          borderColor: "#2dd4bf",
          borderWidth: 3,
          backgroundColor: tempGrad,
          fill: true,
          tension: 0.4,
          yAxisID: "y-temp",
          pointBackgroundColor: "#2dd4bf",
          pointHoverRadius: 6
        },
        {
          label: "Precipitation %",
          data: hourlyData.precip,
          type: "bar",
          backgroundColor: precipGrad,
          borderColor: "rgba(56, 189, 248, 0.4)",
          borderWidth: 1,
          borderRadius: 4,
          yAxisID: "y-precip",
          barThickness: 16
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: "#94a3b8",
            font: { family: "'Plus Jakarta Sans', sans-serif", weight: 600 }
          }
        },
        tooltip: {
          padding: 12,
          backgroundColor: "rgba(10, 18, 35, 0.95)",
          titleFont: { family: "'JetBrains Mono', monospace" },
          bodyFont: { family: "'Inter', sans-serif" },
          borderColor: "rgba(45, 212, 191, 0.2)",
          borderWidth: 1
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: "#64748b", font: { family: "'JetBrains Mono', monospace" } }
        },
        "y-temp": {
          type: "linear",
          position: "left",
          grid: { color: "rgba(255, 255, 255, 0.03)" },
          ticks: { color: "#2dd4bf", font: { family: "'JetBrains Mono', monospace" } },
          title: { display: true, text: "Temperature", color: "#2dd4bf", font: { weight: 600 } }
        },
        "y-precip": {
          type: "linear",
          position: "right",
          grid: { display: false },
          min: 0,
          max: 100,
          ticks: { color: "#38bdf8", font: { family: "'JetBrains Mono', monospace" } },
          title: { display: true, text: "Rain Probability (%)", color: "#38bdf8", font: { weight: 600 } }
        }
      }
    }
  });
}

// 10. Forestry Image Handlers
function handleImageSelection(file) {
  if (!file.type.match("image.*")) {
    alert("Please select a valid image file format (JPEG, PNG, WEBP).");
    return;
  }
  
  STATE.uploadedImage = file;
  DOM.selectedFileName.textContent = `${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`;
  
  // Render visual preview
  const reader = new FileReader();
  reader.onload = (e) => {
    DOM.imageUploadPreview.src = e.target.result;
    DOM.dropzoneDefault.style.display = "none";
    DOM.dropzonePreview.style.display = "flex";
  };
  reader.readAsDataURL(file);
}

function clearImageUpload() {
  STATE.uploadedImage = null;
  DOM.fileUploaderInput.value = "";
  DOM.dropzoneDefault.style.display = "block";
  DOM.dropzonePreview.style.display = "none";
}

function loadSampleForestryImage() {
  // Use our generated farm aerial PNG as preview
  DOM.imageUploadPreview.src = "assets/farm_aerial.png";
  DOM.selectedFileName.textContent = "farm_aerial_drone.png (3.42 MB)";
  DOM.dropzoneDefault.style.display = "none";
  DOM.dropzonePreview.style.display = "flex";
  
  // Set parameters
  document.getElementById("param-farmer").value = "F-4401";
  document.getElementById("param-county").value = "Bomet";
  document.getElementById("param-acres").value = "2.5";
  document.getElementById("param-location").value = "-1.2921, 36.8219";
  document.getElementById("param-notes").value = "Tea farm drone analysis demo.";
  
  STATE.uploadedImage = "sample";
}

// Simulate Forestry analysis execution (Demo Mode)
function runForestryAnalysis() {
  if (!STATE.uploadedImage) {
    alert("Please upload a farm photo or select 'Use Sample Farm Image' first.");
    return;
  }
  
  // Reset results cards
  DOM.forestryResultsCard.style.opacity = "0.5";
  DOM.forestryResultsCard.style.pointerEvents = "none";
  DOM.uploadProgressWrap.style.display = "block";
  DOM.uploadProgressStatus.style.display = "block";
  DOM.btnAnalyzeForest.disabled = true;
  
  if (STATE.isLive && STATE.uploadedImage !== "sample") {
    // RUN REAL API REQUEST
    executeLiveForestryAnalyze();
  } else {
    // RUN SIMULATED LOADER
    let progress = 0;
    const stages = [
      { max: 25, text: "Uploading farm image..." },
      { max: 50, text: "Running CV tree crown segmentation..." },
      { max: 80, text: "Evaluating NDVI canopy health indexes..." },
      { max: 100, text: "Generating Gemini agronomic summaries..." }
    ];
    
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 8 + 3);
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        // Finalize
        DOM.uploadProgressFill.style.width = "100%";
        DOM.uploadProgressStatus.textContent = "Complete!";
        
        setTimeout(() => {
          DOM.uploadProgressWrap.style.display = "none";
          DOM.uploadProgressStatus.style.display = "none";
          DOM.btnAnalyzeForest.disabled = false;
          
          displayForestryResults(MOCK_DATA[STATE.selectedPreset].forestry);
        }, 500);
      } else {
        DOM.uploadProgressFill.style.width = `${progress}%`;
        const currentStage = stages.find(s => progress <= s.max) || stages[stages.length - 1];
        DOM.uploadProgressStatus.textContent = `${currentStage.text} (${progress}%)`;
      }
    }, 120);
  }
}

// Live Tree crown analysis API call
async function executeLiveForestryAnalyze() {
  try {
    DOM.uploadProgressFill.style.width = "10%";
    DOM.uploadProgressStatus.textContent = "Packing form datasets (10%)...";
    
    const fd = new FormData();
    fd.append("image", STATE.uploadedImage);
    fd.append("farmerId", document.getElementById("param-farmer").value);
    fd.append("county", document.getElementById("param-county").value);
    fd.append("landAcres", document.getElementById("param-acres").value);
    fd.append("location", document.getElementById("param-location").value);
    fd.append("notes", document.getElementById("param-notes").value);
    
    DOM.uploadProgressFill.style.width = "40%";
    DOM.uploadProgressStatus.textContent = "Sending multipart payload to WeatherAI (40%)...";
    
    const response = await fetch(`${API_BASE}/v1/trees/analyze`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${STATE.apiKey}`
      },
      body: fd
    });
    
    DOM.uploadProgressFill.style.width = "80%";
    DOM.uploadProgressStatus.textContent = "Reading model annotations (80%)...";
    
    const json = await response.json();
    DOM.debugJsonPre.textContent = JSON.stringify(json, null, 2);
    
    if (!response.ok) {
      throw new Error(json.error || `Server error ${response.status}: ${response.statusText}`);
    }
    
    DOM.uploadProgressFill.style.width = "100%";
    DOM.uploadProgressStatus.textContent = "Success (100%)";
    
    setTimeout(() => {
      DOM.uploadProgressWrap.style.display = "none";
      DOM.uploadProgressStatus.style.display = "none";
      DOM.btnAnalyzeForest.disabled = false;
      
      // Adapt live response variables to match local UI structure
      const adaptedResult = {
        total_trees: json.total_tree_count,
        health: {
          healthy: Math.round((json.tree_health.healthy / json.total_tree_count) * 100),
          care: Math.round((json.tree_health.needs_care / json.total_tree_count) * 100),
          replace: Math.round((json.tree_health.needs_replacement / json.total_tree_count) * 100)
        },
        counts: {
          healthy: json.tree_health.healthy,
          care: json.tree_health.needs_care,
          replace: json.tree_health.needs_replacement
        },
        canopy: json.canopy_coverage_pct,
        density: json.tree_density_per_acre,
        confidence: Math.round(json.confidence_score * 100),
        observations: json.observations || ["Analysis audit successful."],
        recommendations: json.recommendations || ["No urgent alerts required."],
        underlay: json.original_image_url || "assets/farm_aerial.png",
        overlay: json.overlay_image_url || "assets/farm_aerial_annotated.png"
      };
      
      displayForestryResults(adaptedResult);
      fetchLiveUsage(); // Refresh live remaining counters
    }, 400);
    
  } catch (err) {
    console.error("Forestry Live Error:", err);
    DOM.uploadProgressWrap.style.display = "none";
    DOM.uploadProgressStatus.style.display = "none";
    DOM.btnAnalyzeForest.disabled = false;
    
    alert(`Forestry AI Request failed.\n\nError: ${err.message}\n\nFalling back to local demo outputs for location.`);
    
    // Fall back to preset mock data for representation
    displayForestryResults(MOCK_DATA[STATE.selectedPreset].forestry);
  }
}

// Render Forestry analysis metrics in UI
function displayForestryResults(forestryData) {
  STATE.activeForestryData = forestryData;
  
  // Unlock Results Panel
  DOM.forestryResultsCard.style.opacity = "1";
  DOM.forestryResultsCard.style.pointerEvents = "auto";
  
  // Update timestamp
  const now = new Date();
  DOM.analysisTimestamp.textContent = `Analyzed: ${now.toLocaleTimeString()}`;
  
  // Set slider images
  DOM.treeUnderlayImg.src = forestryData.underlay;
  DOM.treeOverlayImg.src = forestryData.overlay;
  
  // Reset slider position in center
  DOM.splitSliderInput.value = 50;
  DOM.splitSliderBar.parentNode.style.setProperty("--slider-pos", "50%");
  
  // Set metrics text
  DOM.resTotalTrees.textContent = forestryData.total_trees;
  DOM.resCanopy.textContent = `${forestryData.canopy}%`;
  DOM.resDensity.textContent = forestryData.density;
  DOM.resConfidence.textContent = `${forestryData.confidence}%`;
  
  // Animate Gauge percentages (Healthy / Care / Replace)
  animateCircularGauge(DOM.gaugeHealthyFill, DOM.gaugeHealthyVal, forestryData.health.healthy, forestryData.counts.healthy);
  animateCircularGauge(DOM.gaugeWarningFill, DOM.gaugeWarningVal, forestryData.health.care, forestryData.counts.care);
  animateCircularGauge(DOM.gaugeDangerFill, DOM.gaugeDangerVal, forestryData.health.replace, forestryData.counts.replace);
  
  // Populate Observations lists
  const obsHTML = [
    ...forestryData.observations.map(o => `<li><i data-lucide="zoom-in" style="width:14px; margin-right:6px; color:var(--cyber-blue); vertical-align:middle;"></i>${o}</li>`),
    ...forestryData.recommendations.map(r => `<li><i data-lucide="check-circle-2" style="width:14px; margin-right:6px; color:var(--emerald); vertical-align:middle;"></i><strong>Recommendation:</strong> ${r}</li>`)
  ].join("");
  DOM.resObservationsList.innerHTML = obsHTML;
  lucide.createIcons();
}

// 11. Circular Progress Gauge calculations
function animateCircularGauge(svgFillEl, textEl, percentage, rawCount) {
  // R=34, circumference=213.6
  const circ = 213.6;
  const offset = circ - (percentage / 100) * circ;
  
  // Trigger layout draw to start transition
  svgFillEl.style.strokeDashoffset = circ;
  setTimeout(() => {
    svgFillEl.style.strokeDashoffset = offset;
    textEl.textContent = rawCount;
  }, 100);
}

// Fetch Live API quotas
async function fetchLiveUsage() {
  if (!STATE.isLive) return;
  
  try {
    const usageResponse = await fetch(`${API_BASE}/v1/usage`, {
      headers: { "Authorization": `Bearer ${STATE.apiKey}` }
    });
    const usageJson = await usageResponse.json();
    
    const quotaResponse = await fetch(`${API_BASE}/v1/trees/quota`, {
      headers: { "Authorization": `Bearer ${STATE.apiKey}` }
    });
    const quotaJson = await quotaResponse.json();
    
    STATE.apiUsage = {
      used: usageJson.used || 0,
      limit: usageJson.limit || 1000
    };
    STATE.treeQuota = {
      used: quotaJson.used || 0,
      limit: quotaJson.limit || 100
    };
    
    updateQuotaRings();
  } catch (err) {
    console.error("Quota Fetch error:", err);
  }
}

// Update settings page rings
function updateQuotaRings() {
  // API weather calls ring
  // R=52, circumference=326.7
  const apiPct = Math.min(Math.round((STATE.apiUsage.used / STATE.apiUsage.limit) * 100), 100);
  const apiOffset = 326.7 - (apiPct / 100) * 326.7;
  
  DOM.ringApiFill.style.strokeDashoffset = 326.7;
  setTimeout(() => {
    DOM.ringApiFill.style.strokeDashoffset = apiOffset;
    DOM.ringApiPct.textContent = `${apiPct}%`;
    DOM.ringApiCaption.textContent = `${STATE.apiUsage.used.toLocaleString()} / ${STATE.apiUsage.limit.toLocaleString()}`;
  }, 100);
  
  // Forestry trees calls ring
  const treesPct = Math.min(Math.round((STATE.treeQuota.used / STATE.treeQuota.limit) * 100), 100);
  const treesOffset = 326.7 - (treesPct / 100) * 326.7;
  
  DOM.ringTreesFill.style.strokeDashoffset = 326.7;
  setTimeout(() => {
    DOM.ringTreesFill.style.strokeDashoffset = treesOffset;
    DOM.ringTreesPct.textContent = `${treesPct}%`;
    DOM.ringTreesCaption.textContent = `${STATE.treeQuota.used.toLocaleString()} / ${STATE.treeQuota.limit.toLocaleString()}`;
  }, 100);
}
