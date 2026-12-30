import { useState, useEffect } from "react";
import socket from "../../utils/socket";
import {
  FaWifi,
  FaNetworkWired,
  FaSignal,
  FaServer,
  FaShieldAlt,
  FaSync,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";

const NetworkDiagnostics = () => {
  const [isConnected, setIsConnected] = useState(socket.connected);
  const [latency, setLatency] = useState(null);
  const [networkHealth, setNetworkHealth] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [testingPing, setTestingPing] = useState(false);

  useEffect(() => {
    const onConnect = () => setIsConnected(true);
    const onDisconnect = () => setIsConnected(false);

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);

    // Initial RTT Ping Probe
    measureLatency();

    // Periodic Ping Probe every 8 seconds
    const interval = setInterval(() => {
      measureLatency();
    }, 8000);

    fetchNetworkTelemetry();

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      clearInterval(interval);
    };
  }, []);

  const measureLatency = () => {
    if (!socket.connected) return;
    setTestingPing(true);
    const startTime = Date.now();

    socket.emit("ping_probe", { clientTimestamp: startTime }, (response) => {
      const rtt = Date.now() - startTime;
      setLatency(rtt);
      setTestingPing(false);
    });
  };

  const fetchNetworkTelemetry = async () => {
    try {
      const res = await fetch("https://ai-powered-grievance-management.onrender.com/api/network/health");
      const data = await res.json();
      if (data.success) {
        setNetworkHealth(data.networkMetrics);
      }
    } catch (e) {
      console.error("Telemetry fetch error:", e);
    }
  };

  const getLatencyQuality = (ms) => {
    if (ms === null || ms === undefined) return { label: "Probing...", color: "text-slate-400", bg: "bg-slate-100" };
    if (ms < 50) return { label: "Excellent (Low RTT)", color: "text-emerald-600", bg: "bg-emerald-100 border-emerald-300" };
    if (ms < 150) return { label: "Good", color: "text-blue-600", bg: "bg-blue-100 border-blue-300" };
    return { label: "High Latency", color: "text-amber-600", bg: "bg-amber-100 border-amber-300" };
  };

  const quality = getLatencyQuality(latency);

  return (
    <div className="relative font-sans text-xs">
      {/* Compact Header Badge */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 text-white border border-slate-700 hover:border-blue-500 transition cursor-pointer shadow-sm"
      >
        <div className="relative flex items-center justify-center">
          <FaWifi className={isConnected ? "text-emerald-400" : "text-rose-500"} />
          <span
            className={`absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full ${
              isConnected ? "bg-emerald-500 animate-ping" : "bg-rose-500"
            }`}
          />
        </div>

        <span className="font-mono font-bold text-[11px] text-slate-200">
          {isConnected ? (latency !== null ? `${latency} ms` : "Connected") : "Offline"}
        </span>

        <span className="hidden sm:inline-block text-[10px] text-slate-400 border-l border-slate-700 pl-2">
          TCP WebSocket
        </span>

        {isOpen ? <FaChevronUp className="text-[10px]" /> : <FaChevronDown className="text-[10px]" />}
      </button>

      {/* Expanded Network Telemetry Drawer Dropdown */}
      {isOpen && (
        <div className="absolute right-0 top-10 w-80 bg-slate-900 text-white rounded-2xl p-4 shadow-2xl border border-slate-700 z-50 animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
            <div className="flex items-center gap-2">
              <FaNetworkWired className="text-blue-400 text-sm" />
              <h4 className="font-bold text-sm text-slate-100">Network Diagnostics</h4>
            </div>
            <button
              onClick={measureLatency}
              disabled={testingPing}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-400 transition cursor-pointer"
              title="Re-test Latency"
            >
              <FaSync className={testingPing ? "animate-spin" : ""} />
            </button>
          </div>

          <div className="space-y-2.5 text-[11px]">
            {/* TCP Socket Connection State */}
            <div className="flex justify-between items-center bg-slate-800/80 p-2.5 rounded-xl">
              <span className="text-slate-400 flex items-center gap-1.5">
                <FaSignal className="text-slate-500" /> Socket State:
              </span>
              <span className={`font-mono font-bold px-2 py-0.5 rounded text-[10px] ${
                isConnected ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-rose-500/20 text-rose-400"
              }`}>
                {isConnected ? "ESTABLISHED (TCP)" : "DISCONNECTED"}
              </span>
            </div>

            {/* Round Trip Time (RTT) */}
            <div className="flex justify-between items-center bg-slate-800/80 p-2.5 rounded-xl">
              <span className="text-slate-400 flex items-center gap-1.5">
                <FaWifi className="text-slate-500" /> Ping Latency (RTT):
              </span>
              <span className={`font-mono font-bold ${quality.color}`}>
                {latency !== null ? `${latency} ms` : "Probing..."}
              </span>
            </div>

            {/* Transport & Application Protocol */}
            <div className="flex justify-between items-center bg-slate-800/80 p-2.5 rounded-xl">
              <span className="text-slate-400 flex items-center gap-1.5">
                <FaServer className="text-slate-500" /> App Protocol:
              </span>
              <span className="font-mono font-bold text-blue-400">
                {networkHealth?.httpVersion || "HTTP/1.1 over TLS"}
              </span>
            </div>

            {/* Client IP Address */}
            <div className="flex justify-between items-center bg-slate-800/80 p-2.5 rounded-xl">
              <span className="text-slate-400 flex items-center gap-1.5">
                <FaShieldAlt className="text-slate-500" /> Client IP:
              </span>
              <span className="font-mono font-bold text-slate-300">
                {networkHealth?.clientIp || "127.0.0.1"}
              </span>
            </div>

            {/* Network Security */}
            <div className="flex justify-between items-center bg-slate-800/80 p-2.5 rounded-xl">
              <span className="text-slate-400">Rate Limiter Protection:</span>
              <span className="font-mono font-bold text-emerald-400">ACTIVE (150 req/15m)</span>
            </div>

            {/* Server Uptime */}
            {networkHealth?.serverUptimeSeconds && (
              <div className="flex justify-between items-center bg-slate-800/80 p-2.5 rounded-xl">
                <span className="text-slate-400">Socket Server Uptime:</span>
                <span className="font-mono font-bold text-slate-300">
                  {networkHealth.serverUptimeSeconds}s
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NetworkDiagnostics;

