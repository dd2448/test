/**
 * js/app.js
 * Cybersecurity Fundamentals Dashboard — Semester 2
 *
 * Mengandungi:
 *   - loadProgress()        — baca status dari localStorage, merge dengan data default
 *   - saveProgress()        — simpan status ke localStorage
 *   - renderOverview()      — kemaskini DOM panel Overview   (Sub-Task 3)
 *   - renderModuleTracker() — jana kad topik secara dinamik  (Sub-Task 4)
 */

const STORAGE_KEY = "cybersec_progress";
const VALID_STATUSES = ["not-started", "in-progress", "completed"];

/**
 * loadProgress()
 * Baca progress dari localStorage dan merge dengan array topics default.
 * Mengembalikan salinan baru array topics dengan status terkini dari localStorage.
 *
 * @returns {Array} - Array topik dengan status yang telah dikemaskini.
 */
function loadProgress() {
  let saved = {};

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      saved = JSON.parse(raw);
    }
  } catch (e) {
    // localStorage tidak tersedia atau data rosak — guna data default
    console.warn("loadProgress: gagal baca localStorage.", e);
    saved = {};
  }

  return topics.map(function (topic) {
    const savedStatus = saved[topic.id];
    const status =
      savedStatus && VALID_STATUSES.includes(savedStatus)
        ? savedStatus
        : topic.status;
    return Object.assign({}, topic, { status: status });
  });
}

/**
 * saveProgress(topicId, newStatus)
 * Simpan status baru untuk satu topik ke localStorage.
 * Hanya status yang sah ("not-started", "in-progress", "completed") diterima.
 *
 * @param {string} topicId   - ID topik (contoh: "cia-triad")
 * @param {string} newStatus - Status baru untuk topik tersebut
 */
function saveProgress(topicId, newStatus) {
  if (!VALID_STATUSES.includes(newStatus)) {
    console.warn('saveProgress: status tidak sah — "' + newStatus + '"');
    return;
  }

  let saved = {};

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      saved = JSON.parse(raw);
    }
  } catch (e) {
    console.warn("saveProgress: gagal baca localStorage semasa mengemas kini.", e);
    saved = {};
  }

  saved[topicId] = newStatus;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  } catch (e) {
    console.error("saveProgress: gagal tulis ke localStorage.", e);
  }
}

/**
 * renderOverview()
 * Kira statistik dari loadProgress() dan kemaskini DOM panel Overview.
 * Dipanggil semasa halaman dimuatkan dan apabila tab Overview diklik.
 */
function renderOverview() {
  var progress = loadProgress();
  var total = progress.length; // 8

  var completed   = 0;
  var inProgress  = 0;
  var notStarted  = 0;

  progress.forEach(function (topic) {
    if (topic.status === "completed")   { completed++; }
    else if (topic.status === "in-progress") { inProgress++; }
    else                                { notStarted++; }
  });

  var pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  // Kemaskini kad statistik
  document.getElementById("statCompleted").textContent  = completed;
  document.getElementById("statInProgress").textContent = inProgress;
  document.getElementById("statNotStarted").textContent = notStarted;

  // Kemaskini progress bar
  document.getElementById("progressBarFill").style.width = pct + "%";
  document.getElementById("progressLabel").textContent   =
    completed + " daripada " + total + " topik siap (" + pct + "%)";

  // Kemaskini nama pelajar dalam salam
  var studentName = localStorage.getItem("cybersec_student_name") || "Pelajar";
  var nameEl = document.getElementById("overviewStudentName");
  if (nameEl) { nameEl.textContent = studentName; }

  // Juga kemaskini nama dalam header
  var headerName = document.getElementById("studentName");
  if (headerName) { headerName.textContent = studentName; }

  // Bina seksyen Topik Seterusnya (topik not-started atau in-progress, maksimum 2)
  var nextTopics = progress
    .filter(function (t) { return t.status === "not-started" || t.status === "in-progress"; })
    .slice(0, 2);

  var listEl = document.getElementById("nextTopicsList");
  if (!listEl) { return; }

  if (nextTopics.length === 0) {
    listEl.innerHTML =
      '<p class="next-topics-empty">' +
        '<i class="fa-solid fa-circle-check"></i>' +
        ' Tahniah! Semua topik telah siap.' +
      '</p>';
    return;
  }

  var statusLabel = { "not-started": "Belum Mula", "in-progress": "Dalam Progress" };

  listEl.innerHTML = nextTopics.map(function (topic) {
    return (
      '<div class="next-topic-card">' +
        '<div class="next-topic-card__info">' +
          '<div class="next-topic-card__icon"><i class="' + topic.icon + '"></i></div>' +
          '<div class="next-topic-card__text">' +
            '<span class="next-topic-card__title">' + topic.title + '</span>' +
            '<span class="next-topic-card__status">' + (statusLabel[topic.status] || topic.status) + '</span>' +
          '</div>' +
        '</div>' +
        '<button class="btn-mula" data-topic-id="' + topic.id + '">' +
          '<i class="fa-solid fa-play"></i> Mula Belajar' +
        '</button>' +
      '</div>'
    );
  }).join("");

  // Tambah event listener pada setiap butang "Mula Belajar"
  listEl.querySelectorAll(".btn-mula").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (typeof window.switchTab === "function") {
        window.switchTab("tracker");
      }
    });
  });
}

/**
 * renderModuleTracker()
 * Jana 8 kad topik secara dinamik dari array topics ke dalam #moduleGrid.
 * Setiap kad mempunyai: ikon, tajuk, deskripsi, badge status, dan <select> dropdown.
 * Dipanggil semasa halaman dimuatkan dan apabila tab Module Tracker diklik.
 */
