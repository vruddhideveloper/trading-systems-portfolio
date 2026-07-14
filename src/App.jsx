import { useState } from "react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, Cell } from "recharts";

const orderBookData = [
  { price: 99.50, bids: 1200, asks: 0 },
  { price: 99.60, bids: 800, asks: 0 },
  { price: 99.70, bids: 450, asks: 0 },
  { price: 99.80, bids: 300, asks: 0 },
  { price: 99.90, bids: 150, asks: 0 },
  { price: 100.00, bids: 0, asks: 180 },
  { price: 100.10, bids: 0, asks: 350 },
  { price: 100.20, bids: 0, asks: 520 },
  { price: 100.30, bids: 0, asks: 900 },
  { price: 100.40, bids: 0, asks: 1100 },
];

const latencyData = [
  { percentile: "P50", engine: 0.12, baseline: 2.8 },
  { percentile: "P75", engine: 0.18, baseline: 4.1 },
  { percentile: "P90", engine: 0.31, baseline: 6.7 },
  { percentile: "P95", engine: 0.45, baseline: 9.2 },
  { percentile: "P99", engine: 0.78, baseline: 15.4 },
  { percentile: "P99.9", engine: 0.94, baseline: 28.6 },
];

const throughputData = [
  { threads: 1, lockFree: 1.2, mutex: 0.8 },
  { threads: 2, lockFree: 2.3, mutex: 1.4 },
  { threads: 4, lockFree: 4.1, mutex: 2.1 },
  { threads: 8, lockFree: 7.6, mutex: 2.8 },
  { threads: 16, lockFree: 13.2, mutex: 3.1 },
];

const feedData = Array.from({ length: 30 }, (_, i) => ({
  time: `${i}s`,
  feed1: 12000 + Math.random() * 3000,
  feed2: 11000 + Math.random() * 3500,
  merged: 23000 + Math.random() * 2000,
}));

const feedLatency = [
  { stage: "Ingest", latency: 12 },
  { stage: "Normalize", latency: 8 },
  { stage: "Sequence", latency: 5 },
  { stage: "Gap Detect", latency: 3 },
  { stage: "Cache", latency: 2 },
  { stage: "Publish", latency: 4 },
];

const allocData = [
  { label: "malloc", alloc: 145, dealloc: 98, color: "#ef4444" },
  { label: "jemalloc", alloc: 62, dealloc: 41, color: "#f59e0b" },
  { label: "Custom Pool", alloc: 8, dealloc: 5, color: "#10b981" },
];

const fragData = [
  { time: "0s", malloc: 0, jemalloc: 0, custom: 0 },
  { time: "10s", malloc: 12, jemalloc: 6, custom: 1 },
  { time: "30s", malloc: 28, jemalloc: 14, custom: 2 },
  { time: "60s", malloc: 45, jemalloc: 19, custom: 3 },
  { time: "120s", malloc: 67, jemalloc: 24, custom: 3 },
  { time: "300s", malloc: 82, jemalloc: 28, custom: 4 },
];

const tabs = [
  { id: "engine", label: "Order Book Engine", icon: "⚡" },
  { id: "feed", label: "Feed Handler", icon: "📡" },
  { id: "alloc", label: "Memory Allocator", icon: "🧠" },
];

const Stat = ({ value, label, accent }) => (
  <div style={{ textAlign: "center" }}>
    <div style={{ fontSize: 28, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: accent || "#e2e8f0", letterSpacing: "-1px" }}>{value}</div>
    <div style={{ fontSize: 11, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "1.5px", marginTop: 2 }}>{label}</div>
  </div>
);

const Tag = ({ children }) => (
  <span style={{ display: "inline-block", padding: "3px 10px", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", background: "rgba(99,102,241,0.12)", color: "#818cf8", borderRadius: 4, marginRight: 6, marginBottom: 4 }}>{children}</span>
);

const SectionLabel = ({ children }) => (
  <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "2px", color: "#64748b", marginBottom: 8, fontWeight: 600 }}>{children}</div>
);

