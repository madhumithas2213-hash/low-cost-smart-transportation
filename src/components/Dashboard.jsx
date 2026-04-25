import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

// ── Utility helpers ────────────────────────────────────────────────────────────

const distance = (a, b) =>
  Math.sqrt(Math.pow(a.lat - b.lat, 2) + Math.pow(a.lng - b.lng, 2)) * 111; // rough km

const clusterRequests = (requests, threshold = 15) => {
  const used = new Set();
  const clusters = [];
  requests.forEach((req, i) => {
    if (used.has(i)) return;
    const cluster = [req];
    used.add(i);
    requests.forEach((other, j) => {
      if (used.has(j)) return;
      if (distance(req.location, other.location) <= threshold) {
        cluster.push(other);
        used.add(j);
      }
    });
    clusters.push(cluster);
  });
  return clusters;
};

const optimizeRoute = (pickups) => {
  if (!pickups.length) return [];
  const visited = [pickups[0]];
  const remaining = pickups.slice(1);
  while (remaining.length) {
    const last = visited[visited.length - 1];
    let nearest = 0;
    let minDist = Infinity;
    remaining.forEach((p, i) => {
      const d = distance(last.location, p.location);
      if (d < minDist) { minDist = d; nearest = i; }
    });
    visited.push(remaining.splice(nearest, 1)[0]);
  }
  return visited;
};

const BASE_COST = 500;
const COST_PER_KM = 12;
const ROAD_HUBS = [
  { lat: 25.5, lng: 91.88, name: 'Shillong Road Hub' },
  { lat: 26.1, lng: 91.77, name: 'Guwahati Hub' },
  { lat: 25.2, lng: 92.3,  name: 'Silchar Hub' },
];

const calcTotalDistance = (route) => {
  let d = 0;
  for (let i = 0; i < route.length - 1; i++) d += distance(route[i].location, route[i + 1].location);
  const hub = ROAD_HUBS[0];
  if (route.length) d += distance(route[route.length - 1].location, hub);
  return Math.round(d);
};

