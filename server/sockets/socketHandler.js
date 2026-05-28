const fs = require('fs');
const path = require('path');

const { simulateTick } = require('../utils/dataGenerator');
const SensorReading = require('../models/SensorReading');
const Alert = require('../models/Alert');

const SIMULATION_INTERVAL = parseInt(process.env.SIMULATION_INTERVAL, 10) || 3000;

/**
 * Read the flat-file data store synchronously and return the current reading
 * for the requested location key, or null if it does not exist.
 *
 * @param {string} locationKey - e.g. "classroom_101"
 * @returns {Object|null}
 */
const getSnapshotForLocation = (locationKey) => {
  try {
    const dataPath = path.resolve(
      process.env.DATA_FILE_PATH || './data/data.json'
    );
    const raw = fs.readFileSync(dataPath, 'utf8');
    const store = JSON.parse(raw);
    return store.locations[locationKey]?.current || null;
  } catch (err) {
    console.error(`getSnapshotForLocation error (${locationKey}): ${err.message}`);
    return null;
  }
};

/**
 * Core simulation tick — called on every SIMULATION_INTERVAL.
 * Generates new readings for all 5 locations, persists them to MongoDB,
 * broadcasts sensor_update to subscribers, and saves + broadcasts alerts.
 *
 * @param {import('socket.io').Server} io
 */
const tick = async (io) => {
  try {
    const { readings, alerts } = simulateTick();

    // ── Persist all readings in one bulk write ──────────────────────────────
    const readingsArray = Object.values(readings).map((r) => ({ ...r }));
    try {
      await SensorReading.insertMany(readingsArray, { ordered: false });
    } catch (dbErr) {
      // ordered:false means partial success is fine; log non-trivial errors
      if (dbErr.code !== 11000) {
        console.error(`SensorReading.insertMany error: ${dbErr.message}`);
      }
    }

    // ── Broadcast each location's reading to its room ──────────────────────
    for (const locationKey of Object.keys(readings)) {
      io.to(locationKey).emit('sensor_update', {
        location: locationKey,
        readings: readings[locationKey],
        timestamp: new Date().toISOString(),
      });
    }

    // ── Persist and broadcast each alert individually ──────────────────────
    for (const alertObj of alerts) {
      try {
        const saved = await new Alert(alertObj).save();
        io.emit('new_alert', { alert: saved });
      } catch (alertErr) {
        console.error(
          `Alert.save error (${alertObj.parameterType} @ ${alertObj.location}): ${alertErr.message}`
        );
      }
    }
  } catch (err) {
    console.error(`simulateTick error: ${err.message}`);
  }
};

/**
 * Initialise the Socket.io server — registers connection handlers and starts
 * the simulation loop exactly once, independent of client count.
 *
 * @param {import('socket.io').Server} io
 */
const initSocket = (io) => {
  // ── Per-connection event registration ────────────────────────────────────
  io.on('connection', (socket) => {
    console.log(`Client connected: ${socket.id}`);

    // Confirm connection to the newly connected client only
    socket.emit('connection_ack', {
      status: 'connected',
      serverTime: new Date().toISOString(),
    });

    // Subscribe the socket to a location room
    socket.on('join_location', (data) => {
      if (data?.location) {
        socket.join(data.location);
        console.log(`Socket ${socket.id} joined room: ${data.location}`);
      }
    });

    // Unsubscribe the socket from a location room
    socket.on('leave_location', (data) => {
      if (data?.location) {
        socket.leave(data.location);
        console.log(`Socket ${socket.id} left room: ${data.location}`);
      }
    });

    // Immediately push the latest flat-file snapshot for one location
    socket.on('request_snapshot', (data) => {
      const locationKey = data?.location;
      const current = getSnapshotForLocation(locationKey);
      socket.emit('sensor_update', {
        location: locationKey,
        readings: current,
        timestamp: new Date().toISOString(),
      });
    });

    socket.on('disconnect', () => {
      console.log(`Client disconnected: ${socket.id}`);
    });
  });

  // ── Simulation loop — started once, lives for the server lifetime ─────────
  setInterval(() => tick(io), SIMULATION_INTERVAL);
  console.log(
    `AirSense simulation started — interval: ${SIMULATION_INTERVAL}ms`
  );
};

module.exports = { initSocket };
