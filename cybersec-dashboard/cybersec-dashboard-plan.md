# Cybersecurity Fundamentals Dashboard — Semester 2

## Overview

Bina sebuah **dashboard statik satu halaman** menggunakan **HTML + CSS + Vanilla JavaScript** untuk pelajar subjek Cybersecurity Fundamentals Semester 2. Dashboard ini merangkumi dua feature utama: **Overview Panel** dan **Module Tracker**.

**Skop:**
- Fail statik dalam folder `cybersec-dashboard/`
- Semua data hardcode dalam JavaScript
- Tiada backend, tiada database — data disimpan dalam `localStorage`
- Reka bentuk responsif, tema gelap (dark) beridentiti cybersecurity

**Bukan dalam skop:**
- Login / authentication
- Quiz / self-assessment (akan dibuat kemudian)
- Sambungan ke API atau server

---

## Struktur Folder

```
cybersec-dashboard/
├── index.html
├── css/
│   └── style.css
└── js/
    ├── data.js       ← data topik & progress
    └── app.js        ← logik paparan & localStorage
```

## CDN yang Digunakan

- **Font Awesome 6** (ikon): `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css`
- **Google Fonts** (Inter): `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap`

---

## Sub-Task 1 — Struktur Asas & Tema Dashboard

**Intent:**
Bina kerangka HTML, CSS asas, dan tema visual untuk keseluruhan dashboard. Ini menjadi asas kepada semua sub-task seterusnya.

**Expected Outcomes:**
- Folder `cybersec-dashboard/` dengan struktur fail yang betul
- Header dengan tajuk "Cybersecurity Fundamentals" dan nama/salam pelajar
- Navigasi tab ringkas: **Overview** dan **Module Tracker**
- Tema dark dengan warna aksen hijau/cyan (identiti cybersecurity)
- Responsif pada skrin desktop dan tablet

**Todo List:**
- [x] Cipta folder `cybersec-dashboard/` dengan subfolder `css/` dan `js/`
- [x] Cipta `index.html` dengan CDN Font Awesome dan Google Fonts
- [x] Bina header: tajuk "Cybersecurity Fundamentals", subtitle "Semester 2", nama pelajar (dari localStorage atau input)
- [x] Bina navigasi 2 tab: "Overview" dan "Module Tracker"
- [x] Buat `css/style.css` dengan tema dark (`#0f172a`, `#1e293b`), warna aksen `#00ff9d` (hijau neon)
- [x] Tambah JavaScript asas untuk fungsi tukar tab (show/hide panel)

**Relevant Context:**
- Ikut corak tab-switching dari `cisec-dashboard.html` — guna `display: none / block` untuk tukar antara panel
- Urutan `<script>` dalam HTML: `data.js` → `app.js`
- Tema warna: latar `#0f172a` (biru gelap), kad `#1e293b`, aksen `#00ff9d`

**Status:** [x] done

---

## Sub-Task 2 — Data & localStorage Setup

**Intent:**
Sediakan semua data topik Cybersecurity dan logik simpan/baca status progress menggunakan `localStorage`. Ini adalah lapisan data yang digunakan oleh Sub-Task 3 dan 4.

**Expected Outcomes:**
- Fail `js/data.js` mengandungi 8 topik Cybersecurity Fundamentals
- Setiap topik mempunyai: id, nama topik, deskripsi ringkas, ikon, dan status default
- Fail `js/app.js` mengandungi fungsi baca/tulis `localStorage` untuk simpan status progress pelajar
- Data progress dikekalkan apabila halaman di-refresh

**Todo List:**
- [x] Cipta `js/data.js` dengan array `topics` (8 topik):
  - `cia-triad` — CIA Triad (Confidentiality, Integrity, Availability)
  - `threats-attacks` — Types of Threats & Attacks
  - `cryptography` — Cryptography Basics
  - `network-security` — Network Security
  - `malware` — Malware & Ransomware
  - `social-engineering` — Social Engineering
  - `access-control` — Access Control & Authentication
  - `incident-response` — Incident Response
- [x] Setiap topik ada field: `{ id, title, description, icon, status }` — status default: `"not-started"`
- [x] Cipta fungsi `loadProgress()` dalam `app.js` — baca dari `localStorage`, merge dengan data default
- [x] Cipta fungsi `saveProgress(topicId, newStatus)` dalam `app.js` — tulis ke `localStorage`

**Relevant Context:**
- Key `localStorage`: `"cybersec_progress"` — simpan sebagai JSON string
- Nilai status yang sah: `"not-started"`, `"in-progress"`, `"completed"`
- Fungsi ini akan dipanggil oleh Sub-Task 3 (Overview) dan Sub-Task 4 (Module Tracker)

**Status:** [x] done

---

## Sub-Task 3 — Feature 1: Overview Panel

**Intent:**
Bina panel Overview yang dipaparkan pertama kali apabila dashboard dibuka. Panel ini memberi gambaran keseluruhan progress pelajar secara sepintas lalu.

