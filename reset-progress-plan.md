# Plan: Reset Progress Button

## Overview

Tambah butang "Reset Progress" di dalam panel Module Tracker, bersebelahan tajuk "Module Tracker". Apabila diklik, butang ini akan memaparkan dialog pengesahan tersuai. Jika pelajar mengesahkan, semua progress topik akan dikosongkan (kembali ke "Belum Mula") manakala nama pelajar kekal. Dashboard akan dikemaskini serta-merta tanpa reload halaman.

**Skop:**
- Butang "Reset Progress" di header Module Tracker
- Dialog pengesahan tersuai (bukan `window.confirm()` asli)
- Fungsi reset yang padam `cybersec_progress` dari localStorage
- Render semula Module Tracker dan Overview selepas reset

**Bukan skop:**
- Reset nama pelajar
- Sebarang perubahan pada data topik atau logik tab

---

## Sub-Task 1 — Tambah HTML Dialog Pengesahan

**Status:** [x] done

**Intent:**
Cipta markup HTML untuk dialog pengesahan reset. Dialog ini menggunakan corak overlay yang sama seperti `name-modal-overlay` yang sedia ada — `position: fixed`, `z-index` tinggi, overlay gelap, dan kotak dialog di tengah.

**Expected Outcomes:**
- Terdapat elemen `#resetConfirmOverlay` dalam `index.html` dengan overlay dan kotak dialog
- Dialog mengandungi: mesej pengesahan, butang "Ya, Reset" (destructive), dan butang "Batal"
- Dialog tersembunyi secara default (class `hidden`)
- Butang "Reset Progress" ditambah dalam `.tracker-header` di sebelah tajuk

**Todo List:**
1. Dalam `index.html`, tambah `<button id="resetProgressBtn">` di dalam `.tracker-header`, selepas elemen `<p class="tracker-subtitle">`.
2. Tambah markup dialog `<div id="resetConfirmOverlay" class="confirm-overlay hidden">` selepas `name-modal-overlay`, mengandungi:
   - Ikon amaran (`fa-solid fa-triangle-exclamation`)
   - Tajuk dialog
   - Teks penerangan ringkas
   - Butang "Ya, Reset" (`id="resetConfirmYes"`)
   - Butang "Batal" (`id="resetConfirmCancel"`)

**Relevant Context:**
- `index.html` baris 159–162: struktur `.tracker-header` semasa
- `index.html` baris 22–42: corak markup `name-modal-overlay` untuk rujukan
- `index.html` baris 151–167: keseluruhan panel Module Tracker

---

## Sub-Task 2 — Tambah CSS untuk Dialog dan Butang Reset

**Status:** [x] done

**Intent:**
Cipta gaya untuk dialog pengesahan dan butang reset menggunakan CSS variables yang sedia ada. Butang reset menggunakan warna merah/bahaya (`#ef4444`) kerana ia adalah tindakan destructive — warna ini tidak digunakan dalam dashboard sedia ada tetapi konsisten dengan konvensyen UI standard.

**Expected Outcomes:**
- `.confirm-overlay` berkelakuan sama seperti `.name-modal-overlay` (position fixed, overlay gelap, tengah)
- Kotak dialog `.confirm-modal` bergaya konsisten dengan `.name-modal` (bg surface, border, border-radius, shadow)
- Butang "Ya, Reset" (`.btn-danger`) berwarna merah dengan hover state
- Butang "Batal" (`.btn-cancel`) bergaya neutral/secondary
- `.tracker-header` diubah suai ke `display: flex; justify-content: space-between; align-items: center`
- Butang `#resetProgressBtn` bergaya kecil dan subtle (serupa `.btn-mula` tapi warna berbeza)

**Todo List:**
1. Dalam `css/style.css`, kemaskini `.tracker-header` untuk `display: flex; justify-content: space-between; align-items: flex-start` (atau `center`).
2. Tambah style untuk `#resetProgressBtn` — saiz kecil, warna subtle-red (guna `rgba(239, 68, 68, 0.15)` untuk background, `#ef4444` untuk text dan border).
3. Tambah style `.confirm-overlay` — salinan struktur `.name-modal-overlay`.
4. Tambah style `.confirm-modal` — salinan struktur `.name-modal` dengan lebar lebih kecil (~360px).
5. Tambah style `.btn-danger` (merah penuh) dan `.btn-cancel` (neutral, serupa `.btn-mula`) untuk butang dalam dialog.
6. Pastikan `.confirm-overlay.hidden { display: none; }` wujud.

**Relevant Context:**
- `css/style.css` baris 523–544: gaya `.tracker-header` dan `.tracker-title` semasa
- `css/style.css` baris 414–435: gaya `.btn-mula` untuk rujukan corak butang
- `css/style.css` baris 726–828: gaya `.name-modal-overlay` dan `.name-modal` untuk rujukan corak dialog
- CSS variables: `--bg-surface`, `--bg-elevated`, `--accent`, `--border`, `--text-primary`, `--text-muted`

---

## Sub-Task 3 — Tambah JavaScript Logik Reset

**Status:** [x] done

**Intent:**
Tambah fungsi `resetProgress()` dalam `js/app.js` dan logik untuk buka/tutup dialog pengesahan. Fungsi reset hanya memadamkan key `STORAGE_KEY` ("cybersec_progress") dari localStorage, kemudian memanggil `renderModuleTracker()` dan `renderOverview()` untuk kemaskini UI serta-merta.

**Expected Outcomes:**
- Klik butang `#resetProgressBtn` membuka `#resetConfirmOverlay` (buang class `hidden`)
- Klik `#resetConfirmCancel` atau klik di luar kotak dialog menutup overlay (tambah class `hidden`)
- Klik `#resetConfirmYes` menjalankan reset: padam `localStorage[STORAGE_KEY]`, tutup dialog, render semula kedua-dua panel
- Nama pelajar (`cybersec_student_name`) tidak disentuh langsung
- Semua event listener didaftarkan dalam blok `DOMContentLoaded` yang sedia ada

**Todo List:**
1. Dalam `js/app.js`, tambah fungsi `resetProgress()` yang memanggil `localStorage.removeItem(STORAGE_KEY)`.
2. Dalam blok `DOMContentLoaded`, tambah event listener pada `#resetProgressBtn` untuk tunjuk `#resetConfirmOverlay`.
3. Tambah event listener pada `#resetConfirmCancel` untuk sembunyi overlay.
4. Tambah event listener pada `#resetConfirmYes` untuk: panggil `resetProgress()`, sembunyi overlay, panggil `renderModuleTracker()` dan `renderOverview()`.
5. Tambah event listener pada `#resetConfirmOverlay` (klik di luar kotak) untuk sembunyi overlay — pastikan klik di dalam `.confirm-modal` tidak trigger tutup.

**Relevant Context:**
- `js/app.js` baris 12: `const STORAGE_KEY = "cybersec_progress"`
- `js/app.js` baris 225: `const STUDENT_NAME_KEY = "cybersec_student_name"` — JANGAN padam ini
- `js/app.js` baris 271–293: blok `DOMContentLoaded` untuk tambah event listener baru
- `js/app.js` baris 232–268: corak `initNameModal()` untuk rujukan cara urus overlay