const CLUSTER_COLORS = ['#00f2fe', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'];
const PRODUCE_TYPES = ['Rice', 'Vegetables', 'Fruits', 'Spices', 'Tea Leaves', 'Bamboo Products'];

// ── NER Map (SVG) ─────────────────────────────────────────────────────────────

const MAP_BOUNDS = { latMin: 24.5, latMax: 27.5, lngMin: 90.5, lngMax: 94.5 };
const W = 600, H = 320;

const project = (lat, lng) => ({
  x: ((lng - MAP_BOUNDS.lngMin) / (MAP_BOUNDS.lngMax - MAP_BOUNDS.lngMin)) * W,
  y: H - ((lat - MAP_BOUNDS.latMin) / (MAP_BOUNDS.latMax - MAP_BOUNDS.latMin)) * H,
});

const MapView = ({ requests, clusters, route }) => {
  return (
    <div className="map-container glass-panel">
      <div className="map-header">
        <span className="live-dot"></span> Live Route Map — NER Region
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="ner-map">
        {/* Background grid */}
        {[...Array(8)].map((_, i) => (
          <line key={`h${i}`} x1={0} y1={i * H / 7} x2={W} y2={i * H / 7} stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        ))}
        {[...Array(10)].map((_, i) => (
          <line key={`v${i}`} x1={i * W / 9} y1={0} x2={i * W / 9} y2={H} stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        ))}

        {/* Cluster radius circles */}
        {clusters.map((cluster, ci) =>
          cluster.map((req) => {
            const pt = project(req.location.lat, req.location.lng);
            return (
              <circle key={`cr-${req.id}`} cx={pt.x} cy={pt.y} r={28}
                fill={CLUSTER_COLORS[ci % CLUSTER_COLORS.length]} fillOpacity={0.08}
                stroke={CLUSTER_COLORS[ci % CLUSTER_COLORS.length]} strokeWidth="1" strokeDasharray="4,3" />
            );
          })
        )}

        {/* Route lines */}
        {route.length > 1 && route.map((r, i) => {
          if (i === route.length - 1) return null;
          const a = project(r.location.lat, r.location.lng);
          const b = project(route[i + 1].location.lat, route[i + 1].location.lng);
          return (
            <line key={`rl${i}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
              stroke="var(--primary)" strokeWidth="2" strokeDasharray="6,4" opacity="0.7">
              <animate attributeName="stroke-dashoffset" from="0" to="-20" dur="0.8s" repeatCount="indefinite" />
            </line>
          );
        })}

        {/* Line from last route point to nearest hub */}
        {route.length > 0 && (() => {
          const last = route[route.length - 1];
          const lp = project(last.location.lat, last.location.lng);
          const hub = ROAD_HUBS[0];
          const hp = project(hub.lat, hub.lng);
          return (
            <line x1={lp.x} y1={lp.y} x2={hp.x} y2={hp.y}
              stroke="var(--accent)" strokeWidth="2" strokeDasharray="6,4" opacity="0.8">
              <animate attributeName="stroke-dashoffset" from="0" to="-20" dur="0.8s" repeatCount="indefinite" />
            </line>
          );
        })()}

        {/* Road hubs */}
        {ROAD_HUBS.map((hub, i) => {
          const pt = project(hub.lat, hub.lng);
          return (
            <g key={`hub${i}`}>
              <circle cx={pt.x} cy={pt.y} r={8} fill="var(--accent)" opacity="0.9" />
              <circle cx={pt.x} cy={pt.y} r={14} fill="none" stroke="var(--accent)" strokeWidth="1" opacity="0.5">
                <animate attributeName="r" values="12;18;12" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.5;0;0.5" dur="2s" repeatCount="indefinite" />
              </circle>
              <text x={pt.x + 12} y={pt.y - 8} fill="var(--accent)" fontSize="9" fontFamily="Inter">{hub.name}</text>
            </g>
          );
        })}

        {/* Farmer pins */}
        {requests.map((req, i) => {
          const pt = project(req.location.lat, req.location.lng);
          const clusterIdx = clusters.findIndex(c => c.some(r => r.id === req.id));
          const color = clusterIdx >= 0 ? CLUSTER_COLORS[clusterIdx % CLUSTER_COLORS.length] : '#94a3b8';
          return (
            <g key={`pin${req.id}`}>
              <circle cx={pt.x} cy={pt.y} r={7} fill={color} opacity="0.9" />
              <text x={pt.x + 9} y={pt.y + 4} fill="white" fontSize="8" fontFamily="Inter" opacity="0.8">{req.farmerName}</text>
            </g>
          );
        })}
      </svg>
      <div className="map-legend">
        <span><span className="legend-dot" style={{background:'var(--primary)'}}></span>Optimized Route</span>
        <span><span className="legend-dot" style={{background:'var(--accent)'}}></span>Road Hub</span>
        <span><span className="legend-dot" style={{background:'#f59e0b'}}></span>Farm Cluster</span>
      </div>
    </div>
  );
};

// ── Farmer Request Form ────────────────────────────────────────────────────────

const FarmerForm = ({ onSubmit }) => {
  const [form, setForm] = useState({
    farmerName: '', lat: '', lng: '', produce: 'Rice', quantity: '', time: ''
  });

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.farmerName || !form.lat || !form.lng || !form.quantity) return;
    onSubmit({ ...form, lat: parseFloat(form.lat), lng: parseFloat(form.lng), quantity: parseInt(form.quantity) });
    setForm({ farmerName: '', lat: '', lng: '', produce: 'Rice', quantity: '', time: '' });
  };

  return (
    <div className="panel glass-panel">
      <h3 className="panel-title">🌾 New Farmer Request</h3>
      <form onSubmit={submit} className="farmer-form">
        <div className="form-row">
          <div className="form-group">
            <label>Farmer Name</label>
            <input name="farmerName" value={form.farmerName} onChange={handle} placeholder="e.g. Raju Singh" required />
          </div>
          <div className="form-group">
            <label>Produce Type</label>
            <select name="produce" value={form.produce} onChange={handle}>
              {PRODUCE_TYPES.map(p => <option key={p}>{p}</option>)}
            </select>
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Latitude</label>
            <input name="lat" value={form.lat} onChange={handle} placeholder="e.g. 25.58" required />
          </div>
          <div className="form-group">
            <label>Longitude</label>
            <input name="lng" value={form.lng} onChange={handle} placeholder="e.g. 91.93" required />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Quantity (kg)</label>
            <input name="quantity" type="number" value={form.quantity} onChange={handle} placeholder="e.g. 200" required />
          </div>
          <div className="form-group">
            <label>Pickup Time</label>
            <input name="time" type="time" value={form.time} onChange={handle} />
          </div>
        </div>
        <button type="submit" className="btn btn-primary" style={{width:'100%', marginTop:'10px'}}>
          Submit Request →
        </button>
      </form>
    </div>
  );
};

// ── Cluster Panel ─────────────────────────────────────────────────────────────

const ClusterPanel = ({ clusters }) => (
  <div className="panel glass-panel">
    <h3 className="panel-title">🔵 Smart Clustering Engine</h3>
    {clusters.length === 0 ? (
      <p className="empty-msg">No requests to cluster yet.</p>
    ) : (
      clusters.map((cluster, ci) => {
        const totalQty = cluster.reduce((s, r) => s + r.quantity, 0);
        return (
          <div key={ci} className="cluster-group" style={{borderLeftColor: CLUSTER_COLORS[ci % CLUSTER_COLORS.length]}}>
            <div className="cluster-head">
              <span className="cluster-badge" style={{background: CLUSTER_COLORS[ci % CLUSTER_COLORS.length]}}>
                Group {ci + 1}
              </span>
              <span className="cluster-meta">{cluster.length} farmer{cluster.length > 1 ? 's' : ''} · {totalQty} kg</span>
            </div>
            {cluster.map(req => (
              <div key={req.id} className="cluster-farmer">
                <span className="farmer-dot" style={{background: CLUSTER_COLORS[ci % CLUSTER_COLORS.length]}}></span>
                <span>{req.farmerName}</span>
                <span className="farmer-produce">{req.produce} · {req.quantity}kg</span>
              </div>
            ))}
          </div>
        );
      })
    )}
  </div>
);

// ── Cost Panel ────────────────────────────────────────────────────────────────

const CostPanel = ({ clusters, route }) => {
  const distKm = calcTotalDistance(route);
  return (
    <div className="panel glass-panel">
      <h3 className="panel-title">💰 Cost Calculator</h3>
      {clusters.length === 0 ? (
        <p className="empty-msg">Add requests to calculate cost.</p>
      ) : (
        clusters.map((cluster, ci) => {
          const clusterRoute = optimizeRoute(cluster);
          const d = calcTotalDistance(clusterRoute);
          const total = BASE_COST + d * COST_PER_KM;
          const perFarmer = Math.round(total / cluster.length);
          const individualCost = BASE_COST + d * COST_PER_KM;
          const saving = individualCost - perFarmer;
          return (
            <div key={ci} className="cost-card" style={{borderColor: CLUSTER_COLORS[ci % CLUSTER_COLORS.length]}}>
              <div className="cost-head">Group {ci + 1} · {cluster.length} Farmers</div>
              <div className="cost-row"><span>Total Distance</span><span className="cost-val">{d} km</span></div>
              <div className="cost-row"><span>Total Cost</span><span className="cost-val">₹{total.toLocaleString()}</span></div>
              <div className="cost-row highlight">
                <span>Cost Per Farmer</span>
                <span className="cost-val" style={{color:'var(--accent)'}}>₹{perFarmer.toLocaleString()}</span>
              </div>
              {cluster.length > 1 && (
                <div className="cost-saving">
                  💚 Saves ₹{saving.toLocaleString()} per farmer vs individual
                </div>
              )}
              <div className="cost-formula">
                Base ₹{BASE_COST} + {d}km × ₹{COST_PER_KM} ÷ {cluster.length} farmers
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

// ── Transporter Panel ─────────────────────────────────────────────────────────

const TRANSPORTERS = [
  { id: 1, name: 'Ram Bahadur',  vehicle: 'Mini Truck (1.5T)', status: 'available', rating: 4.8 },
  { id: 2, name: 'Suren Deka',   vehicle: 'Tata Ace (750kg)',  status: 'available', rating: 4.6 },
  { id: 3, name: 'Kiran Nath',   vehicle: 'Pickup Van (1T)',   status: 'busy',      rating: 4.7 },
];

const TransporterPanel = ({ clusters, onAssign }) => {
  const [assignments, setAssignments] = useState({});
  const accept = (clusterId, transporter) => {
    setAssignments(a => ({ ...a, [clusterId]: transporter.name }));
    onAssign(clusterId, transporter);
  };
  return (
    <div className="panel glass-panel">
      <h3 className="panel-title">🚛 Transporter Matching</h3>
      {clusters.length === 0 ? (
        <p className="empty-msg">No jobs available yet.</p>
      ) : (
        clusters.map((cluster, ci) => (
          <div key={ci} className="job-card" style={{borderLeftColor: CLUSTER_COLORS[ci % CLUSTER_COLORS.length]}}>
            <div className="job-head">
              <span>Job {ci + 1} — {cluster.length} pickup{cluster.length > 1 ? 's' : ''}</span>
              {assignments[ci] && <span className="assigned-badge">✓ {assignments[ci]}</span>}
            </div>
            {!assignments[ci] && (
              <div className="transporter-list">
                {TRANSPORTERS.filter(t => t.status === 'available').map(t => (
                  <div key={t.id} className="transporter-row">
                    <div>
                      <div className="t-name">{t.name}</div>
                      <div className="t-vehicle">{t.vehicle} · ⭐ {t.rating}</div>
                    </div>
                    <button className="btn-accept" onClick={() => accept(ci, t)}>Accept</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
};

// ── Live Ticker ───────────────────────────────────────────────────────────────

const TICKER_ITEMS = [
  '🌾 Request #204 — 150kg Rice · Nongpoh → Shillong',
  '✅ Group 3 dispatched · 3 farmers · ₹180 each',
  '🚛 Ram Bahadur ETA: 42 min · Route optimized',
  '💚 Total savings today: ₹12,450',
  '📍 4 new requests in Ri Bhoi district',
  '🔵 Auto-grouped 7 farmers · Distance: 8.3km',
];

const LiveTicker = () => {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % TICKER_ITEMS.length), 3000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="live-ticker">
      <span className="ticker-label">LIVE</span>
      <span className="ticker-text" key={idx}>{TICKER_ITEMS[idx]}</span>
    </div>
  );
};

// ── Stats Bar ─────────────────────────────────────────────────────────────────

const StatsBar = ({ requests, clusters }) => {
  const totalSaved = clusters.reduce((sum, cluster) => {
    const d = calcTotalDistance(optimizeRoute(cluster));
    const total = BASE_COST + d * COST_PER_KM;
    const perFarmer = Math.round(total / cluster.length);
    const individual = total;
    return sum + (individual - perFarmer * cluster.length);
  }, 0);

  return (
    <div className="stats-bar glass-panel">
      {[
        { label: 'Active Requests',  value: requests.length,     color: 'var(--primary)' },
        { label: 'Groups Formed',    value: clusters.length,     color: 'var(--accent)' },
        { label: 'Cost Saved (₹)',   value: Math.max(0, totalSaved).toLocaleString(), color: '#f59e0b' },
        { label: 'Transporters',     value: TRANSPORTERS.filter(t => t.status === 'available').length, color: '#8b5cf6' },
      ].map((s, i) => (
        <div key={i} className="stat-item">
          <div className="stat-val" style={{color: s.color}}>{s.value}</div>
          <div className="stat-lbl">{s.label}</div>
        </div>
      ))}
    </div>
  );
};

// ── SEED DATA ─────────────────────────────────────────────────────────────────

const SEED = [
  { id: 1, farmerName: 'Rani Devi',    location: { lat: 25.58, lng: 91.93 }, produce: 'Rice',       quantity: 200, time: '08:00' },
  { id: 2, farmerName: 'Mohan Das',    location: { lat: 25.62, lng: 91.88 }, produce: 'Vegetables', quantity: 150, time: '08:30' },
  { id: 3, farmerName: 'Sita Bora',    location: { lat: 25.55, lng: 91.96 }, produce: 'Fruits',     quantity: 120, time: '09:00' },
  { id: 4, farmerName: 'Ajay Nath',    location: { lat: 26.10, lng: 91.60 }, produce: 'Tea Leaves', quantity: 300, time: '07:00' },
  { id: 5, farmerName: 'Priya Gogoi',  location: { lat: 26.05, lng: 91.65 }, produce: 'Spices',     quantity: 80,  time: '07:30' },
];

// ── Dashboard ─────────────────────────────────────────────────────────────────

let nextId = 6;

const Dashboard = () => {
  const [requests, setRequests] = useState(SEED);
  const [notification, setNotification] = useState(null);

  const clusters = clusterRequests(requests);
  const flatRoute = optimizeRoute([...requests]);

  const addRequest = (form) => {
    const req = {
      id: nextId++,
      farmerName: form.farmerName,
      location: { lat: form.lat, lng: form.lng },
      produce: form.produce,
      quantity: form.quantity,
      time: form.time,
    };
    setRequests(r => [...r, req]);
    setNotification(`✅ Request from ${form.farmerName} added!`);
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="dashboard-page">
      {/* Header */}
      <div className="dash-header">
        <div className="dash-logo">
          <span className="gradient-text">AgriRoute</span><span> AI</span>
          <span className="dash-tag">NER Smart Transport</span>
        </div>
        <div className="dash-nav">
          <Link to="/" className="btn btn-outline" style={{padding:'8px 16px', fontSize:'0.85rem'}}>← Project Site</Link>
        </div>
      </div>

      <LiveTicker />

      {/* Notification */}
      {notification && (
        <div className="notification">{notification}</div>
      )}

      <div className="dash-body container">
        <StatsBar requests={requests} clusters={clusters} />

        {/* Map full width */}
        <MapView requests={requests} clusters={clusters} route={flatRoute} />

        {/* 2-col grid */}
        <div className="dash-grid">
          <FarmerForm onSubmit={addRequest} />
          <ClusterPanel clusters={clusters} />
          <CostPanel clusters={clusters} route={flatRoute} />
          <TransporterPanel clusters={clusters} onAssign={() => {}} />
        </div>
      </div>

      {/* Footer */}
      <div className="dash-footer">
        AgriRoute AI — Built for Low-Cost Smart Transportation in NER · Algorithm: Distance-based clustering + Nearest Neighbor routing
      </div>
    </div>
  );
};

export default Dashboard;
