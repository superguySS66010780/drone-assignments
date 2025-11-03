/*import { useEffect, useState } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE as string;
const DRONE_ID = (process.env.NEXT_PUBLIC_DRONE_ID || process.env.DRONE_ID) as string;

export default function ConfigPage() {
  const [cfg, setCfg] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`${API_BASE}/configs/${DRONE_ID}`);
        if (!res.ok) throw new Error(await res.text());
        const data = await res.json();
        setCfg(data);
        if (typeof window !== 'undefined') localStorage.setItem('droneConfig', JSON.stringify(data));
      } catch (e: any) {
        setError(e.message || 'Failed to load config');
      }
    }
    load();
  }, []);

  if (error) return <p style={{ color: 'crimson' }}>{error}</p>;
  if (!cfg) return <p>Loading...</p>;

  return (
    <div>
      <h2>Config</h2>
      <ul>
        <li><b>Drone ID:</b> {cfg.drone_id}</li>
        <li><b>Drone Name:</b> {cfg.drone_name}</li>
        <li><b>Light:</b> {cfg.light}</li>
        <li><b>Country:</b> {cfg.country}</li>
        {cfg.weight !== undefined && <li><b>Weight:</b> {cfg.weight}</li>}
      </ul>
      <p style={{ color: '#666' }}>Config saved to localStorage for use on other pages.</p>
    </div>
  );
}*/



import { useEffect, useState } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE as string;
const DRONE_ID = (process.env.NEXT_PUBLIC_DRONE_ID || process.env.DRONE_ID) as string;

export default function ConfigPage() {
  const [cfg, setCfg] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/configs/${DRONE_ID}`);
        if (!res.ok) throw new Error(await res.text());
        const data = await res.json();
        setCfg(data);
        if (typeof window !== 'undefined') localStorage.setItem('droneConfig', JSON.stringify(data));
      } catch (e: any) { setError(e.message || 'Failed to load config'); }
    })();
  }, []);

  if (error) return <div className="card" style={{color:'salmon'}}>{error}</div>;
  if (!cfg)   return <div className="card">Loading...</div>;

  return (
    <section className="card">
      <div className="title">Drone Configuration</div>
      <div className="rule" />
      <ul className="kv">
        <li><b>Drone ID:</b> {cfg.drone_id}</li>
        <li><b>Drone Name:</b> {cfg.drone_name}</li>
        <li><b>Light:</b> {cfg.light}</li>
        <li><b>Country:</b> {cfg.country}</li>
        {cfg.weight !== undefined && <li><b>Weight:</b> {cfg.weight}</li>}
      </ul>
    </section>
  );
}