function renderModuleTracker() {
  var grid = document.getElementById("moduleGrid");
  if (!grid) { return; }

  var progress = loadProgress();

  var statusLabel = {
    "not-started": "Belum Mula",
    "in-progress":  "Dalam Progress",
    "completed":    "Siap"
  };

  grid.innerHTML = progress.map(function (topic) {
    var isCompleted = topic.status === "completed";
    var cardClass   = "module-card" + (isCompleted ? " module-card--completed" : "");

    return (
      '<div class="' + cardClass + '" data-topic-id="' + topic.id + '">' +
        '<div class="module-card__header">' +
          '<div class="module-card__icon"><i class="' + topic.icon + '"></i></div>' +
          '<span class="module-card__badge module-card__badge--' + topic.status + '">' +
            statusLabel[topic.status] +
          '</span>' +
        '</div>' +
        '<div class="module-card__body">' +
          '<h3 class="module-card__title">' + topic.title + '</h3>' +
          '<p class="module-card__desc">' + topic.description + '</p>' +
        '</div>' +
        '<div class="module-card__footer">' +
          '<label class="module-card__select-label" for="select-' + topic.id + '">Status:</label>' +
          '<select class="module-card__select" id="select-' + topic.id + '" data-topic-id="' + topic.id + '">' +
            '<option value="not-started"' + (topic.status === "not-started" ? " selected" : "") + '>Belum Mula</option>' +
            '<option value="in-progress"' + (topic.status === "in-progress"  ? " selected" : "") + '>Dalam Progress</option>' +
            '<option value="completed"'   + (topic.status === "completed"    ? " selected" : "") + '>Siap</option>' +
          '</select>' +
        '</div>' +
      '</div>'
    );
  }).join("");

  // Tambah event listener pada setiap dropdown
  grid.querySelectorAll(".module-card__select").forEach(function (select) {
    select.addEventListener("change", function () {
      var topicId   = this.dataset.topicId;
      var newStatus = this.value;
      saveProgress(topicId, newStatus);
      renderModuleTracker();
      renderOverview();
    });
  });
}

const STUDENT_NAME_KEY = "cybersec_student_name";

/**
 * initNameModal()
 * Papar modal input nama jika tiada nama dalam localStorage.
 * Selepas nama disimpan, sembunyikan modal dan muatkan dashboard.
 */
function initNameModal() {
  var overlay = document.getElementById("nameModalOverlay");
  var form    = document.getElementById("nameModalForm");
  var input   = document.getElementById("nameModalInput");

  if (!overlay || !form || !input) { return; }

  var savedName = localStorage.getItem(STUDENT_NAME_KEY);

  if (savedName && savedName.trim().length > 0) {
    // Nama sudah ada — terus sembunyikan modal
    overlay.classList.add("hidden");
    return;
  }

  // Nama tiada — papar modal
  overlay.classList.remove("hidden");
  // Fokus pada input setelah modal dipaparkan
  setTimeout(function () { input.focus(); }, 50);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = input.value.trim();
    if (!name) { return; }

    try {
      localStorage.setItem(STUDENT_NAME_KEY, name);
    } catch (err) {
      console.warn("initNameModal: gagal simpan nama ke localStorage.", err);
    }

    overlay.classList.add("hidden");

    // Kemaskini nama di Overview dan Header
    renderOverview();
  });
}

/**
 * resetProgress()
 * Padam semua progress topik dari localStorage.
 * Nama pelajar kekal tidak disentuh.
 */
function resetProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.warn("resetProgress: gagal padam localStorage.", e);
  }
}

// ---- Inisialisasi: panggil renderOverview() dan renderModuleTracker() semasa halaman dimuatkan ----
document.addEventListener("DOMContentLoaded", function () {
  // Semak dan papar modal nama jika perlu
  initNameModal();

  renderOverview();
  renderModuleTracker();

  // Panggil semula apabila tab Overview diklik
  var tabOverview = document.getElementById("tab-overview");
  if (tabOverview) {
    tabOverview.addEventListener("click", function () {
      renderOverview();
    });
  }

  // Panggil semula apabila tab Module Tracker diklik
  var tabTracker = document.getElementById("tab-tracker");
  if (tabTracker) {
    tabTracker.addEventListener("click", function () {
      renderModuleTracker();
    });
  }

  // ---- Logik Reset Progress ----
  var resetBtn     = document.getElementById("resetProgressBtn");
  var confirmOverlay = document.getElementById("resetConfirmOverlay");
  var confirmYes   = document.getElementById("resetConfirmYes");
  var confirmCancel = document.getElementById("resetConfirmCancel");

  function openResetDialog() {
    if (confirmOverlay) { confirmOverlay.classList.remove("hidden"); }
  }

  function closeResetDialog() {
    if (confirmOverlay) { confirmOverlay.classList.add("hidden"); }
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", openResetDialog);
  }

  if (confirmCancel) {
    confirmCancel.addEventListener("click", closeResetDialog);
  }

  if (confirmYes) {
    confirmYes.addEventListener("click", function () {
      resetProgress();
      closeResetDialog();
      renderModuleTracker();
      renderOverview();
    });
  }

  // Klik di luar kotak dialog untuk tutup
  if (confirmOverlay) {
    confirmOverlay.addEventListener("click", function (e) {
      if (e.target === confirmOverlay) {
        closeResetDialog();
      }
    });
  }
});
