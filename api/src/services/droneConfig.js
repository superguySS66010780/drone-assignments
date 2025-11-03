import 'dotenv/config';

const CONFIG_URL = process.env.CONFIG_URL;

async function fetchAllConfigs() {
  const res = await fetch(CONFIG_URL, { cache: 'no-store' });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`CONFIG fetch failed: ${res.status} ${text}`);
  }
  const json = await res.json();

  // รองรับหลายรูปแบบผลลัพธ์
  if (Array.isArray(json)) return json;
  if (Array.isArray(json?.data)) return json.data;
  if (Array.isArray(json?.items)) return json.items;

  // fallback: ถ้าเป็น object เดี่ยว ให้ห่อเป็น array
  return [json];
}

export async function getConfigById(droneId) {
  const list = await fetchAllConfigs();
  const idNum = Number(droneId);
  const item = list.find(x => Number(x?.drone_id ?? x?.id) === idNum);
  if (!item) {
    const err = new Error(`Config not found for droneId=${droneId}`);
    err.status = 404;
    throw err;
  }
  return item;
}