**Expected Outcomes:**
- Salam peribadi: "Selamat datang, [Nama Pelajar]!"
- 3 kad statistik: Topik Siap, Topik Dalam Progress, Topik Belum Mula
- Progress bar keseluruhan menunjukkan % topik yang telah siap
- Seksyen "Topik Seterusnya" — papar 1–2 topik yang belum siap dengan butang "Mula Belajar"
- Klik butang "Mula Belajar" menghala ke tab Module Tracker

**Todo List:**
- [x] Bina struktur HTML panel Overview dalam `index.html`
- [x] Buat 3 kad statistik (Siap / Dalam Progress / Belum Mula) dengan ikon dan nombor dinamik
- [x] Buat progress bar HTML/CSS dengan label "X daripada 8 topik siap (X%)"
- [x] Buat seksyen "Topik Seterusnya" — tapis topik `not-started` atau `in-progress`, papar maksimum 2
- [x] Tambah fungsi `renderOverview()` dalam `app.js` yang kira statistik dari data progress dan kemaskini DOM
- [x] Panggil `renderOverview()` apabila tab Overview diklik dan semasa halaman dimuatkan

**Relevant Context:**
- Gunakan data dari `loadProgress()` (Sub-Task 2) untuk kira semua nilai
- Progress bar: `width` dikira sebagai `(siap / 8) * 100` peratus
- Kad statistik menggunakan warna: hijau (siap), kuning (dalam progress), kelabu (belum mula)
- Butang "Mula Belajar" pada klik: tukar ke tab Module Tracker

**Status:** [x] done

---

## Sub-Task 4 — Feature 2: Module Tracker

**Intent:**
Bina panel Module Tracker yang memaparkan semua 8 topik Cybersecurity dalam format kad, dengan fungsi kemaskini status progress secara interaktif.

**Expected Outcomes:**
- 8 kad topik tersusun dalam grid (2 atau 3 kolum)
- Setiap kad papar: ikon, nama topik, deskripsi ringkas, badge status, dan dropdown tukar status
- Badge status berwarna berbeza: Belum Mula (kelabu), Dalam Progress (kuning), Siap (hijau)
- Pelajar boleh tukar status topik melalui dropdown — perubahan disimpan ke `localStorage` serta-merta
- Panel Overview dikemaskini secara automatik selepas status diubah

**Todo List:**
- [x] Bina fungsi `renderModuleTracker()` dalam `app.js` — jana kad HTML secara dinamik dari array `topics`
- [x] Setiap kad ada: ikon Font Awesome, tajuk topik, deskripsi 1 baris, badge status, dan `<select>` dropdown
- [x] Dropdown pilihan: "Belum Mula", "Dalam Progress", "Siap"
- [x] Tambah event listener pada dropdown — apabila nilai berubah, panggil `saveProgress()` dan `renderOverview()`
- [x] Gunakan CSS grid untuk susun kad (auto-fill, minmax 280px)
- [x] Kad yang status "Siap" diberi border hijau dan sedikit opacity berbeza untuk visual feedback

**Relevant Context:**
- Fungsi `renderModuleTracker()` membaca dari `loadProgress()` (Sub-Task 2)
- Pastikan dropdown nilai semasa sepadan dengan status dalam `localStorage`
- Kemaskini `renderOverview()` selepas setiap perubahan status supaya statistik sentiasa segar
- Ikut corak kad dari `cisec-dashboard.html` untuk gaya kad

**Status:** [x] done

---

## Sub-Task 5 — Kemasan Akhir & Polish UI

**Intent:**
Pastikan keseluruhan dashboard kelihatan konsisten, berfungsi dengan baik, dan memberikan pengalaman pengguna yang baik sebelum diserahkan.

**Expected Outcomes:**
- Nama pelajar boleh ditetapkan (input nama pada kali pertama buka dashboard)
- Semua elemen menggunakan warna dan saiz yang konsisten
- Animasi ringkas pada kad (hover effect, transition)
- Footer ringkas memaparkan nama subjek dan semester
- Semua fungsi JavaScript berfungsi tanpa ralat konsol

**Todo List:**
- [x] Tambah prompt/modal ringkas untuk pelajar masukkan nama mereka pada kali pertama (simpan ke `localStorage`)
- [x] Tambah CSS transition pada kad dan butang (hover effects)
- [x] Tambah footer: "Cybersecurity Fundamentals — Semester 2 | © 2025"
- [x] Semak semua fungsi berfungsi: tukar tab, kemaskini status, refresh halaman (data kekal)
- [x] Pastikan urutan `<script>` betul dalam `index.html`: `data.js` → `app.js`

**Relevant Context:**
- Nama pelajar disimpan dalam `localStorage` dengan key `"cybersec_student_name"`
- Jika nama tiada dalam `localStorage`, papar input nama sebelum dashboard dimuatkan
- Semak konsol pelayar untuk pastikan tiada JavaScript error

**Status:** [x] done
