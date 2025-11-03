/*import { useEffect, useState } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE as string;
const DRONE_ID = (process.env.NEXT_PUBLIC_DRONE_ID || process.env.DRONE_ID) as string;

export default function LogsPage() {
  const [rows, setRows] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const perPage = 12;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load(p = 1) {
    setLoading(true); setError(null);
    try {
      const url = new URL(`${API_BASE}/logs/${DRONE_ID}`);
      url.searchParams.set('page', String(p));
      url.searchParams.set('perPage', String(perPage));
      const res = await fetch(url);
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setRows((data.items || data) as any[]);
      setTotal(data.totalItems ?? (data.items?.length ?? 0));
      setPage(data.page ?? p);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(1); }, []);

  return (
    <div>
      <h2>Logs</h2>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
      {loading && <p>Loading...</p>}
      <table border={1} cellPadding={6} cellSpacing={0} style={{ width: '100%' }}>
        <thead>
          <tr>
            <th>Created</th>
            <th>Country</th>
            <th>Drone ID</th>
            <th>Drone Name</th>
            <th>Celsius</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>{r.created}</td>
              <td>{r.country}</td>
              <td>{r.drone_id}</td>
              <td>{r.drone_name}</td>
              <td>{r.celsius}</td>
            </tr>
          ))}
          {!rows.length && !loading && (
            <tr><td colSpan={5} style={{ textAlign: 'center', color: '#666' }}>No logs</td></tr>
          )}
        </tbody>
      </table>

      <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
        <button onClick={() => load(Math.max(1, page - 1))} disabled={page <= 1}>Prev</button>
        <span>Page {page}</span>
        <button onClick={() => load(page + 1)} disabled={rows.length < perPage}>Next</button>
      </div>
    </div>
  );
}*/



import { useEffect, useState } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE as string;
const DRONE_ID = (process.env.NEXT_PUBLIC_DRONE_ID || process.env.DRONE_ID) as string;

export default function LogsPage() {
  const [rows, setRows] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const perPage = 12;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load(p=1){
    setLoading(true); setError(null);
    try{
      const url = new URL(`${API_BASE}/logs/${DRONE_ID}`);
      url.searchParams.set('page', String(p));
      url.searchParams.set('perPage', String(perPage));
      const res = await fetch(url);
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setRows((data.items || data) as any[]);
      setTotal(data.totalItems ?? (data.items?.length ?? 0));
      setPage(data.page ?? p);
    }catch(e:any){ setError(e.message); }finally{ setLoading(false); }
  }
  useEffect(()=>{ load(1); },[]);

  return (
    <section className="card">
      <div className="title">Temperature Logs</div>
      <div className="rule" />
      {error && <p style={{color:'salmon'}}>{error}</p>}
      {loading && <p>Loading...</p>}

      <div style={{overflowX:'auto'}}>
        <table>
          <thead><tr>
            <th>Created</th><th>Country</th><th>Drone ID</th><th>Drone Name</th><th>Celsius</th>
          </tr></thead>
          <tbody>
            {rows.map((r,i)=>(
              <tr key={i}>
                <td className="mono">{r.created}</td>
                <td><span className="badge">{r.country}</span></td>
                <td className="mono">{r.drone_id}</td>
                <td>{r.drone_name}</td>
                <td className="mono">{r.celsius}</td>
              </tr>
            ))}
            {!rows.length && !loading && (
              <tr><td colSpan={5} className="muted" style={{textAlign:'center'}}>No logs</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="row" style={{marginTop:14, justifyContent:'center'}}>
        <button onClick={()=>load(Math.max(1, page-1))} disabled={page<=1}>Prev</button>
        <span className="muted">Page {page}</span>
        <button onClick={()=>load(page+1)} disabled={rows.length<perPage}>Next</button>
      </div>
    </section>
  );
}

