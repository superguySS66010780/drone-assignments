/*import { useEffect, useState } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE as string;

function loadConfig() {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem('droneConfig');
  return raw ? JSON.parse(raw) : null;
}

export default function SubmitPage() {
  const [cfg, setCfg] = useState<any | null>(null);
  const [celsius, setCelsius] = useState('');
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    setCfg(loadConfig());
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    if (!cfg) {
      setMsg('Please visit "View Config" first to load config.');
      return;
    }
    const payload = {
      drone_id: cfg.drone_id,
      drone_name: cfg.drone_name,
      country: cfg.country,
      celsius: Number(celsius),
    };
    try {
      const res = await fetch(`${API_BASE}/logs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(await res.text());
      setMsg('Submitted!');
      setCelsius('');
    } catch (e: any) {
      setMsg(`Error: ${e.message}`);
    }
  }

  return (
    <div>
      <h2>Temperature Log Form</h2>
      {!cfg && <p style={{ color: '#666' }}>No config found. Open <a href="/config">View Config</a> first.</p>}
      {cfg && (
        <p style={{ color: '#666' }}>
          Logging for <b>{cfg.drone_name}</b> (ID {cfg.drone_id}, {cfg.country})
        </p>
      )}
      <form onSubmit={onSubmit}>
        <label>
          Temperature (°C):
          <input
            type="number"
            step="1"
            value={celsius}
            onChange={e => setCelsius(e.target.value)}
            style={{ marginLeft: 8 }}
            required
          />
        </label>
        <button type="submit" style={{ marginLeft: 12 }}>Submit data</button>
      </form>
      {msg && <p>{msg}</p>}
    </div>
  );
}*/



import { useEffect, useState } from 'react';
const API_BASE = process.env.NEXT_PUBLIC_API_BASE as string;

function loadConfig() {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem('droneConfig');
  return raw ? JSON.parse(raw) : null;
}

export default function SubmitPage() {
  const [cfg, setCfg] = useState<any | null>(null);
  const [celsius, setCelsius] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => { setCfg(loadConfig()); }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault(); setMsg(null);
    if (!cfg) { setMsg('Please visit "View Config" first to load config.'); return; }
    setBusy(true);
    const payload = { drone_id: cfg.drone_id, drone_name: cfg.drone_name, country: cfg.country, celsius: Number(celsius) };
    try {
      const res = await fetch(`${API_BASE}/logs`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error(await res.text());
      setMsg('Submitted!'); setCelsius('');
    } catch (e:any) { setMsg(`Error: ${e.message}`); } finally { setBusy(false); }
  }

  return (
    <section className="card">
      <div className="title">Temperature Log</div>
      <div className="rule" />
      {!cfg && <p className="muted">No config found. Open <a href="/config">View Config</a> first.</p>}
      {cfg && <p className="muted">Logging for <b>{cfg.drone_name}</b> (ID {cfg.drone_id}, <span className="badge">{cfg.country}</span>)</p>}

      <form onSubmit={onSubmit} className="row" style={{marginTop:10}}>
        <label>Temperature (°C)<br/>
          <input type="number" step="1" value={celsius} onChange={e => setCelsius(e.target.value)} required placeholder="e.g. 45" />
        </label>
        <button type="submit" disabled={busy}>{busy ? 'Submitting…' : 'Submit data'}</button>
      </form>
      {msg && <p style={{marginTop:12}}>{msg}</p>}
    </section>
  );
}
