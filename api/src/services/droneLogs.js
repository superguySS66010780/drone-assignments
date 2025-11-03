import 'dotenv/config';

const LOG_URL = process.env.LOG_URL;
const LOG_API_TOKEN = process.env.LOG_API_TOKEN;

function authHeaders() {
  return { Authorization: `Bearer ${LOG_API_TOKEN}` };
}

export async function listLogs({ droneId, page = 1, perPage = 12 }) {
  const url = new URL(LOG_URL);
  url.searchParams.set('page', String(page));
  url.searchParams.set('perPage', String(perPage));
  url.searchParams.set('sort', '-created');
  url.searchParams.set('filter', `drone_id=${Number(droneId)}`);

  const res = await fetch(url, { headers: authHeaders() });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`LOG list failed: ${res.status} ${text}`);
  }
  const data = await res.json();
  const items = Array.isArray(data?.items) ? data.items : [];
  return {
    page: data?.page ?? 1,
    perPage: data?.perPage ?? perPage,
    totalItems: data?.totalItems ?? items.length,
    items: items.map(r => ({
      drone_id: r.drone_id,
      drone_name: r.drone_name,
      created: r.created,
      country: r.country,
      celsius: r.celsius,
    })),
  };
}

export async function createLog({ drone_id, drone_name, country, celsius }) {
  const payload = { drone_id, drone_name, country, celsius };
  const res = await fetch(LOG_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders(),
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`LOG create failed: ${res.status} ${text}`);
  }
  const r = await res.json();
  return {
    drone_id: r.drone_id,
    drone_name: r.drone_name,
    country: r.country,
    celsius: r.celsius,
    created: r.created,
  };
}
