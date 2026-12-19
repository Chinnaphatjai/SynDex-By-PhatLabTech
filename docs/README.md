# SynDex — PhatLabTech

ดัชนีโครงสร้างโค้ดและ Logic ฉบับค้นหาไว แบบ Static Client-Side (Vanilla HTML/CSS/JS) รองรับ 4 มุมมอง (Search / Library / Learning Path / Cheat Sheet), ธีม Dark / Light / Sepia และระบบจัดการคุกกี้และพื้นที่จัดเก็บในเบราว์เซอร์ (localStorage)

## โครงสร้างโปรเจกต์
```
/
├─ index.html
├─ favicon.ico
├─ assets/
│  ├─ css/style.css
│  ├─ js/app.js
│  ├─ js/bg-effect.js
│  ├─ js/consent.js
│  └─ images/
│     ├─ favicon.png
│     ├─ syndex-icon.png
│     └─ syndex-logo.svg
├─ data/
│  ├─ python.js
│  ├─ javascript.js
│  └─ java.js
├─ docs/README.md
└─ scripts/validate-data.mjs
```

## การเพิ่มหรือแก้ไขข้อมูลคำสั่ง
1. แก้ไขไฟล์ภาษาใน `data/` (`window.SYNDEX_DATA.<lang> = [...]`)
2. ฟิลด์ที่ต้องมีในแต่ละ Object: `id`, `command`, `category`, `goals`, `summary`, `skeleton`, `pairings`, `traps`, `teachingNote`, `logicExercise` (`object` หรือ `null`)
3. หากเพิ่มภาษาใหม่ ให้เพิ่มรายการใน `LANG_META` ภายใน `assets/js/app.js` และเพิ่ม `<option>` ใน `index.html`

## การตรวจสอบข้อมูล
รันสคริปต์ตรวจสอบความครบถ้วนของฟิลด์, `id` ไม่ซ้ำ และโครงสร้าง `logicExercise`:
```bash
node scripts/validate-data.mjs
```

## Shareable URL & Browser History
รองรับ query string เช่น `?view=search&lang=python&id=for-loop&q=วนซ้ำ` โดยตัด `/index.html` ออกอัตโนมัติ และรองรับปุ่ม Back / Forward ของเบราว์เซอร์ (`pushState` / `popstate`)

## การเผยแพร่ขึ้น Cloudflare Pages
- Build command: เว้นว่าง
- Build output directory: `/`
- Security Headers: กำหนดในไฟล์ `_headers` ที่รากโปรเจกต์ (HSTS, CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`) โดย Cloudflare Pages จะนำไปใช้งานอัตโนมัติ
- ไฟล์ที่ต้องอัปโหลด: `index.html`, `favicon.ico`, `_headers`, `assets/` และ `data/`
- งดอัปโหลดโฟลเดอร์ `.agent/`, `docs/` และ `scripts/`
