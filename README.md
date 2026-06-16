# AgriShield AI — Premium WeatherAI Agronomic Dashboard

AgriShield AI is a premium, high-performance web dashboard built to integrate WeatherAI's core Developer APIs (Weather Forecasts, Gemini AI Summaries, and Tree/Forestry Canopy Image Analysis) into a single, cohesive, and visually stunning user interface.

It is designed specifically for crop managers, agricultural planners, and foresters to help them optimize spraying schedules, plan irrigation cycles, mitigate weather anomalies, and audit tree crown inventories via drone aerial photos.

---

## Key Features

1. **Unified Agronomic Weather Hub**
   - Renders real-time temperature, felt heat, UV indexes, humidity, and wind patterns.
   - Displays the **Gemini AI weather summaries** contextually tailored for agricultural guidance (spraying windows, fungal risks, frost buffers).
2. **Crop Weather Forecasts**
   - Displays a dual-axis interactive trend chart (using **Chart.js** with rich gradients) mapping 24-hour temperature curves alongside precipitation probability.
   - Generates a responsive 7-day crop weather outlook showing moisture bars and high/low thresholds.
3. **Forestry AI & Canopy Analyzer**
   - Features a custom **interactive drag-and-drop uploader** for aerial farm/drone photographs.
   - Features a **split-screen slider control** allowing real-time comparison between the original drone photo and the annotated machine learning overlay.
   - Audits forestry health breakdown (percentage and count circles of Healthy vs Stressed vs Dead standing crowns) and tracks canopy density metrics.
4. **Plan Usage Tracker & Debugger**
   - Displays remaining plan quota metrics (Weather calls limit and Forestry quota remaining) using animated circular progress rings.
   - Provides a live **Raw JSON API Debugger** showing the exact structure of request and response payloads, ensuring clear visibility for integration developers.
5. **Dual Operation Modes**
   - **Demo Mode**: Fully operational out-of-the-box using high-fidelity datasets representing three major micro-climatic zones: Nairobi (Tea plantation), Iowa (Corn Belt), and Almeria (Arid Greenhouses).
   - **Live Mode**: Input your `wai_...` API key in the top bar to immediately query the live `api.weather-ai.co` endpoints and detect current coordinates via GPS.

---

## System Architecture

AgriShield AI is built as a single-page web app using lightweight vanilla technologies for near-instant rendering speeds, responsive styling, and modular execution.

- **`index.html`**: Declares structural semantic layout elements, SVG gauges, and sidebar control tabs. Integrates CDN components for **Chart.js** (visual graphs), **Lucide Icons** (clean icons), and Google Fonts.
- **`style.css`**: Defines variable design tokens (using curated dark-space HSL color values), glassmorphic layouts, button neon states, responsive viewport flex-grids, uploader areas, and circular gauge dash-offset keyframes.
- **`app.js`**: Core state orchestrator. Manages preset datasets, triggers coordinates geo-detection, coordinates fetch parameters, updates dual line/bar charts, listens to slider handles, and handles file uploads.

---

## API Endpoints Integrated

- **`/v1/weather`**: Fetches weather forecasts and coordinates Gemini AI agricultural summaries.
- **`/v1/trees/analyze`**: Standard multipart/form-data upload parsing tree counts, density, canopy, and health stats.
- **`/v1/usage`**: Queries monthly REST API limits.
- **`/v1/trees/quota`**: Queries remaining monthly tree analysis quota.

---

## Setup & Running Locally

Since AgriShield AI is built using vanilla HTML5, CSS3, and JavaScript, it does not require complex build steps or compiler setups (no Webpack or Vite config files needed).

### Option 1: VS Code Live Server (Recommended)
1. Open the project folder in VS Code.
2. Click **Go Live** in the status bar (requires the *Live Server* extension).
3. The dashboard will open automatically in your browser at `http://127.0.0.1:5500`.

### Option 2: Command Line Web Server (e.g. Python, Node, Ruby)
Serve the directory from a terminal command:
```bash
# Python 3
python -m http.server 8000

# Node (npx)
npx serve .

# PHP
php -S localhost:8000
```
Open your browser and navigate to `http://localhost:8000` to interact with the project!
