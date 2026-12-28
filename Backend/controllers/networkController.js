import os from "os";

// Store initial server start time for network uptime calculation
const startTime = Date.now();

/**
 * Get Real-Time Network Health, Telemetry, and Diagnostics Data
 */
export const getNetworkHealth = (req, res) => {
  try {
    const clientIp = req.headers["x-forwarded-for"] || req.socket.remoteAddress || "127.0.0.1";
    const userAgent = req.headers["user-agent"] || "Unknown Client";
    const httpVersion = req.httpVersion || "1.1";

    const networkInterfaces = os.networkInterfaces();
    const systemMemory = {
      totalMB: Math.round(os.totalmem() / (1024 * 1024)),
      freeMB: Math.round(os.freemem() / (1024 * 1024)),
      usedMB: Math.round((os.totalmem() - os.freemem()) / (1024 * 1024)),
    };

    const io = req.app.get("io");
    const activeSockets = io ? io.engine.clientsCount : 0;

    res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
    res.setHeader("X-Network-Protocol", `HTTP/${httpVersion}`);

    res.status(200).json({
      success: true,
      timestamp: Date.now(),
      networkMetrics: {
        status: "ONLINE",
        clientIp,
        httpVersion: `HTTP/${httpVersion}`,
        secureConnection: req.secure || req.headers["x-forwarded-proto"] === "https",
        activeWebSockets: activeSockets,
        serverUptimeSeconds: Math.floor((Date.now() - startTime) / 1000),
        hostname: os.hostname(),
        platform: os.platform(),
        systemMemory,
        headerCount: Object.keys(req.headers).length,
        userAgent,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Network Telemetry Error: " + error.message,
    });
  }
};

/**
 * Ping / Pong RTT (Round Trip Time) Latency Probe
 */
export const pingNetwork = (req, res) => {
  res.status(200).json({
    success: true,
    message: "pong",
    serverTimestamp: Date.now(),
  });
};

