<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
Drone Assignments (A1: API, A2: Web) — Simple README
</head>
<body>
<main>
  <h1>Drone Assignments (A1: API, A2: Web)</h1>

  <h2>Production</h2>
  <ul>
    <li>API: <code>https://drone-assignments.onrender.com</code></li>
    <li>Web: <code>https://drone-assignments.vercel.app</code></li>
    <li>Drone ID ตัวอย่าง: <code>3001</code></li>
  </ul>

  <hr>

  <h2>A1 — API (Node.js + Express)</h2>

  <h3>รันในเครื่อง (3 ขั้น)</h3>
  <pre><code>cd api
npm install</code></pre>

  <p>สร้างไฟล์ <code>api/.env</code> ใส่ค่า:</p>
  <pre><code>PORT=3001
CONFIG_URL=&lt;ลิงก์ Google Apps Script /exec&gt;
LOG_URL=https://app-tracking.pockethost.io/api/collections/drone_logs/records
LOG_API_TOKEN=20250901efx</code></pre>

  <p>เริ่มรัน:</p>
  <pre><code>npm run dev   # หรือ npm start</code></pre>

  <p>ทดสอบ: เปิด <code>http://localhost:3001/api/health</code> → ต้องได้ <code>{"ok":true}</code></p>

  <h3>Endpoints ที่ใช้</h3>
  <ul>
    <li>GET /api/health</li>
    <li>GET /api/configs/:droneId</li>
    <li>GET /api/status/:droneId</li>
    <li>GET /api/logs/:droneId</li>
    <li>POST /api/logs (body ตัวอย่าง)</li>
  </ul>

  <pre><code>{ "drone_id":3001, "drone_name":"Dot Dot So", "country":"Bharat", "celsius":45 }</code></pre>

  <h3>ทดสอบเร็ว (PowerShell แนะนำแบบไฟล์)</h3>
  <pre><code>Set-Content payload.json '{"drone_id":3001,"drone_name":"Dot Dot So","country":"Bharat","celsius":45}'
curl.exe -X POST "http://localhost:3001/api/logs" -H "Content-Type: application/json" --data-binary "@payload.json"</code></pre>

  <h3>Deploy แบบสั้น (Render)</h3>
  <ul>
    <li>Root Directory: <code>api</code></li>
    <li>Build: <code>npm install</code></li>
    <li>Start: <code>node src/server.js</code></li>
    <li>ENV: ใส่ <code>CONFIG_URL</code>, <code>LOG_URL</code>, <code>LOG_API_TOKEN</code> (ไม่ต้องใส่ PORT)</li>
    <li>ทดสอบ: <code>https://&lt;ชื่อบริการ&gt;.onrender.com/api/health</code></li>
  </ul>

  <hr>

  <h2>A2 — Web (Next.js)</h2>

  <h3>รันในเครื่อง (3 ขั้น)</h3>
  <pre><code>cd web
npm install</code></pre>

  <p>สร้างไฟล์ <code>web/.env.local</code> ใส่ค่า:</p>
  <pre><code>NEXT_PUBLIC_API_BASE=http://localhost:3001/api
NEXT_PUBLIC_DRONE_ID=3001</code></pre>

  <p>เริ่มรัน:</p>
  <pre><code>npm run dev</code></pre>

  <p>เปิดดู: <code>/config</code> · <code>/submit</code> · <code>/logs</code> ที่ <code>http://localhost:3000</code></p>

  <h3>หน้าที่ต้องมี</h3>
  <ul>
    <li>/config ดึง config แล้วเซฟลง localStorage</li>
    <li>/submit กรอก °C แล้วส่ง POST /api/logs</li>
    <li>/logs ตาราง 5 คอลัมน์ + เปลี่ยนหน้าได้ (12 แถว/หน้า)</li>
  </ul>

  <h3>Deploy แบบสั้น (Vercel)</h3>
  <ul>
    <li>Import repo → Root Directory = <code>web</code></li>
    <li>ENV (Production &amp; Preview):
      <ul>
        <li><code>NEXT_PUBLIC_DRONE_ID=3001</code></li>
        <li><code>NEXT_PUBLIC_API_BASE=https://drone-assignments.onrender.com/api</code></li>
      </ul>
    </li>
    <li>Deploy แล้วทดสอบ <code>/config</code>, <code>/submit</code>, <code>/logs</code></li>
  </ul>

  <h3>เช็คลิสต์จบงาน A2</h3>
  <ul>
    <li>/config ขึ้นข้อมูลจริง</li>
    <li>/submit กรอก 45 แล้วขึ้น “Submitted!”</li>
    <li>/logs เห็นแถวล่าสุดและกด Next/Prev ได้</li>
  </ul>

  <hr>

  <h2>Git ที่ต้องใช้ประจำ</h2>
  <pre><code>git add -A
git commit -m "docs: update readme / finish A1 A2"
git push</code></pre>

</main>
</body>
</html>
