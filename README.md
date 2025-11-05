<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Drone Assignments — A1 (API) &amp; A2 (Frontend)</title>
<style>
:root{
  --bg:#0b1022; --bg2:#0e142b; --card:#121936; --line:#232c55;
  --text:#dbe2ff; --muted:#9fb1d9; --accent:#5aa2ff; --accent2:#3c82f6;
}
*{box-sizing:border-box}
html,body{height:100%}
body{
  margin:0; color:var(--text); font:16px/1.7 ui-sans-serif,system-ui,Segoe UI,Inter,Roboto,Helvetica,Arial;
  background:
    radial-gradient(900px 600px at 110% -10%, #0e1535 0%, transparent 55%),
    radial-gradient(1200px 700px at -20% -10%, #111a3f 0%, transparent 60%),
    linear-gradient(180deg,var(--bg),var(--bg2) 60%);
  padding:32px 18px 60px;
}
.container{max-width:980px;margin:0 auto}
h1,h2,h3{margin:0 0 12px}
h1{
  font-size:28px; line-height:1.2; font-weight:900;
  background:linear-gradient(90deg,#7db2ff,#4190ff);
  -webkit-background-clip:text; background-clip:text; color:transparent;
  text-align:center; margin-bottom:22px;
}
h2{font-size:22px; margin-top:26px}
h3{font-size:18px; margin-top:18px}
p{margin:8px 0 14px}
.card{
  background:linear-gradient(180deg, var(--card), #182043);
  border:1px solid var(--line); border-radius:16px; padding:18px 18px 12px; margin:18px 0;
  box-shadow:0 18px 40px rgba(0,0,0,.35);
}
hr{border:0;height:1px;background:linear-gradient(90deg,transparent,var(--line),transparent);margin:20px 0}
.badge{display:inline-block;border:1px solid var(--line);padding:2px 8px;border-radius:999px;background:rgba(255,255,255,.06)}
a{color:#8ec1ff}
.small{color:var(--muted); font-size:14px}
pre{overflow:auto;background:#0d1430;padding:12px 14px;border-radius:12px;border:1px solid var(--line)}
code{font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace; font-size: 13px}
table{width:100%;border-collapse:separate;border-spacing:0;margin:10px 0 16px}
th,td{padding:10px 12px;border-top:1px solid rgba(255,255,255,.06)}
thead th{border-bottom:1px solid var(--line); color:#cfe1ff; font-size:13px; letter-spacing:.3px; text-align:left}
tbody tr:nth-child(odd){background:rgba(255,255,255,.03)}
.kv{display:grid;grid-template-columns:160px 1fr;gap:6px 12px}
.kv div:first-child{color:#cfe1ff}
.toc a{display:inline-block;margin-right:10px;margin-bottom:6px;text-decoration:none;border:1px solid var(--line);padding:6px 10px;border-radius:10px}
.footer{color:var(--muted);text-align:center;margin-top:26px}
</style>
</head>
<body>
<main class="container">
  <h1>Drone Assignments — A1 (API) &amp; A2 (Frontend)</h1>

  <div class="card">
    <h2>โปรเจกต์สองส่วน</h2>
    <ul>
      <li><b>A1: API Server</b> (Node.js + Express) สำหรับ configs/status/logs ของโดรน</li>
      <li><b>A2: Frontend Dashboard</b> (Next.js 14) สำหรับดู config, ส่ง temperature log และดู logs</li>
    </ul>
    <div class="kv">
      <div>API (Production)</div><div><a href="https://drone-assignments.onrender.com" target="_blank" rel="noopener">https://drone-assignments.onrender.com</a></div>
      <div>Web (Production)</div><div><a href="https://drone-assignments.vercel.app" target="_blank" rel="noopener">https://drone-assignments.vercel.app</a></div>
      <div>Drone ID ตัวอย่าง</div><div><span class="badge">3001</span></div>
    </div>
  </div>

  <div class="card">
    <h2>โครงสร้างโปรเจกต์ (Project Structure)</h2>
<pre><code>drone-assignments/
├─ api/                  # A1: Express API (mount at /api)
│  ├─ src/
│  │  └─ server.js
│  ├─ package.json
│  └─ .env.example
└─ web/                  # A2: Next.js frontend
   ├─ pages/
   │  ├─ _app.tsx
   │  ├─ config.tsx      # /config
   │  ├─ submit.tsx      # /submit
   │  └─ logs.tsx        # /logs
   ├─ styles/globals.css # dark dashboard theme
   ├─ package.json
   └─ .env.local.example</code></pre>
  </div>

  <div class="card" id="a1">
    <h2>✅ Assignment #1 — API Server (Express)</h2>
    <h3>1) รันในเครื่อง (Local Dev)</h3>
<pre><code>cd api
npm install</code></pre>
    <p>สร้างไฟล์ <code>.env</code> ในโฟลเดอร์ <code>api</code>:</p>
<pre><code># ใช้พอร์ตนี้ตอนรันในเครื่อง (ถ้าไม่ใส่ default = 3001)
PORT=3001

# &lt;ใส่ลิงก์ Google Apps Script ของฟีล์ม&gt; ลงช่องนี้ (ปลายทาง /exec)
CONFIG_URL=&lt;YOUR_APPS_SCRIPT_EXEC_URL&gt;

# PocketBase (คงที่ตามงาน)
LOG_URL=https://app-tracking.pockethost.io/api/collections/drone_logs/records
LOG_API_TOKEN=20250901efx</code></pre>

    <p>รัน:</p>
<pre><code>npm run dev   # node --watch src/server.js
# หรือ
npm start     # node src/server.js</code></pre>

    <p>เปิด <code>http://localhost:3001/api/health</code> → ควรได้ <code>{ "ok": true }</code></p>

    <h3>2) Endpoints</h3>
    <p><span class="badge">Base path: /api</span></p>
    <table>
      <thead><tr><th style="width:90px">Method</th><th>Path</th><th>ใช้ทำอะไร</th></tr></thead>
      <tbody>
        <tr><td>GET</td><td>/api/health</td><td>health check</td></tr>
        <tr><td>GET</td><td>/api/configs/:droneId</td><td>อ่าน config ของโดรน</td></tr>
        <tr><td>GET</td><td>/api/status/:droneId</td><td>อ่านสถานะ (อนุมานจาก config)</td></tr>
        <tr><td>GET</td><td>/api/logs/:droneId</td><td>ดู temperature logs</td></tr>
        <tr><td>POST</td><td>/api/logs</td><td>เพิ่ม temperature log</td></tr>
      </tbody>
    </table>

    <p>ตัวอย่าง Body สำหรับ <code>POST /api/logs</code></p>
<pre><code>{
  "drone_id": 3001,
  "drone_name": "Dot Dot So",
  "country": "Bharat",
  "celsius": 45
}</code></pre>

    <h3>3) ทดสอบเร็ว (curl)</h3>
    <p><b>Linux/macOS Terminal</b></p>
<pre><code>curl http://localhost:3001/api/health
curl http://localhost:3001/api/configs/3001
curl -X POST http://localhost:3001/api/logs \
  -H "Content-Type: application/json" \
  -d '{"drone_id":3001,"drone_name":"Dot Dot So","country":"Bharat","celsius":45}'</code></pre>

    <p><b>Windows PowerShell (แนะนำใช้ไฟล์เพื่อเลี่ยงปัญหา quote)</b></p>
<pre><code>Set-Content -Path payload.json -Value '{"drone_id":3001,"drone_name":"Dot Dot So","country":"Bharat","celsius":45}'
curl.exe -X POST "http://localhost:3001/api/logs" -H "Content-Type: application/json" --data-binary "@payload.json"</code></pre>

    <h3>4) Deploy (ของเราใช้ Render)</h3>
    <div class="kv">
      <div>Root Directory</div><div><code>api</code></div>
      <div>Build Command</div><div><code>npm install</code></div>
      <div>Start Command</div><div><code>node src/server.js</code></div>
      <div>Environment Variables</div><div>
        <code>CONFIG_URL=&lt;YOUR_APPS_SCRIPT_EXEC_URL&gt;</code><br>
        <code>LOG_URL=https://app-tracking.pockethost.io/api/collections/drone_logs/records</code><br>
        <code>LOG_API_TOKEN=20250901efx</code><br>
        <span class="small">(ไม่ต้องตั้ง <code>PORT</code> เอง ให้ Express อ่าน <code>process.env.PORT</code>)</span>
      </div>
    </div>
    <p><b>Public URL (ตัวอย่างของเรา):</b> <a href="https://drone-assignments.onrender.com" target="_blank" rel="noopener">https://drone-assignments.onrender.com</a></p>
    <p>ทดสอบ: <a href="https://drone-assignments.onrender.com/api/health" target="_blank" rel="noopener">/api/health</a></p>

    <p><b>ถ้าอยากให้หน้ารากไม่ขึ้น “Cannot GET /”</b> ใส่ route เล็ก ๆ เพิ่ม:</p>
<pre><code>app.get('/', (_req, res) =&gt; res.type('text/plain').send('Drone API is live. See /api/health'));</code></pre>
  </div>

  <div class="card" id="a2">
    <h2>✅ Assignment #2 — Frontend (Next.js Dashboard)</h2>
    <h3>1) รันในเครื่อง (Local Dev)</h3>
<pre><code>cd web
npm install</code></pre>

    <p>สร้าง <code>web/.env.local</code>:</p>
<pre><code># dev ในเครื่อง ให้ชี้ไป API ที่รันโลคัล
NEXT_PUBLIC_API_BASE=http://localhost:3001/api
NEXT_PUBLIC_DRONE_ID=3001</code></pre>

    <p>รัน:</p>
<pre><code>npm run dev</code></pre>

    <p>เปิด <a href="http://localhost:3000/config" target="_blank" rel="noopener">/config</a>, <a href="http://localhost:3000/submit" target="_blank" rel="noopener">/submit</a>, <a href="http://localhost:3000/logs" target="_blank" rel="noopener">/logs</a></p>

    <h3>2) หน้าต้องมี (Pages)</h3>
    <ul>
      <li><b>/config</b>: ดึง config จาก API แล้ว <b>save ลง localStorage</b></li>
      <li><b>/submit</b>: ฟอร์มใส่ °C → <code>POST /api/logs</code> (ดึง id/name/country จาก config ใน localStorage)</li>
      <li><b>/logs</b>: ตาราง 5 คอลัมน์ (<code>Created, Country, Drone ID, Drone Name, Celsius</code>) + ปุ่ม <b>Prev/Next</b> (12 แถว/หน้า)</li>
    </ul>
    <p class="small">UI ใช้ธีม Dark Dashboard อยู่ใน <code>styles/globals.css</code> (การ์ดโค้งมน, ปุ่ม gradient, auto dark mode)</p>

    <h3>3) Deploy (ของเราใช้ Vercel)</h3>
    <ul>
      <li>Add New Project → Import GitHub repo → <b>Root Directory = <code>web</code></b></li>
      <li><b>Environment Variables</b> (Production &amp; Preview):
        <div class="kv" style="margin-top:6px">
          <div>NEXT_PUBLIC_DRONE_ID</div><div><code>3001</code></div>
          <div>NEXT_PUBLIC_API_BASE</div><div><code>https://drone-assignments.onrender.com/api</code> ← ชี้ API ที่ Render</div>
        </div>
      </li>
      <li>กด <b>Deploy</b></li>
    </ul>
    <p><b>Production URL (ของเรา):</b> <a href="https://drone-assignments.vercel.app" target="_blank" rel="noopener">https://drone-assignments.vercel.app</a></p>

    <h3>4) เช็คลิสต์ “ผ่านงาน A2”</h3>
    <ul>
      <li>เปิด <a href="https://drone-assignments.vercel.app/config" target="_blank" rel="noopener">/config</a> → เห็นค่าจาก API จริง ✅</li>
      <li>เปิด <a href="https://drone-assignments.vercel.app/submit" target="_blank" rel="noopener">/submit</a> → กรอก <code>45</code> → ได้ข้อความ <b>Submitted!</b> ✅</li>
      <li>เปิด <a href="https://drone-assignments.vercel.app/logs" target="_blank" rel="noopener">/logs</a> → เห็นรายการล่าสุดที่เพิ่งส่ง (เรียงล่าสุดก่อน) + <b>Prev/Next</b> ทำงาน ✅</li>
    </ul>

    <h3>Troubleshooting (สั้น ๆ)</h3>
    <ul>
      <li><b>/config</b> โหลดไม่ได้บน Vercel → เช็ก <code>NEXT_PUBLIC_API_BASE</code> ต้องเป็นโดเมนสาธารณะของ API (ไม่ใช่ localhost)</li>
      <li><b>CORS error</b> → ใน Express ต้องมี <code>app.use(cors())</code> ก่อนประกาศ routes</li>
      <li><b>PowerShell POST JSON พัง</b> → ใช้ไฟล์ <code>payload.json</code> + <code>--data-binary</code></li>
      <li><b>Render ช้า/หลับ</b> → ครั้งแรกหลังหลับ (free tier) อาจรอ 10–30 วิ</li>
      <li><b>404 / บน API</b> → ปกติเรามีแค่ <code>/api/*</code> (เพิ่ม route root ได้ตามตัวอย่าง)</li>
    </ul>
  </div>

  <div class="card">
    <h2>คำสั่ง Git ที่ใช้บ่อย</h2>
<pre><code>git add -A
git commit -m "feat(web): dark dashboard theme + A2 done"
git push
# (push แล้ว Vercel จะ build/deploy ใหม่ให้อัตโนมัติ)</code></pre>
  </div>

  <div class="card">
    <h2>ตัวอย่างค่า ENV สรุปรวม</h2>
    <h3>api/.env (local)</h3>
<pre><code>PORT=3001
CONFIG_URL=&lt;YOUR_APPS_SCRIPT_EXEC_URL&gt;
LOG_URL=https://app-tracking.pockethost.io/api/collections/drone_logs/records
LOG_API_TOKEN=20250901efx</code></pre>

    <h3>Vercel → Project(web) → Environment Variables</h3>
<pre><code>NEXT_PUBLIC_DRONE_ID = 3001
NEXT_PUBLIC_API_BASE = https://drone-assignments.onrender.com/api</code></pre>
  </div>

  <p class="footer">Generated helper doc • You can copy this file into your repo as README.html</p>
</main>
</body>
</html>