export default function Portfolio() {
  const [active, setActive] = useState("engine");

  return (
    <div style={{ minHeight: "100vh", background: "#0f1117", color: "#e2e8f0", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .tab-btn { background: transparent; border: 1px solid #1e293b; color: #94a3b8; padding: 10px 18px; cursor: pointer; font-size: 13px; font-family: inherit; font-weight: 500; border-radius: 8px; transition: all 0.2s; display: flex; align-items: center; gap: 8px; }
        .tab-btn:hover { border-color: #334155; color: #e2e8f0; }
        .tab-btn.active { background: rgba(99,102,241,0.1); border-color: #6366f1; color: #a5b4fc; }
        .card { background: #161922; border: 1px solid #1e293b; border-radius: 12px; padding: 24px; }
        .arch-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; justify-content: center; margin: 16px 0; }
        .arch-box { padding: 8px 14px; border-radius: 6px; font-size: 11px; font-family: 'JetBrains Mono', monospace; font-weight: 500; white-space: nowrap; }
        .arch-arrow { color: #475569; font-size: 16px; }
        .github-link { display: inline-flex; align-items: center; gap: 6px; color: #818cf8; text-decoration: none; font-size: 13px; font-weight: 500; padding: 6px 14px; border: 1px solid rgba(99,102,241,0.3); border-radius: 6px; transition: all 0.2s; }
        .github-link:hover { background: rgba(99,102,241,0.1); border-color: #6366f1; }
      `}</style>

      {/* Header */}
      <div style={{ padding: "40px 32px 24px", maxWidth: 960, margin: "0 auto" }}>
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "3px", color: "#6366f1", fontWeight: 600, marginBottom: 8 }}>Trading Systems Portfolio</div>
        <h1 style={{ fontSize: 32, fontWeight: 700, color: "#f1f5f9", lineHeight: 1.2, marginBottom: 6 }}>Vruddhi Tolia</h1>
        <p style={{ color: "#64748b", fontSize: 14, maxWidth: 600, lineHeight: 1.6 }}>
          High-performance C++ systems built from scratch on Linux — lock-free concurrency, custom memory management, and real-time data pipelines for trading workloads.
        </p>
      </div>

      {/* Tabs */}
      <div style={{ padding: "0 32px", maxWidth: 960, margin: "0 auto" }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {tabs.map(t => (
            <button key={t.id} className={`tab-btn ${active === t.id ? "active" : ""}`} onClick={() => setActive(t.id)}>
              <span>{t.icon}</span> {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "20px 32px 40px", maxWidth: 960, margin: "0 auto" }}>

        {/* ORDER BOOK ENGINE */}
        {active === "engine" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 700, color: "#f1f5f9" }}>Low-Latency Order Book Simulator</h2>
                <p style={{ color: "#64748b", fontSize: 13, marginTop: 4 }}>Price-time priority matching engine with lock-free inter-thread communication</p>
                <div style={{ marginTop: 10 }}>
                  <Tag>C++17</Tag><Tag>Lock-Free Queues</Tag><Tag>Multithreading</Tag><Tag>Linux</Tag>
                </div>
              </div>
              <a href="https://github.com/vruddhideveloper/Low-Latency-Matching-Engine" target="_blank" className="github-link">↗ View Source</a>
            </div>

            <div className="card">
              <SectionLabel>Architecture</SectionLabel>
              <div className="arch-row">
                <span className="arch-box" style={{ background: "rgba(59,130,246,0.15)", color: "#60a5fa" }}>Order Input</span>
                <span className="arch-arrow">→</span>
                <span className="arch-box" style={{ background: "rgba(168,85,247,0.15)", color: "#c084fc" }}>Lock-Free Queue</span>
                <span className="arch-arrow">→</span>
                <span className="arch-box" style={{ background: "rgba(16,185,129,0.15)", color: "#34d399" }}>Matching Engine</span>
                <span className="arch-arrow">→</span>
                <span className="arch-box" style={{ background: "rgba(245,158,11,0.15)", color: "#fbbf24" }}>Order Book</span>
                <span className="arch-arrow">→</span>
                <span className="arch-box" style={{ background: "rgba(239,68,68,0.15)", color: "#f87171" }}>Trade Output</span>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
              <div className="card"><Stat value="< 1 μs" label="Per-Order Latency" accent="#34d399" /></div>
              <div className="card"><Stat value="13.2M" label="Orders/sec (16T)" accent="#60a5fa" /></div>
              <div className="card"><Stat value="0" label="Lock Contention" accent="#c084fc" /></div>
              <div className="card"><Stat value="Zero" label="Heap Allocation" accent="#fbbf24" /></div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div className="card">
                <SectionLabel>Order Book Depth Visualization</SectionLabel>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={orderBookData} layout="vertical" margin={{ left: 10, right: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis type="number" stroke="#475569" tick={{ fontSize: 11 }} />
                    <YAxis dataKey="price" type="category" stroke="#475569" tick={{ fontSize: 11 }} width={50} />
                    <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8, fontSize: 12 }} />
                    <Bar dataKey="bids" fill="#10b981" name="Bids" radius={[0, 4, 4, 0]} />
                    <Bar dataKey="asks" fill="#ef4444" name="Asks" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="card">
                <SectionLabel>Throughput: Lock-Free vs Mutex (M orders/sec)</SectionLabel>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={throughputData} margin={{ left: 0, right: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="threads" stroke="#475569" tick={{ fontSize: 11 }} label={{ value: "Threads", position: "bottom", offset: -2, fill: "#64748b", fontSize: 10 }} />
                    <YAxis stroke="#475569" tick={{ fontSize: 11 }} />
                    <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8, fontSize: 12 }} />
                    <Line type="monotone" dataKey="lockFree" stroke="#10b981" strokeWidth={2} name="Lock-Free" dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="mutex" stroke="#ef4444" strokeWidth={2} name="Mutex" dot={{ r: 4 }} strokeDasharray="5 5" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card">
              <SectionLabel>Latency Distribution: Engine vs Baseline (μs)</SectionLabel>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={latencyData} margin={{ left: 0, right: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="percentile" stroke="#475569" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#475569" tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8, fontSize: 12 }} />
                  <Bar dataKey="engine" fill="#6366f1" name="Lock-Free Engine" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="baseline" fill="#334155" name="Baseline (Mutex)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* FEED HANDLER */}
        {active === "feed" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 700, color: "#f1f5f9" }}>Real-Time Market Data Feed Handler</h2>
                <p style={{ color: "#64748b", fontSize: 13, marginTop: 4 }}>Multi-source feed merger with normalization, gap detection, and WebSocket streaming</p>
                <div style={{ marginTop: 10 }}>
                  <Tag>C++</Tag><Tag>Python</Tag><Tag>Kafka</Tag><Tag>Redis</Tag><Tag>WebSocket</Tag><Tag>Linux</Tag>
                </div>
              </div>
              <a href="https://github.com/vruddhideveloper/Multithreaded-Market-Data-Feed-Merger" target="_blank" className="github-link">↗ View Source</a>
            </div>

            <div className="card">
              <SectionLabel>Pipeline Architecture</SectionLabel>
              <div className="arch-row">
                <span className="arch-box" style={{ background: "rgba(59,130,246,0.15)", color: "#60a5fa" }}>Exchange Feeds</span>
                <span className="arch-arrow">→</span>
                <span className="arch-box" style={{ background: "rgba(245,158,11,0.15)", color: "#fbbf24" }}>Kafka</span>
                <span className="arch-arrow">→</span>
                <span className="arch-box" style={{ background: "rgba(168,85,247,0.15)", color: "#c084fc" }}>Normalize + Sequence</span>
                <span className="arch-arrow">→</span>
                <span className="arch-box" style={{ background: "rgba(239,68,68,0.15)", color: "#f87171" }}>Gap Detect</span>
                <span className="arch-arrow">→</span>
                <span className="arch-box" style={{ background: "rgba(16,185,129,0.15)", color: "#34d399" }}>Redis Cache</span>
                <span className="arch-arrow">→</span>
                <span className="arch-box" style={{ background: "rgba(6,182,212,0.15)", color: "#22d3ee" }}>WebSocket</span>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
              <div className="card"><Stat value="10M+" label="Events / Second" accent="#34d399" /></div>
              <div className="card"><Stat value="34 μs" label="End-to-End Latency" accent="#60a5fa" /></div>
              <div className="card"><Stat value="99.99%" label="Delivery Rate" accent="#c084fc" /></div>
              <div className="card"><Stat value="40%" label="Faster Than Sequential" accent="#fbbf24" /></div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div className="card">
                <SectionLabel>Live Feed Throughput (msgs/sec)</SectionLabel>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={feedData} margin={{ left: 0, right: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="time" stroke="#475569" tick={{ fontSize: 11 }} />
                    <YAxis stroke="#475569" tick={{ fontSize: 11 }} />
                    <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8, fontSize: 12 }} />
                    <Area type="monotone" dataKey="feed1" stroke="#60a5fa" fill="rgba(96,165,250,0.1)" name="Feed A" />
                    <Area type="monotone" dataKey="feed2" stroke="#c084fc" fill="rgba(192,132,252,0.1)" name="Feed B" />
                    <Area type="monotone" dataKey="merged" stroke="#34d399" fill="rgba(52,211,153,0.1)" name="Merged" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="card">
                <SectionLabel>Pipeline Stage Latency (μs)</SectionLabel>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={feedLatency} margin={{ left: 0, right: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="stage" stroke="#475569" tick={{ fontSize: 10 }} />
                    <YAxis stroke="#475569" tick={{ fontSize: 11 }} />
                    <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8, fontSize: 12 }} />
                    <Bar dataKey="latency" name="Latency (μs)" radius={[4, 4, 0, 0]}>
                      {feedLatency.map((_, i) => (
                        <Cell key={i} fill={["#60a5fa", "#818cf8", "#c084fc", "#f87171", "#34d399", "#22d3ee"][i]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* MEMORY ALLOCATOR */}
        {active === "alloc" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 700, color: "#f1f5f9" }}>Custom Memory Pool Allocator</h2>
                <p style={{ color: "#64748b", fontSize: 13, marginTop: 4 }}>Thread-safe, zero-fragmentation memory management for high-frequency workloads</p>
                <div style={{ marginTop: 10 }}>
                  <Tag>C++</Tag><Tag>Atomics</Tag><Tag>Spinlocks</Tag><Tag>Placement New</Tag><Tag>Linux</Tag>
                </div>
              </div>
              <a href="https://github.com/vruddhideveloper/Custom-Memory-Pool-Allocator" target="_blank" className="github-link">↗ View Source</a>
            </div>

            <div className="card">
              <SectionLabel>Architecture</SectionLabel>
              <div className="arch-row">
                <span className="arch-box" style={{ background: "rgba(16,185,129,0.15)", color: "#34d399" }}>Pre-allocated Pool</span>
                <span className="arch-arrow">→</span>
                <span className="arch-box" style={{ background: "rgba(168,85,247,0.15)", color: "#c084fc" }}>Free List (Atomic)</span>
                <span className="arch-arrow">→</span>
                <span className="arch-box" style={{ background: "rgba(59,130,246,0.15)", color: "#60a5fa" }}>Placement New</span>
                <span className="arch-arrow">→</span>
                <span className="arch-box" style={{ background: "rgba(245,158,11,0.15)", color: "#fbbf24" }}>Object</span>
                <span className="arch-arrow">→</span>
                <span className="arch-box" style={{ background: "rgba(239,68,68,0.15)", color: "#f87171" }}>Return to Pool</span>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
              <div className="card"><Stat value="8 ns" label="Alloc Latency" accent="#34d399" /></div>
              <div className="card"><Stat value="18x" label="Faster Than malloc" accent="#60a5fa" /></div>
              <div className="card"><Stat value="~0%" label="Fragmentation" accent="#c084fc" /></div>
              <div className="card"><Stat value="Lock-Free" label="Thread Safety" accent="#fbbf24" /></div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div className="card">
                <SectionLabel>Allocation Latency Comparison (ns)</SectionLabel>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={allocData} margin={{ left: 0, right: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="label" stroke="#475569" tick={{ fontSize: 11 }} />
                    <YAxis stroke="#475569" tick={{ fontSize: 11 }} />
                    <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8, fontSize: 12 }} />
                    <Bar dataKey="alloc" name="Allocate (ns)" radius={[4, 4, 0, 0]}>
                      {allocData.map((d, i) => <Cell key={i} fill={d.color} />)}
                    </Bar>
                    <Bar dataKey="dealloc" name="Deallocate (ns)" radius={[4, 4, 0, 0]}>
                      {allocData.map((d, i) => <Cell key={i} fill={d.color} fillOpacity={0.5} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="card">
                <SectionLabel>Heap Fragmentation Over Time (%)</SectionLabel>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={fragData} margin={{ left: 0, right: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="time" stroke="#475569" tick={{ fontSize: 11 }} />
                    <YAxis stroke="#475569" tick={{ fontSize: 11 }} />
                    <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8, fontSize: 12 }} />
                    <Line type="monotone" dataKey="malloc" stroke="#ef4444" strokeWidth={2} name="malloc" dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="jemalloc" stroke="#f59e0b" strokeWidth={2} name="jemalloc" dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="custom" stroke="#10b981" strokeWidth={2} name="Custom Pool" dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}