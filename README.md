# 🌬️ AirSense — IoT-Based Smart Air Quality Monitoring System

AirSense is a state-of-the-art, premium full-stack IoT telemetry application designed to monitor indoor and laboratory air quality in real-time. It features a stunning glassmorphic UI, rich interactive animations, live threshold alerts, and analytics charts.

---

## ✨ Features

- **📺 Real-time Dashboard:** Gorgeous glassmorphic dashboards with hover-lifting cards, smooth navigation transitions, and custom animations.
- **🎨 Dynamic AQI Gauge:** Custom SVG-based semicircle AQI gauge powered by native color-glowing drop-shadow filters.
- **📈 Advanced Analytics:** Real-time interactive historical trends (1h, 6h, 24h, 7d) for AQI, Temperature, Humidity, CO₂, PM2.5, and PM10 using animated Recharts columns.
- **🚨 Instant Alerts:** Status-aware glowing alert cards (Teal for normal, Amber for warning, Red for danger) with click-down acknowledge action buttons.
- **🔌 Arduino Device Integration:** Inbuilt mock hardware page with a breathing circuit board LED status animation and email release notification input.
- **💾 Dual DB / Offline Modes:** Full Mongoose MongoDB data persistence. In the absence of a database, the server **automatically falls back to flat-file JSON storage (`data/data.json`)** to ensure 100% offline standalone execution.

---

## 🏗️ Project Architecture

```
air-quality/
├── client/          # React + Vite frontend
│   ├── src/
│   │   ├── components/  # Sleek UI widgets (Sidebar, Gauge, Cards, Charts)
│   │   ├── pages/       # Dashboard, Analytics, History, Alerts, Arduino
│   │   └── index.css    # Premium CSS design tokens & keyframes
│   └── vite.config.js
├── server/          # Node.js + Express + Socket.io backend
│   ├── controllers/ # Data query handlers with flat-file fallbacks
│   ├── sockets/     # WebSockets emitter & continuous IoT simulator
│   ├── models/      # Mongoose schemas (Readings, Alerts, Locations)
│   └── data/        # Flat-file database fallback
└── .gitignore       # Git repository filter rules
```

---

## 🚀 Local Quickstart

### 1. Prerequisites
- **Node.js** (v16.x or higher)
- **npm** (v8.x or higher)
- **MongoDB** (Optional. If MongoDB is not running locally, the application automatically runs in flat-file simulation mode).

### 2. Setup the Server
1. Navigate to the server folder:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/airsense
   CLIENT_URL=http://localhost:5173
   NODE_ENV=development
   SIMULATION_INTERVAL=3000
   DATA_FILE_PATH=./data/data.json
   ```
4. Start the server:
   ```bash
   node server.js
   ```

### 3. Setup the Client
1. Open a new terminal and navigate to the client folder:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file:
   ```env
   VITE_API_URL=/api
   VITE_SOCKET_URL=http://localhost:5000
   ```
4. Start the Vite development server:
   ```bash
   npm run dev
   ```

Open **`http://localhost:5173`** in your browser to view the running app!

---

## ☁️ Production Deployment

For complete details on how to deploy this application to the cloud, see our step-by-step deployment guide:

### Decoupled Strategy (Recommended)
1. **Database:** Host a free shared cluster on **MongoDB Atlas** and configure network access (`0.0.0.0/0`).
2. **Backend:** Deploy the `server` directory to **Render** or **Railway**. 
   - Set environment variable `MONGO_URI` to your Atlas Connection String.
   - Set `CLIENT_URL` to your frontend production URL.
3. **Frontend:** Deploy the `client` directory to **Vercel** or **Netlify**.
   - Create a production build of React.
   - Set env variable `VITE_API_URL` to `<your-backend-url>/api`.
   - Set env variable `VITE_SOCKET_URL` directly to `<your-backend-url>` to bypass local proxy sockets.
