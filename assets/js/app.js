/* =====================================================================
   SỔ TAY CHIẾN SĨ SỐ — LỮ ĐOÀN PHÒNG KHÔNG 210 – QUÂN KHU 1
   Hoạt động song song:
   1. Mở trực tiếp offline (file://) trên máy tính / màn hình trưng bày
   2. Quét mã QR trên điện thoại (HTTPS PWA: cài như App + tải 15 bài offline)
   ===================================================================== */

(function () {
  "use strict";

  const D = window.HANDBOOK_DATA;
  const I = window.UI_ICONS;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const IS_HTTP = location.protocol === "http:" || location.protocol === "https:";
  const IS_SECURE_SW =
    "serviceWorker" in navigator &&
    (location.protocol === "https:" || /^(localhost|127\.0\.0\.1)$/i.test(location.hostname));
  const AUDIO_CACHE = "sotay210-audio-v1";
  const MEDIA_CACHE = "sotay210-media-v1";
  const QR_STORAGE_KEY = "sotay210_qr_url";
  const KIOSK_IDLE_MS = 90000;

  // ---------- Utilities ----------
  function norm(s) {
    return (s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "d");
  }

  function esc(s) {
    return (s || "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  function isIOS() { return /iphone|ipad|ipod/i.test(navigator.userAgent); }
  function isStandalone() {
    return window.matchMedia?.("(display-mode: standalone)").matches || window.navigator.standalone === true;
  }

  function isInAppBrowser() {
    return /zalo|fban|fbav|messenger|instagram|line\//i.test(navigator.userAgent);
  }

  function isValidHttpUrl(val) {
    return /^https?:\/\/[^\s/$.?#].[^\s]*$/i.test((val || "").trim());
  }

  function getActiveShareUrl() {
    if (isValidHttpUrl(D.meta.shareUrl)) return D.meta.shareUrl.trim();
    try {
      const saved = localStorage.getItem(QR_STORAGE_KEY) || "";
      if (isValidHttpUrl(saved)) return saved.trim();
    } catch (_) {}
    if (IS_HTTP) return location.href.split("#")[0];
    return "";
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  // ---------- QR Code Generator (100% offline via qrcode.js) ----------
  function makeQrSvg(url, cellSize = 4, margin = 2) {
    if (typeof window.qrcode !== "function") return "<p style='font-size:12px;'>Thiếu thư viện QR</p>";
    try {
      const qr = window.qrcode(0, "M");
      qr.addData(url, "Byte");
      qr.make();
      return qr.createSvgTag({ cellSize, margin, scalable: true });
    } catch (_) {
      return "<p style='font-size:12px;'>Đường dẫn không hợp lệ</p>";
    }
  }

  function downloadQrPng(url) {
    if (typeof window.qrcode !== "function") return;
    const qr = window.qrcode(0, "M");
    qr.addData(url, "Byte");
    qr.make();
    const count = qr.getModuleCount();
    const pad = 48;
    const qrSize = 520;
    const cell = qrSize / count;
    const canvas = document.createElement("canvas");
    canvas.width = qrSize + pad * 2;
    canvas.height = qrSize + pad * 2 + 136;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "#152742";
    ctx.lineWidth = 8;
    ctx.strokeRect(14, 14, canvas.width - 28, canvas.height - 28);

    ctx.fillStyle = "#152742";
    ctx.font = "bold 30px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("SỔ TAY CHIẾN SĨ SỐ", canvas.width / 2, 60);

    ctx.fillStyle = "#A61C22";
    ctx.font = "bold 18px Arial, sans-serif";
    ctx.fillText(D.meta.unitFull, canvas.width / 2, 90);

    ctx.fillStyle = "#152742";
    const oy = 114;
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (qr.isDark(r, c)) {
          ctx.fillRect(Math.floor(pad + c * cell), Math.floor(oy + r * cell), Math.ceil(cell), Math.ceil(cell));
        }
      }
    }

    ctx.fillStyle = "#435066";
    ctx.font = "15px Arial, sans-serif";
    const txt = url.length > 52 ? url.slice(0, 50) + "..." : url;
    ctx.fillText(txt, canvas.width / 2, canvas.height - 46);
    ctx.fillStyle = "#6A778C";
    ctx.font = "14px Arial, sans-serif";
    ctx.fillText("Quét mã bằng camera hoặc Zalo để mở trên điện thoại", canvas.width / 2, canvas.height - 24);

    canvas.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "Ma-QR-So-tay-Lu-doan-210.png";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      showToast("Đã tải ảnh mã QR (PNG) về máy");
    });
  }

  // ---------- App State ----------
  const nowDate = new Date();
  const initialMonth = nowDate.getFullYear() === 2027 ? nowDate.getMonth() + 1 : 1;

  const state = {
    sectionId: "home",
    holidaysTab: "text",       // "text" | "poster"
    traditionTab: "summary",   // "summary" | "posters"
    dutiesTab: "part1",        // "part1" | "part2"
    knowledgeTab: "oaths",     // "oaths" | "disciplines" | "regimes" | "emulation"
    calendarTab: "image",      // "image" | "grid"
    calendarMonth: initialMonth,
    songFilter: "",
    currentSongIndex: 0,
    isPlaying: false,
    repeatMode: false,
    shuffleMode: false,
    largeLyrics: false,
    cachedSongs: new Set(),
    downloadingAll: false,
    userClearedAudio: false,
    syncBarDismissed: false,
    autoSyncRan: false,
    deferredInstallPrompt: null,
    quiz: { mode: "intro", count: 10, questions: [], index: 0, score: 0, answered: null, log: [] }
  };

  // ---------- DOM Cache ----------
  const dom = {
    brandHomeBtn: $("#brandHomeBtn"),
    mobileHomeBtn: $("#mobileHomeBtn"),
    searchInput: $("#searchInput"),
    searchClear: $("#searchClear"),
    searchResults: $("#searchResults"),
    navList: $("#navList"),
    mobileTabbar: $("#mobileTabbar"),
    sheetBackdrop: $("#sheetBackdrop"),
    moreSheet: $("#moreSheet"),
    sheetClose: $("#sheetClose"),
    sheetNav: $("#sheetNav"),
    mobileSearchInput: $("#mobileSearchInput"),
    mobileSearchResults: $("#mobileSearchResults"),
    topbarTitle: $("#topbarTitle"),
    contentScroll: $("#contentScroll"),
    pageCard: $("#pageCard"),
    prevBtn: $("#prevBtn"),
    nextBtn: $("#nextBtn"),
    pagerName: $("#pagerName"),
    pagerDots: $("#pagerDots"),
    audio: $("#audioPlayer"),
    miniPlayerBar: $("#miniPlayerBar"),
    miniPlayBtn: $("#miniPlayBtn"),
    miniPlayerTitle: $("#miniPlayerTitle"),
    mobileMiniPlayer: $("#mobileMiniPlayer"),
    mobileMiniPlayBtn: $("#mobileMiniPlayBtn"),
    mobileMiniOpenBtn: $("#mobileMiniOpenBtn"),
    mobileMiniTitle: $("#mobileMiniTitle"),
    mobileMiniNextBtn: $("#mobileMiniNextBtn"),
    qrModal: $("#qrModal"),
    qrClose: $("#qrClose"),
    qrSvgBox: $("#qrSvgBox"),
    qrUrlDisplay: $("#qrUrlDisplay"),
    qrUrlInput: $("#qrUrlInput"),
    qrHint: $("#qrHint"),
    installModal: $("#installModal"),
    installClose: $("#installClose"),
    installModalBody: $("#installModalBody"),
    lightbox: $("#lightbox"),
    lightboxImg: $("#lightboxImg"),
    lightboxCaption: $("#lightboxCaption"),
    lightboxClose: $("#lightboxClose"),
    syncBar: $("#syncBar"),
    syncBarText: $("#syncBarText"),
    syncBarFill: $("#syncBarFill"),
    syncBarClose: $("#syncBarClose"),
    offlineDot: $("#offlineDot"),
    offlineText: $("#offlineText"),
    sidebarClock: $("#sidebarClock")
  };

  function hydrateIcons() {
    $("#searchIconSlot").innerHTML = I.get("search", 15);
    $("#searchClear").innerHTML = I.get("x", 14);
    $("#topQrIco").innerHTML = I.get("qr", 15);
    $("#topInstallIco").innerHTML = I.get("download", 15);
    $("#topFsIco").innerHTML = I.get("maximize", 15);
    $("#inappClose").innerHTML = I.get("x", 15);
    $("#syncBarClose").innerHTML = I.get("x", 14);
    $("#sheetClose").innerHTML = I.get("x", 18);
    $("#qrClose").innerHTML = I.get("x", 18);
    $("#installClose").innerHTML = I.get("x", 18);
    $("#lightboxClose").innerHTML = I.get("x", 20);
    $("#sheetQrBtn").innerHTML = `${I.get("qr", 16)} Mã QR`;
    $("#sheetInstallBtn").innerHTML = `${I.get("download", 16)} Lưu về máy`;
    $("#qrDownloadPngBtn").innerHTML = `${I.get("download", 16)} Tải ảnh QR`;
    $("#qrPrintBtn").innerHTML = `${I.get("printer", 16)} In tờ QR`;
    $("#mobileMiniNextBtn").innerHTML = I.get("skipNext", 16);
  }

  // ---------- Offline Cache & Service Worker ----------
  async function refreshCachedSongs() {
    if (!IS_SECURE_SW || !("caches" in window)) return;
    try {
      const cache = await caches.open(AUDIO_CACHE);
      const next = new Set();
      for (const s of D.songs) {
        const hit = await cache.match(new URL(s.audio, location.href).href);
        if (hit) next.add(s.id);
      }
      state.cachedSongs = next;
      if (state.sectionId === "songs") updateSongsOfflineUI();
      renderModalOfflineStatus();
    } catch (_) {}
  }

  function updateOfflineBadge() {
    if (!IS_HTTP) {
      dom.offlineText.textContent = "Chạy file offline";
      dom.offlineDot.classList.remove("warn");
      return;
    }
    if (!IS_SECURE_SW) {
      dom.offlineText.textContent = "Thử qua Wi-Fi";
      dom.offlineDot.classList.add("warn");
      return;
    }
    const allSaved = state.cachedSongs.size >= D.songs.length;
    if (allSaved) {
      dom.offlineText.textContent = navigator.onLine
        ? `Offline 100% (${D.songs.length}/${D.songs.length} bài)`
        : `Đang offline (${D.songs.length}/${D.songs.length} bài)`;
    } else {
      dom.offlineText.textContent = navigator.onLine ? "Sẵn sàng offline" : "Đang offline";
    }
    dom.offlineDot.classList.remove("warn");
  }

  function updateSyncBar(done, total, active) {
    if (!dom.syncBar) return;
    if (!active || state.syncBarDismissed || total <= 0) {
      dom.syncBar.classList.remove("visible");
      return;
    }
    const pct = Math.min(100, Math.round((done / total) * 100));
    dom.syncBarText.textContent = `Đang tự động lưu offline: ${done}/${total} bài hát...`;
    dom.syncBarFill.style.width = `${pct}%`;
    dom.syncBar.classList.add("visible");
  }

  async function scheduleAutoFullSync() {
    if (!IS_SECURE_SW || !navigator.onLine || !("caches" in window)) return;
    if (state.userClearedAudio || state.downloadingAll) return;
    await refreshCachedSongs();
    if (state.cachedSongs.size >= D.songs.length) {
      updateOfflineBadge();
      return;
    }
    state.autoSyncRan = true;
    setTimeout(() => {
      if (navigator.onLine && !state.userClearedAudio && !state.downloadingAll && state.cachedSongs.size < D.songs.length) {
        downloadAllSongs(true);
      }
    }, 800);
  }

  function registerSW() {
    if (!IS_HTTP || !IS_SECURE_SW) {
      updateOfflineBadge();
      return;
    }
    navigator.serviceWorker
      .register("./sw.js")
      .then((reg) => {
        updateOfflineBadge();
        const afterReady = () => {
          refreshCachedSongs().then(() => {
            updateOfflineBadge();
            scheduleAutoFullSync();
          });
        };
        if (reg.active) afterReady();
        else navigator.serviceWorker.ready.then(afterReady);
      })
      .catch(() => {
        dom.offlineText.textContent = "Chưa bật cache";
        dom.offlineDot.classList.add("warn");
      });

    window.addEventListener("online", () => {
      updateOfflineBadge();
      if (state.sectionId === "songs") updatePlayerUI();
      if (!state.userClearedAudio) scheduleAutoFullSync();
    });
    window.addEventListener("offline", () => {
      updateOfflineBadge();
      updateSyncBar(state.cachedSongs.size, D.songs.length, false);
      if (state.sectionId === "songs") updatePlayerUI();
    });
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    state.deferredInstallPrompt = e;
    const lbl = $("#topInstallLabel");
    if (lbl) lbl.textContent = "Cài app";
  });

  window.addEventListener("appinstalled", () => {
    state.deferredInstallPrompt = null;
    showToast("Đã cài Sổ tay chiến sĩ số ra màn hình chính");
  });

  async function downloadAllSongs(silent = false) {
    if (state.downloadingAll) return;
    if (!IS_HTTP) {
      if (!silent) showToast("Bản máy tính đã có sẵn trọn bộ 15 bài hát offline");
      return;
    }
    if (!IS_SECURE_SW || !("caches" in window)) {
      if (!silent) showToast("Đang thử qua HTTP Wi-Fi; lưu offline tự bật khi đưa lên link HTTPS");
      return;
    }
    if (!silent) {
      state.userClearedAudio = false;
      state.syncBarDismissed = false;
    }
    state.downloadingAll = true;
    const bar = $("#songsDlBar");
    const fill = $("#songsDlFill");
    const btn = $("#dlAllSongsBtn");
    if (!silent) {
      if (bar) bar.classList.add("active");
      if (btn) btn.disabled = true;
    }

    const cache = await caches.open(AUDIO_CACHE);
    let done = 0;
    updateSyncBar(state.cachedSongs.size, D.songs.length, true);
    renderModalOfflineStatus();
    for (const s of D.songs) {
      if (!navigator.onLine || state.userClearedAudio) break;
      const absUrl = new URL(s.audio, location.href).href;
      if (!(await cache.match(absUrl))) {
        try {
          const res = await fetch(absUrl);
          if (res.ok) {
            await cache.put(absUrl, res);
            state.cachedSongs.add(s.id);
          }
        } catch (_) {}
      } else {
        state.cachedSongs.add(s.id);
      }
      done++;
      const pct = `${Math.round((done / D.songs.length) * 100)}%`;
      if (fill) fill.style.width = pct;
      if (btn && !silent) btn.textContent = `Đang tải ${done}/${D.songs.length}...`;
      updateSyncBar(state.cachedSongs.size, D.songs.length, true);
      updateSongsOfflineUI(true);
      updateOfflineBadge();
      renderModalOfflineStatus();
    }

    state.downloadingAll = false;
    if (btn) btn.disabled = false;
    if (bar) setTimeout(() => bar.classList.remove("active"), 700);
    updateSyncBar(state.cachedSongs.size, D.songs.length, false);
    updateSongsOfflineUI();
    updateOfflineBadge();
    renderModalOfflineStatus();
    if (state.sectionId === "songs") updatePlayerUI();
    if (state.cachedSongs.size >= D.songs.length) {
      showToast(
        silent
          ? "Đã tự động lưu trọn bộ Sổ tay & 15 bài hát để dùng offline"
          : `Đã lưu ${state.cachedSongs.size}/${D.songs.length} bài hát để nghe offline`
      );
    } else if (!silent) {
      showToast(`Đã lưu ${state.cachedSongs.size}/${D.songs.length} bài hát để nghe offline`);
    }
  }

  async function downloadSingleSong(idx, btnEl) {
    if (!IS_SECURE_SW || !("caches" in window)) {
      showToast("Đang phát qua Wi-Fi HTTP; tải lẻ tự bật khi đưa lên link HTTPS");
      return;
    }
    const s = D.songs[idx];
    if (!s || state.cachedSongs.has(s.id)) return;
    if (btnEl) { btnEl.disabled = true; btnEl.textContent = "..."; }
    try {
      const cache = await caches.open(AUDIO_CACHE);
      const absUrl = new URL(s.audio, location.href).href;
      const res = await fetch(absUrl);
      if (res.ok) {
        await cache.put(absUrl, res);
        state.cachedSongs.add(s.id);
        showToast(`Đã lưu bài “${s.title}” để nghe offline`);
      }
    } catch (_) {
      showToast("Không tải được bài hát, vui lòng thử lại khi có mạng");
    }
    updateSongsOfflineUI();
    updatePlayerUI();
  }

  async function downloadAllMediaAndSongs() {
    if (!IS_SECURE_SW || !("caches" in window)) {
      showToast("Tính năng tải trọn bộ offline kích hoạt khi đưa lên HTTPS");
      return;
    }
    showToast("Đang lưu ảnh, 12 lịch 2027 và 15 bài hát...");
    const mediaCache = await caches.open(MEDIA_CACHE);
    const mediaList = [
      "assets/images/symbol-quoc-huy.jpg",
      "assets/images/symbol-quan-hieu.jpg",
      "assets/images/symbol-quan-khu-1.jpg",
      "assets/images/poster-ngay-le.jpg",
      "assets/images/poster-lich-su-210.jpg",
      "assets/images/poster-truyen-thong-210.jpg",
      "assets/images/poster-thi-dua-2027.jpg",
      ...D.calendar2027.months.map((m) => m.image)
    ];
    await Promise.all(
      mediaList.map((u) => fetch(u).then((r) => (r.ok ? mediaCache.put(u, r) : null)).catch(() => null))
    );
    await downloadAllSongs();
  }

  async function clearSongsCache() {
    if (!("caches" in window)) return;
    state.userClearedAudio = true;
    await caches.delete(AUDIO_CACHE);
    state.cachedSongs.clear();
    updateSyncBar(0, D.songs.length, false);
    updateOfflineBadge();
    updateSongsOfflineUI();
    if (state.sectionId === "songs") updatePlayerUI();
    showToast("Đã xóa bộ nhớ nhạc offline trên máy");
  }

  function updateSongsOfflineUI(skipBtnReset = false) {
    const info = $("#songsOfflineText");
    const dlBtn = $("#dlAllSongsBtn");
    const clrBtn = $("#clrSongsBtn");
    const n = state.cachedSongs.size;
    if (!IS_HTTP) {
      if (info) info.textContent = "Đang mở bản offline trên máy tính: trọn bộ 15 bài nhạc của đơn vị sẵn sàng không cần mạng.";
      if (dlBtn) dlBtn.style.display = "none";
      if (clrBtn) clrBtn.style.display = "none";
    } else if (!IS_SECURE_SW) {
      if (info) info.textContent = "Đang phát qua Wi-Fi nội bộ (HTTP). Tính năng lưu offline 15 bài tự kích hoạt khi đưa lên HTTPS (Vercel / Cloudflare Pages).";
      if (dlBtn) dlBtn.style.display = "none";
      if (clrBtn) clrBtn.style.display = "none";
    } else {
      if (info) {
        info.textContent = n === D.songs.length
          ? `Đã lưu đủ ${n}/${D.songs.length} bài hát của đơn vị. Nghe tốt khi tắt mạng.`
          : `Đã lưu ${n}/${D.songs.length} bài hát trên máy (khoảng 24 MB cho trọn bộ 15 bài).`;
      }
      if (dlBtn && !skipBtnReset) {
        dlBtn.style.display = n === D.songs.length ? "none" : "inline-flex";
        dlBtn.innerHTML = `${I.get("download", 14)} Tải ${D.songs.length - n} bài offline`;
      }
      if (clrBtn) clrBtn.style.display = n > 0 ? "inline-flex" : "none";
    }
    $$(".song-row", dom.pageCard).forEach((row) => {
      const idx = Number(row.dataset.sidx);
      const s = D.songs[idx];
      const tag = $(".song-right-slot", row);
      if (!tag) return;
      if (!IS_HTTP) {
        tag.innerHTML = `<span class="song-saved">${I.get("check", 12)} Offline</span>`;
      } else if (state.cachedSongs.has(s.id)) {
        tag.innerHTML = `<span class="song-dl-btn saved" title="Đã lưu offline">${I.get("check", 12)} Đã lưu</span>`;
      } else if (IS_SECURE_SW) {
        tag.innerHTML = `<button type="button" class="song-dl-btn" data-dl-idx="${idx}" title="Lưu riêng bài này nghe offline">${I.get("download", 12)} Lưu</button>`;
        const b = $("[data-dl-idx]", tag);
        b.addEventListener("click", (e) => { e.stopPropagation(); downloadSingleSong(idx, b); });
      } else {
        tag.innerHTML = `<span class="song-cat">${esc(s.category)}</span>`;
      }
    });
  }

  // ---------- Search Index ----------
  function buildIndex() {
    const items = [];
    D.symbols.forEach((s) => items.push({ sec: "symbols", secName: "Biểu trưng", title: s.title, body: s.paragraphs.join(" ") }));
    D.holidays.groups.forEach((g) => g.items.forEach((it) => items.push({ sec: "holidays", secName: "Ngày lễ", title: `${it.date} – ${it.title}`, body: `${g.name} ${it.note}` })));
    items.push({ sec: "tradition", secName: "Lịch sử Lữ đoàn 210", title: D.tradition.title, body: `${D.tradition.narrative} ${D.tradition.awards.join(" ")} ${D.meta.motto12}` });
    D.duties.part1.articles.forEach((a) => items.push({ sec: "duties", tab: "part1", secName: "Mục 1 – Quân nhân", title: `${a.code}. ${a.name}`, body: a.items.join(" ") }));
    D.duties.part2.articles.forEach((a) => items.push({ sec: "duties", tab: "part2", secName: "Mục 2 – Quan hệ quân nhân", title: `${a.code}. ${a.name}`, body: a.items.join(" ") }));
    D.knowledge.oaths.forEach((o, i) => items.push({ sec: "knowledge", tab: "oaths", secName: "10 lời thề", title: `Lời thề danh dự số ${i + 1}`, body: `${o.text} ${(o.dos || []).join(" ")} ${(o.donts || []).join(" ")}` }));
    D.knowledge.disciplines.forEach((d, i) => items.push({ sec: "knowledge", tab: "disciplines", secName: "12 điều kỷ luật", title: `Điều kỷ luật số ${i + 1}`, body: d }));
    D.knowledge.dailyRegimes.forEach((r) => items.push({ sec: "knowledge", tab: "regimes", secName: "11 chế độ ngày", title: `${r.num}. ${r.name}`, body: r.desc }));
    D.knowledge.weeklyRegimes.forEach((r) => items.push({ sec: "knowledge", tab: "regimes", secName: "3 chế độ tuần", title: `${r.num}. ${r.name}`, body: `${r.time} ${r.desc}` }));
    items.push({ sec: "knowledge", tab: "emulation", secName: "Thi đua 2027", title: D.knowledge.emulation2027.title, body: `${D.knowledge.emulation2027.theme} ${D.knowledge.emulation2027.direction}` });
    D.safety.forEach((g) => items.push({ sec: "safety", secName: "Lưu ý an toàn", title: g.title, body: `${g.group} ${g.dos.join(" ")} ${g.donts.join(" ")}` }));
    D.songs.forEach((s, idx) => items.push({ sec: "songs", songIndex: idx, secName: "15 bài hát", title: `${s.id}. ${s.title}`, body: `${s.composer} ${s.lyrics}` }));
    D.calendar2027.events.forEach((ev) => items.push({ sec: "calendar", month: ev.month, secName: "Lịch 2027", title: `${String(ev.day).padStart(2, "0")}/${String(ev.month).padStart(2, "0")}/2027 – ${ev.title}`, body: ev.group }));
    D.quiz.forEach((q, idx) => items.push({ sec: "quiz", secName: "Trắc nghiệm", title: `Câu ${idx + 1} (${q.category})`, body: `${q.q} ${q.explain}` }));
    return items.map((it) => ({ ...it, hay: norm(`${it.title} ${it.body} ${it.secName}`) }));
  }
  const INDEX = buildIndex();

  function hl(text, q) {
    const pos = norm(text).indexOf(norm(q));
    if (pos === -1) return esc(text);
    return `${esc(text.slice(0, pos))}<mark>${esc(text.slice(pos, pos + q.length))}</mark>${esc(text.slice(pos + q.length))}`;
  }

  function snip(body, q) {
    const clean = (body || "").replace(/\s+/g, " ").trim();
    const pos = norm(clean).indexOf(norm(q));
    if (pos === -1) return esc(clean.slice(0, 105)) + (clean.length > 105 ? "..." : "");
    const st = Math.max(0, pos - 30);
    const en = Math.min(clean.length, pos + q.length + 66);
    return (st > 0 ? "..." : "") + hl(clean.slice(st, en), q) + (en < clean.length ? "..." : "");
  }

  function runSearch(raw, container, closeSheet = false) {
    const q = raw.trim();
    if (q.length < 2) {
      container.innerHTML = "";
      container.classList.remove("open");
      return;
    }
    const nq = norm(q);
    const hits = INDEX.filter((it) => it.hay.includes(nq)).slice(0, 10);
    if (!hits.length) {
      container.innerHTML = `<div class="search-meta">Không tìm thấy nội dung cho “${esc(q)}”.</div>`;
      container.classList.add("open");
      return;
    }
    container.innerHTML =
      `<div class="search-meta">${hits.length}${hits.length === 10 ? "+" : ""} kết quả</div>` +
      hits.map((h, i) => `
        <button type="button" class="search-hit" data-hit="${i}">
          <span class="search-hit-sec">${esc(h.secName)}</span>
          <span class="search-hit-title">${hl(h.title, q)}</span>
          <span class="search-hit-snip">${snip(h.body, q)}</span>
        </button>
      `).join("");
    container.classList.add("open");
    $$(".search-hit", container).forEach((btn) => {
      btn.addEventListener("click", () => {
        const h = hits[Number(btn.dataset.hit)];
        container.classList.remove("open");
        if (closeSheet) closeMoreSheet();
        if (h.sec === "duties" && h.tab) state.dutiesTab = h.tab;
        if (h.sec === "knowledge" && h.tab) state.knowledgeTab = h.tab;
        if (h.sec === "calendar" && h.month) state.calendarMonth = h.month;
        if (typeof h.songIndex === "number") loadSong(h.songIndex, false);
        goTo(h.sec);
      });
    });
  }

  // ---------- Navigation ----------
  function renderNav() {
    dom.navList.innerHTML = D.navGroups.map((g) => {
      const rows = D.sections.filter((s) => s.group === g.id);
      return `
        <div class="nav-group-label">${esc(g.label.toUpperCase())}</div>
        ${rows.map((s) => {
          const active = s.id === state.sectionId;
          const playing = s.id === "songs" && state.isPlaying;
          return `
            <button type="button" class="nav-item ${active ? "active" : ""}" data-sec="${s.id}">
              <span class="nav-ico">${I.get(s.icon, 16)}</span>
              <span class="nav-label">${esc(s.shortTitle)}</span>
              ${playing ? `<span class="nav-playing-dot" title="Đang phát nhạc"></span>` : `<span class="nav-num">${s.num}</span>`}
            </button>
          `;
        }).join("")}
      `;
    }).join("");
    $$(".nav-item", dom.navList).forEach((b) => b.addEventListener("click", () => goTo(b.dataset.sec)));

    // Mobile 5-tab bar
    const mobileTabs = [
      { id: "home", label: "Trang bìa", icon: "home" },
      { id: "tradition", label: "Lữ đoàn", icon: "award" },
      { id: "knowledge", label: "Ghi nhớ", icon: "shield" },
      { id: "songs", label: "Bài hát", icon: "music" },
      { id: "__more", label: "Mục lục", icon: "grid" }
    ];
    const inMore = !["home", "tradition", "knowledge", "songs"].includes(state.sectionId);
    dom.mobileTabbar.innerHTML = mobileTabs.map((t) => {
      const active = t.id === state.sectionId || (t.id === "__more" && inMore);
      return `
        <button type="button" class="mtab ${active ? "active" : ""}" data-mtab="${t.id}">
          ${I.get(t.icon, 20)}
          <span>${t.label}</span>
        </button>
      `;
    }).join("");
    $$(".mtab", dom.mobileTabbar).forEach((b) => {
      b.addEventListener("click", () => {
        if (b.dataset.mtab === "__more") openMoreSheet();
        else goTo(b.dataset.mtab);
      });
    });

    // Mobile drawer full 10-section list
    dom.sheetNav.innerHTML = D.sections.map((s) => `
      <button type="button" class="sheet-nav-item ${s.id === state.sectionId ? "active" : ""}" data-ssec="${s.id}">
        <span style="display:flex;color:${s.id === state.sectionId ? "var(--crimson)" : "var(--ink-3)"};">${I.get(s.icon, 17)}</span>
        <span>${esc(s.title)}</span>
        <span style="font-size:0.76rem;color:var(--ink-3);font-variant-numeric:tabular-nums;">${s.num}</span>
      </button>
    `).join("");
    $$(".sheet-nav-item", dom.sheetNav).forEach((b) => {
      b.addEventListener("click", () => { closeMoreSheet(); goTo(b.dataset.ssec); });
    });

    // Desktop pager dots
    dom.pagerDots.innerHTML = D.sections.map((s) => `
      <button type="button" class="pager-dot ${s.id === state.sectionId ? "active" : ""}" data-dot="${s.id}" title="${esc(s.title)}" aria-label="${esc(s.title)}"></button>
    `).join("");
    $$(".pager-dot", dom.pagerDots).forEach((d) => d.addEventListener("click", () => goTo(d.dataset.dot)));
  }

  function updateChrome() {
    const idx = D.sections.findIndex((s) => s.id === state.sectionId);
    const sec = D.sections[idx];
    dom.topbarTitle.textContent = sec.title;
    dom.pagerName.textContent = `${idx + 1} / ${D.sections.length}`;
    dom.prevBtn.disabled = idx === 0;
    dom.nextBtn.disabled = idx === D.sections.length - 1;
    dom.prevBtn.innerHTML = `${I.get("chevronLeft", 15)} ${idx > 0 ? esc(D.sections[idx - 1].shortTitle) : "Trước"}`;
    dom.nextBtn.innerHTML = `${idx < D.sections.length - 1 ? esc(D.sections[idx + 1].shortTitle) : "Hết"} ${I.get("chevronRight", 15)}`;
    renderNav();
    updateMiniPlayers();
  }

  function goTo(id) {
    if (!D.sections.some((s) => s.id === id)) return;
    state.sectionId = id;
    if (IS_HTTP && location.hash !== `#${id}`) history.replaceState(null, "", `#${id}`);
    updateChrome();
    renderCurrent();
    dom.contentScroll.scrollTop = 0;
  }

  // ---------- Renderers ----------
  function renderCurrent() {
    switch (state.sectionId) {
      case "home": renderHome(); break;
      case "symbols": renderSymbols(); break;
      case "holidays": renderHolidays(); break;
      case "tradition": renderTradition(); break;
      case "duties": renderDuties(); break;
      case "knowledge": renderKnowledge(); break;
      case "safety": renderSafety(); break;
      case "songs": renderSongs(); break;
      case "calendar": renderCalendar(); break;
      case "quiz": renderQuiz(); break;
    }
  }

  function renderHome() {
    const m = D.meta;
    const shareUrl = getActiveShareUrl();
    const qrCardInner = shareUrl
      ? `<div class="hero-qr-svg">${makeQrSvg(shareUrl, 4, 1)}</div>
         <div>
           <div class="hero-qr-title">Quét mở trên điện thoại</div>
           <button type="button" class="hero-qr-link" id="heroQrBtn">Phóng to / tải ảnh QR</button>
         </div>`
      : `<div class="hero-qr-empty">
           ${I.get("qr", 36)}
           <strong>Chưa gắn link công khai</strong>
           <span>Chạy file Wi-Fi hoặc dán link web thật để tạo mã QR</span>
         </div>
         <button type="button" class="hero-qr-link" id="heroQrBtn">Thiết lập mã QR</button>`;
    dom.pageCard.innerHTML = `
      <section class="hero-band">
        <div>
          <div class="hero-unit-row">
            <div class="hero-logo">
              <img src="${m.emblem}" alt="Logo Lữ đoàn Phòng không 210" />
            </div>
            <div>
              <div class="hero-unit-name">${esc(m.unitFull)}</div>
              <div class="hero-badge-line">${esc(m.heroBadge)}</div>
            </div>
          </div>
          <h1 class="hero-title">${esc(m.title)}</h1>
          <p class="hero-motto">“${esc(m.motto12)}”</p>
          <div class="hero-actions">
            <button type="button" class="btn btn-gold" data-jump="tradition">${I.get("award", 16)} Truyền thống Lữ đoàn 210</button>
            <button type="button" class="btn hero-btn-ghost" data-jump="songs">${I.get("music", 16)} 15 bài hát</button>
            <button type="button" class="btn hero-btn-ghost" id="heroInstallBtn">${I.get("download", 16)} ${isStandalone() ? "Đã cài" : "Lưu về máy"}</button>
          </div>
        </div>
        <aside class="hero-qr-card" aria-label="Mã QR quét trên điện thoại">
          ${qrCardInner}
        </aside>
      </section>

      <section class="sheet-card">
        <h2 class="foreword-title">${esc(m.forewordTitle)}</h2>
        <p class="foreword-body">${esc(m.forewordBody)}</p>
        <div class="qr-strip">
          ${D.qrSteps.map((st) => `
            <div class="qr-step">
              <span class="qr-step-num">${st.step}</span>
              <div>
                <h3>${esc(st.title)}</h3>
                <p>${esc(st.desc)}</p>
              </div>
            </div>
          `).join("")}
        </div>
      </section>

      <section class="sheet-card">
        <h2 class="section-heading">Mục lục sổ tay (${D.sections.length - 1} nội dung chính)</h2>
        <div class="toc-list">
          ${D.sections.slice(1).map((s) => `
            <button type="button" class="toc-row" data-jump="${s.id}">
              <span class="toc-num">${s.num}</span>
              <span>
                <span class="toc-title">${esc(s.title)}</span>
                <span class="toc-desc">${esc(s.desc)}</span>
              </span>
              <span class="toc-arrow">${I.get("arrowRight", 17)}</span>
            </button>
          `).join("")}
        </div>
      </section>
    `;
    $$("[data-jump]", dom.pageCard).forEach((b) => b.addEventListener("click", () => goTo(b.dataset.jump)));
    $("#heroQrBtn", dom.pageCard).addEventListener("click", openQrModal);
    $("#heroInstallBtn", dom.pageCard).addEventListener("click", triggerInstallOrGuide);
  }

  function renderSymbols() {
    dom.pageCard.innerHTML = `
      <header class="page-head">
        <h1>Biểu trưng Tổ quốc &amp; Quân đội</h1>
        <p>Quốc huy, Quốc kỳ, Quân hiệu, Quân kỳ Quyết thắng và Biểu trưng Lực lượng vũ trang Quân khu 1. Nhấn vào từng ảnh để phóng to.</p>
      </header>
      <section class="sheet-card">
        <div class="symbol-list">
          ${D.symbols.map((s) => `
            <article class="symbol-row">
              <div class="symbol-frame ${s.id === "quoc-ky" || s.id === "quan-ky" ? "is-flag" : ""}" style="background:${s.bg};" data-zoom-src="${s.image}" data-zoom-cap="${esc(s.title)}">
                <img src="${s.image}" alt="${esc(s.title)}" />
              </div>
              <div class="symbol-copy">
                <h2>${esc(s.title)}</h2>
                ${s.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
              </div>
            </article>
          `).join("")}
        </div>
      </section>
    `;
    bindZoomTriggers();
  }

  function renderHolidays() {
    const isText = state.holidaysTab === "text";
    dom.pageCard.innerHTML = `
      <header class="page-head">
        <h1>Ngày lễ &amp; Kỷ niệm</h1>
        <p>Các ngày lễ lớn của đất nước, truyền thống Quân đội nhân dân Việt Nam, LLVT Quân khu 1 và Lữ đoàn Phòng không 210.</p>
      </header>
      <section class="sheet-card">
        <div class="tab-strip">
          <button type="button" class="tab-btn ${isText ? "active" : ""}" data-htab="text">Nội dung tra cứu rõ nét</button>
          <button type="button" class="tab-btn ${!isText ? "active" : ""}" data-htab="poster">Xem ảnh bảng gốc của đơn vị</button>
        </div>
        ${isText ? D.holidays.groups.map((g) => `
          <div class="holiday-group">
            <h2 class="group-title ${g.tone}">${esc(g.name)}</h2>
            ${g.items.map((it) => `
              <div class="holiday-row">
                <span class="holiday-date">${esc(it.date)}</span>
                <div class="holiday-info">
                  <h3>${esc(it.title)}</h3>
                  <p>${esc(it.note)}</p>
                </div>
              </div>
            `).join("")}
          </div>
        `).join("") : `
          <div class="poster-preview">
            <img src="${D.holidays.posterImage}" alt="${esc(D.holidays.posterCaption)}" data-zoom-src="${D.holidays.posterImage}" data-zoom-cap="${esc(D.holidays.posterCaption)}" />
            <span class="poster-caption">${esc(D.holidays.posterCaption)} (chạm vào ảnh để phóng to)</span>
          </div>
        `}
      </section>
    `;
    $$("[data-htab]", dom.pageCard).forEach((b) => {
      b.addEventListener("click", () => { state.holidaysTab = b.dataset.htab; renderHolidays(); });
    });
    bindZoomTriggers();
  }

  function renderTradition() {
    const tr = D.tradition;
    const isSum = state.traditionTab === "summary";
    dom.pageCard.innerHTML = `
      <header class="page-head">
        <h1>Lịch sử truyền thống Lữ đoàn Phòng không 210</h1>
        <p>${esc(tr.founding)}</p>
      </header>
      <section class="sheet-card">
        <div class="tab-strip">
          <button type="button" class="tab-btn ${isSum ? "active" : ""}" data-ttab="summary">Tóm tắt lịch sử &amp; phần thưởng</button>
          <button type="button" class="tab-btn ${!isSum ? "active" : ""}" data-ttab="posters">Ảnh truyền thống &amp; huy hiệu (2)</button>
        </div>

        ${isSum ? `
          <div class="fact-strip">
            ${tr.stats.map((st) => `
              <div class="fact-cell">
                <div class="fact-val">${esc(st.value)}</div>
                <div class="fact-lbl">${esc(st.label)}</div>
              </div>
            `).join("")}
          </div>

          <p style="font-size:0.95rem;color:var(--ink);max-width:74ch;line-height:1.72;">${esc(tr.narrative)}</p>

          <div class="hero-years">
            ${tr.heroYears.map((h) => `
              <div class="hero-year-box">
                <div class="hero-year-num">${esc(h.year)}</div>
                <h3>${esc(h.title)}</h3>
                <p>${esc(h.desc)}</p>
              </div>
            `).join("")}
          </div>

          <h2 class="section-heading">${esc(tr.awardsTitle)}</h2>
          <ul class="award-list">
            ${tr.awards.map((a) => `<li>${esc(a)}</li>`).join("")}
          </ul>

          <div class="note-box">
            <strong>12 chữ vàng truyền thống:</strong> “${esc(D.meta.motto12)}”
          </div>
        ` : `
          <div class="poster-pair">
            ${tr.posters.map((pt) => `
              <figure class="poster-tile">
                <img src="${pt.src}" alt="${esc(pt.title)}" data-zoom-src="${pt.src}" data-zoom-cap="${esc(pt.caption)}" />
                <figcaption><strong>${esc(pt.title)}</strong><br/>${esc(pt.caption)}</figcaption>
              </figure>
            `).join("")}
          </div>
        `}
      </section>
    `;
    $$("[data-ttab]", dom.pageCard).forEach((b) => {
      b.addEventListener("click", () => { state.traditionTab = b.dataset.ttab; renderTradition(); });
    });
    bindZoomTriggers();
  }

  function renderDuties() {
    const isP1 = state.dutiesTab === "part1";
    const part = isP1 ? D.duties.part1 : D.duties.part2;
    dom.pageCard.innerHTML = `
      <header class="page-head">
        <h1>Chức trách &amp; Mối quan hệ</h1>
        <p>${esc(D.duties.source)}.</p>
      </header>
      <section class="sheet-card">
        <div class="tab-strip">
          <button type="button" class="tab-btn ${isP1 ? "active" : ""}" data-dtab="part1">Mục 1 – Quân nhân (Điều 6–8)</button>
          <button type="button" class="tab-btn ${!isP1 ? "active" : ""}" data-dtab="part2">Mục 2 – Quan hệ quân nhân (Điều 9–13)</button>
        </div>
        ${part.articles.map((a) => `
          <article class="article-block">
            <div class="article-head">
              <span class="article-code">${esc(a.code)}.</span>
              <h2 class="article-name">${esc(a.name)}</h2>
            </div>
            <div class="article-items">
              ${a.items.map((line) => `<p>${esc(line)}</p>`).join("")}
            </div>
          </article>
        `).join("")}
        <p class="source-note">(${esc(D.duties.source)})</p>
      </section>
    `;
    $$("[data-dtab]", dom.pageCard).forEach((b) => {
      b.addEventListener("click", () => { state.dutiesTab = b.dataset.dtab; renderDuties(); });
    });
  }

  function renderKnowledge() {
    const t = state.knowledgeTab;
    const k = D.knowledge;
    const emu = k.emulation2027;
    dom.pageCard.innerHTML = `
      <header class="page-head">
        <h1>Kiến thức cần ghi nhớ</h1>
        <p>10 lời thề danh dự, 12 điều kỷ luật khi quan hệ với nhân dân, 11 chế độ trong ngày, 3 chế độ trong tuần và Phong trào Thi đua Quyết thắng năm 2027.</p>
      </header>
      <section class="sheet-card">
        <div class="tab-strip">
          <button type="button" class="tab-btn ${t === "oaths" ? "active" : ""}" data-ktab="oaths">10 lời thề danh dự</button>
          <button type="button" class="tab-btn ${t === "disciplines" ? "active" : ""}" data-ktab="disciplines">12 điều kỷ luật</button>
          <button type="button" class="tab-btn ${t === "regimes" ? "active" : ""}" data-ktab="regimes">11 &amp; 3 chế độ</button>
          <button type="button" class="tab-btn ${t === "emulation" ? "active" : ""}" data-ktab="emulation">Thi đua Quyết thắng 2027</button>
        </div>

        ${t === "oaths" ? `
          <div class="lead-banner">${esc(k.oathsIntro)}</div>
          <div class="oath-list">
            ${k.oaths.map((o, i) => `
              <div class="oath-row">
                <span class="oath-num">${i + 1}</span>
                <div class="oath-body">
                  ${esc(o.text)}
                  ${o.dos ? `
                    <div class="oath-pair">
                      <div class="oath-mini-box dos">
                        <strong>Ba điều nên</strong>
                        <ul>${o.dos.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
                      </div>
                      <div class="oath-mini-box donts">
                        <strong>Ba điều răn</strong>
                        <ul>${o.donts.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
                      </div>
                    </div>
                  ` : ""}
                  <span class="oath-swear">Xin thề!</span>
                </div>
              </div>
            `).join("")}
          </div>
          <p class="source-note">(Trích Điều lệnh Quản lý bộ đội QĐNDVN)</p>
        ` : t === "disciplines" ? `
          <div class="lead-banner">12 điều kỷ luật khi quan hệ với nhân dân của quân nhân</div>
          <div class="disc-grid">
            ${k.disciplines.map((d, i) => `
              <div class="disc-row">
                <span class="disc-num">${i + 1}</span>
                <span>${esc(d)}</span>
              </div>
            `).join("")}
          </div>
          <p class="source-note">(Trích Điều lệnh Quản lý bộ đội QĐNDVN)</p>
        ` : t === "regimes" ? `
          <h2 class="section-heading">11 chế độ trong ngày</h2>
          <table class="regime-table">
            <thead><tr><th>Số</th><th>Tên chế độ</th><th>Nội dung thực hiện</th></tr></thead>
            <tbody>
              ${k.dailyRegimes.map((r) => `
                <tr>
                  <td class="regime-num">${r.num}</td>
                  <td class="regime-name">${esc(r.name)}</td>
                  <td class="regime-desc">${esc(r.desc)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
          <h2 class="section-heading">3 chế độ trong tuần</h2>
          <table class="regime-table">
            <thead><tr><th>Số</th><th>Tên chế độ</th><th>Thời điểm</th><th>Nội dung thực hiện</th></tr></thead>
            <tbody>
              ${k.weeklyRegimes.map((r) => `
                <tr>
                  <td class="regime-num">${r.num}</td>
                  <td class="regime-name">${esc(r.name)}</td>
                  <td class="regime-time">${esc(r.time)}</td>
                  <td class="regime-desc">${esc(r.desc)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
          <p class="source-note">(Trích Điều lệnh Quản lý bộ đội QĐNDVN)</p>
        ` : `
          <div class="emu-layout">
            <div>
              <h2 class="emu-theme">${esc(emu.title)}</h2>
              <p style="font-weight:700;color:var(--crimson);margin-bottom:10px;">Chủ đề: “${esc(emu.theme)}”</p>
              <div class="emu-dir"><strong>Tư tưởng chỉ đạo:</strong> ${esc(emu.direction)}</div>
              <div class="pillar-list">
                ${emu.pillars.map((pl) => `
                  <div class="pillar-row">
                    <span class="pillar-name">${esc(pl.title)}</span>
                    <span class="pillar-desc">${esc(pl.desc)}</span>
                  </div>
                `).join("")}
              </div>
            </div>
            <div class="emu-poster">
              <img src="${emu.image}" alt="${esc(emu.title)}" data-zoom-src="${emu.image}" data-zoom-cap="${esc(emu.title)}" />
              <p class="poster-caption" style="text-align:center;margin-top:6px;">Chạm vào ảnh để phóng to</p>
            </div>
          </div>
        `}
      </section>
    `;
    $$("[data-ktab]", dom.pageCard).forEach((b) => {
      b.addEventListener("click", () => { state.knowledgeTab = b.dataset.ktab; renderKnowledge(); });
    });
    bindZoomTriggers();
  }

  function renderSafety() {
    dom.pageCard.innerHTML = `
      <header class="page-head">
        <h1>Những điều cần lưu ý</h1>
        <p>Tổng hợp quy tắc “Nên làm” và “Không nên làm” dành cho chiến sĩ trong huấn luyện, bảo mật thông tin, sinh hoạt và quan hệ đồng đội.</p>
      </header>
      <section class="sheet-card">
        ${D.safety.map((g) => `
          <article class="safety-card">
            <div class="safety-head">
              <span class="safety-ico">${I.get(g.icon, 18)}</span>
              <div>
                <div class="safety-group-name">${esc(g.group)}</div>
                <h2 class="safety-title">${esc(g.title)}</h2>
              </div>
            </div>
            <div class="dos-donts">
              <div class="dd-box do">
                <div class="dd-head">${I.get("checkCircle", 16)} Nên làm</div>
                <ul>${g.dos.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
              </div>
              <div class="dd-box dont">
                <div class="dd-head">${I.get("xCircle", 16)} Không nên làm</div>
                <ul>${g.donts.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
              </div>
            </div>
          </article>
        `).join("")}
      </section>
    `;
  }

  // ---------- 15 Songs Audio Player ----------
  function isSongUnavailableOffline(song) {
    return IS_HTTP && !navigator.onLine && song && !state.cachedSongs.has(song.id);
  }

  function initMediaSession() {
    if (!("mediaSession" in navigator)) return;
    const bind = (action, handler) => {
      try { navigator.mediaSession.setActionHandler(action, handler); } catch (_) {}
    };
    bind("play", () => { if (dom.audio.paused) togglePlay(); });
    bind("pause", () => { if (!dom.audio.paused) togglePlay(); });
    bind("previoustrack", () => playPrev());
    bind("nexttrack", () => playNext());
    bind("seekto", (details) => {
      if (details && Number.isFinite(details.seekTime) && Number.isFinite(dom.audio.duration)) {
        dom.audio.currentTime = Math.max(0, Math.min(details.seekTime, dom.audio.duration));
        syncMediaPositionState();
      }
    });
  }

  function syncMediaPositionState() {
    if (!("mediaSession" in navigator) || typeof navigator.mediaSession.setPositionState !== "function") return;
    if (!Number.isFinite(dom.audio.duration) || dom.audio.duration <= 0) return;
    try {
      navigator.mediaSession.setPositionState({
        duration: dom.audio.duration,
        playbackRate: dom.audio.playbackRate || 1,
        position: Math.min(dom.audio.currentTime || 0, dom.audio.duration)
      });
    } catch (_) {}
  }

  function updateMediaSession() {
    if (!("mediaSession" in navigator)) return;
    const s = D.songs[state.currentSongIndex];
    if (!s) return;
    if (typeof window.MediaMetadata === "function") {
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: s.title,
          artist: s.composer,
          album: "Sổ tay chiến sĩ số – Lữ đoàn Phòng không 210",
          artwork: [
            { src: new URL(D.meta.emblem, location.href).href, sizes: "512x512", type: "image/png" }
          ]
        });
      } catch (_) {}
    }
    try {
      navigator.mediaSession.playbackState = state.isPlaying ? "playing" : "paused";
    } catch (_) {}
    syncMediaPositionState();
  }

  function loadSong(idx, autoPlay = false) {
    if (idx < 0 || idx >= D.songs.length) return;
    state.currentSongIndex = idx;
    const s = D.songs[idx];
    if (autoPlay && isSongUnavailableOffline(s)) {
      dom.audio.pause();
      state.isPlaying = false;
      updatePlayerUI();
      updateMiniPlayers();
      renderNav();
      updateMediaSession();
      showToast("Bài hát này chưa lưu offline — hãy bật mạng hoặc bấm nút Lưu trước khi nghe");
      return;
    }
    dom.audio.src = s.audio;
    dom.audio.load();
    updateMediaSession();
    if (autoPlay) {
      dom.audio.play()
        .then(() => {
          state.isPlaying = true;
          updatePlayerUI();
          updateMiniPlayers();
          renderNav();
          updateMediaSession();
          setTimeout(() => refreshCachedSongs().then(updateOfflineBadge), 1200);
        })
        .catch(() => {
          state.isPlaying = false;
          updatePlayerUI();
          updateMediaSession();
          showToast(
            isSongUnavailableOffline(s)
              ? "Bài hát này chưa lưu offline — hãy bật mạng hoặc bấm nút Lưu trước khi nghe"
              : "Chưa phát được âm thanh bài hát này"
          );
        });
    } else {
      state.isPlaying = false;
      updatePlayerUI();
      updateMiniPlayers();
      renderNav();
    }
  }

  function togglePlay() {
    const s = D.songs[state.currentSongIndex];
    if (dom.audio.paused && isSongUnavailableOffline(s)) {
      state.isPlaying = false;
      updatePlayerUI();
      updateMiniPlayers();
      updateMediaSession();
      showToast("Bài hát này chưa lưu offline — hãy bật mạng hoặc bấm nút Lưu trước khi nghe");
      return;
    }
    if (!dom.audio.src) { loadSong(state.currentSongIndex, true); return; }
    if (dom.audio.paused) {
      dom.audio.play().then(() => {
        state.isPlaying = true;
        updatePlayerUI();
        updateMiniPlayers();
        renderNav();
        updateMediaSession();
        setTimeout(() => refreshCachedSongs().then(updateOfflineBadge), 1200);
      }).catch(() => {
        showToast(
          isSongUnavailableOffline(s)
            ? "Bài hát này chưa lưu offline — hãy bật mạng hoặc bấm nút Lưu trước khi nghe"
            : "Không phát được âm thanh lúc này"
        );
      });
    } else {
      dom.audio.pause();
      state.isPlaying = false;
      updatePlayerUI();
      updateMiniPlayers();
      renderNav();
      updateMediaSession();
    }
  }

  function playNext() {
    if (state.shuffleMode && D.songs.length > 1) {
      let n = Math.floor(Math.random() * D.songs.length);
      if (n === state.currentSongIndex) n = (n + 1) % D.songs.length;
      loadSong(n, true);
    } else {
      loadSong((state.currentSongIndex + 1) % D.songs.length, true);
    }
  }

  function playPrev() {
    loadSong((state.currentSongIndex - 1 + D.songs.length) % D.songs.length, true);
  }

  function updateMiniPlayers() {
    const song = D.songs[state.currentSongIndex];
    const show = (state.isPlaying || dom.audio.currentTime > 0) && state.sectionId !== "songs";
    dom.miniPlayerBar.classList.toggle("visible", show);
    dom.mobileMiniPlayer.classList.toggle("visible", show);
    if (song) {
      dom.miniPlayerTitle.textContent = `${song.id}. ${song.title}`;
      dom.mobileMiniTitle.textContent = `${song.id}. ${song.title}`;
    }
    const ico = state.isPlaying ? I.get("pause", 14) : I.get("play", 14);
    dom.miniPlayBtn.innerHTML = ico;
    dom.mobileMiniPlayBtn.innerHTML = ico;
  }

  function getSongStatusText(songId) {
    if (!IS_HTTP) return "Sẵn sàng nghe offline trên máy";
    if (state.cachedSongs.has(songId)) return "Đã lưu offline trên thiết bị";
    if (!navigator.onLine) return "Chưa lưu offline — hãy bật mạng để tự động tải";
    return IS_SECURE_SW ? "Đang sẵn sàng phát & tự động lưu offline" : "Đang phát qua Wi-Fi nội bộ";
  }

  function updatePlayerUI() {
    if (state.sectionId !== "songs") return;
    const s = D.songs[state.currentSongIndex];
    if (!$("#npTitle")) return;
    $("#npIndex").textContent = `Bài ${s.id} / ${D.songs.length} · ${s.category} · ${s.year}`;
    $("#npTitle").textContent = s.title;
    $("#npAuthor").textContent = s.composer;
    $("#lyricsBody").textContent = s.lyrics;
    $("#playPauseBtn").innerHTML = state.isPlaying ? I.get("pause", 22) : I.get("play", 22);
    $("#vinylDisc").classList.toggle("spinning", state.isPlaying);
    $("#repeatBtn").classList.toggle("active", state.repeatMode);
    $("#shuffleBtn").classList.toggle("active", state.shuffleMode);
    $("#npStatus").textContent = getSongStatusText(s.id);
    $$(".song-row", dom.pageCard).forEach((r) => {
      r.classList.toggle("active", Number(r.dataset.sidx) === state.currentSongIndex);
    });
  }

  function renderSongs() {
    const s = D.songs[state.currentSongIndex];
    dom.pageCard.innerHTML = `
      <header class="page-head">
        <h1>15 bài hát quy định</h1>
        <p>Sử dụng đúng 15 bản thu do đơn vị cung cấp theo thứ tự từ bài 1 đến bài 15, kèm lời chuẩn để học tập và sinh hoạt.</p>
      </header>
      <section class="sheet-card">
        <div class="songs-offline-bar">
          <span class="songs-offline-info" id="songsOfflineText">Đang kiểm tra bộ nhớ nhạc...</span>
          <div style="display:flex;gap:8px;align-items:center;">
            <button type="button" class="btn btn-green btn-sm" id="dlAllSongsBtn">${I.get("download", 14)} Tải 15 bài offline</button>
            <button type="button" class="btn btn-outline btn-sm" id="clrSongsBtn" style="display:none;">${I.get("trash", 14)} Xóa</button>
          </div>
          <div class="songs-dl-progress" id="songsDlBar"><div class="songs-dl-fill" id="songsDlFill"></div></div>
        </div>

        <div class="songs-layout">
          <section class="player-card" aria-label="Trình phát nhạc">
            <div class="player-head">
              <div class="disc ${state.isPlaying ? "spinning" : ""}" id="vinylDisc">
                <img src="${D.meta.emblem}" alt="Logo Lữ đoàn 210" />
              </div>
              <div class="np-meta">
                <div class="np-index" id="npIndex">Bài ${s.id} / ${D.songs.length} · ${esc(s.category)} · ${esc(s.year)}</div>
                <div class="np-title" id="npTitle">${esc(s.title)}</div>
                <div class="np-author" id="npAuthor">${esc(s.composer)}</div>
                <div class="np-status" id="npStatus">${esc(getSongStatusText(s.id))}</div>
              </div>
            </div>

            <input type="range" class="seek-slider" id="seekSlider" min="0" max="100" value="0" aria-label="Tua bài hát" />
            <div class="time-row"><span id="curTime">0:00</span><span id="durTime">0:00</span></div>

            <div class="transport">
              <button type="button" class="tr-btn ${state.shuffleMode ? "active" : ""}" id="shuffleBtn" title="Ngẫu nhiên" aria-label="Phát ngẫu nhiên">${I.get("shuffle", 16)}</button>
              <button type="button" class="tr-btn" id="prevSongBtn" title="Bài trước" aria-label="Bài trước">${I.get("skipPrev", 17)}</button>
              <button type="button" class="tr-btn tr-play" id="playPauseBtn" aria-label="Phát hoặc tạm dừng">${state.isPlaying ? I.get("pause", 22) : I.get("play", 22)}</button>
              <button type="button" class="tr-btn" id="nextSongBtn" title="Bài sau" aria-label="Bài tiếp theo">${I.get("skipNext", 17)}</button>
              <button type="button" class="tr-btn ${state.repeatMode ? "active" : ""}" id="repeatBtn" title="Lặp lại" aria-label="Lặp lại bài hát">${I.get("repeat", 16)}</button>
            </div>

            <div class="vol-row">
              <span id="volIco">${I.get("volume", 15)}</span>
              <input type="range" class="vol-slider" id="volSlider" min="0" max="1" step="0.05" value="${dom.audio.volume}" aria-label="Âm lượng" />
              <span id="volPct" style="min-width:34px;text-align:right;font-variant-numeric:tabular-nums;">${Math.round(dom.audio.volume * 100)}%</span>
            </div>

            <div class="lyrics-sheet">
              <div class="lyrics-head">
                <span>Lời bài hát</span>
                <div class="lyrics-tools">
                  <button type="button" class="lyrics-tool-btn" id="lyricsSizeBtn">${state.largeLyrics ? "Chữ vừa" : "Chữ lớn"}</button>
                  <button type="button" class="lyrics-tool-btn" id="copyLyricsBtn">${I.get("copy", 12)} Sao chép</button>
                </div>
              </div>
              <div class="lyrics-body ${state.largeLyrics ? "lg" : ""}" id="lyricsBody">${esc(s.lyrics)}</div>
            </div>
          </section>

          <section aria-label="Danh sách 15 bài hát">
            <input type="search" class="playlist-filter" id="songFilterInput" value="${esc(state.songFilter)}" placeholder="Lọc theo tên bài, nhạc sĩ hoặc thể loại..." />
            <div class="playlist" id="songPlaylist"></div>
          </section>
        </div>
      </section>
    `;
    renderPlaylist();
    updateSongsOfflineUI();

    $("#dlAllSongsBtn").addEventListener("click", () => downloadAllSongs(false));
    $("#clrSongsBtn").addEventListener("click", clearSongsCache);
    $("#playPauseBtn").addEventListener("click", togglePlay);
    $("#nextSongBtn").addEventListener("click", playNext);
    $("#prevSongBtn").addEventListener("click", playPrev);
    $("#shuffleBtn").addEventListener("click", () => { state.shuffleMode = !state.shuffleMode; updatePlayerUI(); });
    $("#repeatBtn").addEventListener("click", () => { state.repeatMode = !state.repeatMode; updatePlayerUI(); });
    $("#seekSlider").addEventListener("input", (e) => {
      if (Number.isFinite(dom.audio.duration) && dom.audio.duration > 0) {
        dom.audio.currentTime = (Number(e.target.value) / 100) * dom.audio.duration;
      }
    });
    $("#volSlider").addEventListener("input", (e) => {
      const v = Number(e.target.value);
      dom.audio.volume = v;
      $("#volPct").textContent = `${Math.round(v * 100)}%`;
      $("#volIco").innerHTML = I.get(v === 0 ? "volumeMute" : "volume", 15);
    });
    $("#lyricsSizeBtn").addEventListener("click", () => {
      state.largeLyrics = !state.largeLyrics;
      $("#lyricsBody").classList.toggle("lg", state.largeLyrics);
      $("#lyricsSizeBtn").textContent = state.largeLyrics ? "Chữ vừa" : "Chữ lớn";
    });
    $("#copyLyricsBtn").addEventListener("click", () => {
      const cur = D.songs[state.currentSongIndex];
      navigator.clipboard?.writeText(`${cur.title}\n${cur.composer}\n\n${cur.lyrics}`).then(() => showToast("Đã sao chép lời bài hát"));
    });
    $("#songFilterInput").addEventListener("input", (e) => { state.songFilter = e.target.value; renderPlaylist(); });

    if (!dom.audio.src) {
      dom.audio.src = s.audio;
    } else if (Number.isFinite(dom.audio.duration) && dom.audio.duration > 0) {
      $("#curTime").textContent = fmtTime(dom.audio.currentTime);
      $("#durTime").textContent = fmtTime(dom.audio.duration);
      $("#seekSlider").value = (dom.audio.currentTime / dom.audio.duration) * 100;
    }
  }

  function renderPlaylist() {
    const el = $("#songPlaylist");
    if (!el) return;
    const q = norm(state.songFilter.trim());
    const rows = D.songs
      .map((s, idx) => ({ s, idx }))
      .filter(({ s }) => !q || norm(`${s.id} ${s.title} ${s.composer} ${s.category}`).includes(q));
    if (!rows.length) {
      el.innerHTML = `<p style="padding:18px 8px;color:var(--ink-3);font-size:0.88rem;">Không tìm thấy bài hát phù hợp.</p>`;
      return;
    }
    el.innerHTML = rows.map(({ s, idx }) => `
      <div class="song-row ${idx === state.currentSongIndex ? "active" : ""}" data-sidx="${idx}">
        <button type="button" class="song-pick-btn" data-pick-idx="${idx}">
          <span class="song-num">${String(s.id).padStart(2, "0")}</span>
          <span style="min-width:0;">
            <span class="song-title">${esc(s.title)}</span>
            <span class="song-sub">${esc(s.composer)}</span>
          </span>
        </button>
        <span class="song-right-slot"></span>
      </div>
    `).join("");
    $$(".song-pick-btn", el).forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.pickIdx);
        if (idx === state.currentSongIndex && dom.audio.src) togglePlay();
        else loadSong(idx, true);
      });
    });
    updateSongsOfflineUI();
  }

  dom.audio.addEventListener("timeupdate", () => {
    const seek = $("#seekSlider");
    if (seek && Number.isFinite(dom.audio.duration) && dom.audio.duration > 0) {
      seek.value = (dom.audio.currentTime / dom.audio.duration) * 100;
      $("#curTime").textContent = fmtTime(dom.audio.currentTime);
      $("#durTime").textContent = fmtTime(dom.audio.duration);
    }
  });
  dom.audio.addEventListener("loadedmetadata", () => {
    if ($("#durTime")) $("#durTime").textContent = fmtTime(dom.audio.duration);
    syncMediaPositionState();
  });
  dom.audio.addEventListener("seeked", syncMediaPositionState);
  dom.audio.addEventListener("ended", () => {
    if (state.repeatMode) { dom.audio.currentTime = 0; dom.audio.play(); }
    else playNext();
  });
  dom.audio.addEventListener("error", () => {
    state.isPlaying = false;
    updatePlayerUI();
    updateMiniPlayers();
    showToast("Chưa tải được bài hát này khi mất mạng");
  });

  // ---------- Calendar 2027 ----------
  function buildMonthGridHtml(month) {
    const first = new Date(2027, month - 1, 1);
    const daysInMonth = new Date(2027, month, 0).getDate();
    // Monday=0 ... Sunday=6
    const offset = (first.getDay() + 6) % 7;
    const evMap = new Map();
    D.calendar2027.events.filter((e) => e.month === month).forEach((e) => {
      const list = evMap.get(e.day) || [];
      list.push(e);
      evMap.set(e.day, list);
    });
    const cells = [];
    for (let i = 0; i < offset; i++) cells.push(`<div class="cal-cell empty"></div>`);
    for (let d = 1; d <= daysInMonth; d++) {
      const dow = (offset + d - 1) % 7;
      const isWknd = dow >= 5;
      const evs = evMap.get(d) || [];
      cells.push(`
        <div class="cal-cell ${isWknd ? "weekend" : ""} ${evs.length ? "has-event" : ""}">
          <span class="cal-day">${d}</span>
          ${evs.map((ev) => `<span class="cal-evt-tag" title="${esc(ev.title)}">${esc(ev.title)}</span>`).join("")}
        </div>
      `);
    }
    return `
      <div class="cal-grid-wrap">
        <div class="cal-grid-head">
          <span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span>CN</span>
        </div>
        <div class="cal-grid-body">${cells.join("")}</div>
      </div>
    `;
  }

  function renderCalendar() {
    const m = state.calendarMonth;
    const isImg = state.calendarTab === "image";
    const mObj = D.calendar2027.months[m - 1];
    const monthEvts = D.calendar2027.events.filter((e) => e.month === m);

    dom.pageCard.innerHTML = `
      <header class="page-head">
        <h1>Lịch năm 2027</h1>
        <p>Chọn tháng từ 1 đến 12 để xem tờ lịch đơn vị hoặc bảng lịch đánh dấu sẵn các ngày lễ, ngày truyền thống QĐNDVN, Quân khu 1 và Lữ đoàn 210.</p>
      </header>
      <section class="sheet-card">
        <div class="tab-strip">
          <button type="button" class="tab-btn ${isImg ? "active" : ""}" data-ctab="image">Ảnh lịch 12 tháng của đơn vị</button>
          <button type="button" class="tab-btn ${!isImg ? "active" : ""}" data-ctab="grid">Lịch tra cứu ngày lễ 2027</button>
        </div>

        <div class="month-pills">
          ${D.calendar2027.months.map((item) => {
            const hasE = D.calendar2027.events.some((e) => e.month === item.month);
            return `<button type="button" class="mpill ${item.month === m ? "active" : ""} ${hasE ? "has-evt" : ""}" data-mon="${item.month}">T${item.month}</button>`;
          }).join("")}
        </div>

        <div class="cal-toolbar">
          <button type="button" class="btn btn-outline btn-sm" id="prevMonthBtn" ${m === 1 ? "disabled" : ""}>${I.get("chevronLeft", 15)} T${Math.max(1, m - 1)}</button>
          <strong style="font-family:var(--font-serif);font-size:1.12rem;color:var(--navy);">Tháng ${m} năm 2027</strong>
          <button type="button" class="btn btn-outline btn-sm" id="nextMonthBtn" ${m === 12 ? "disabled" : ""}>T${Math.min(12, m + 1)} ${I.get("chevronRight", 15)}</button>
        </div>

        ${isImg ? `
          <div class="cal-img-stage">
            <img src="${mObj.image}" alt="Lịch tháng ${m} năm 2027" decoding="async" data-zoom-src="${mObj.image}" data-zoom-cap="Lịch tháng ${m} năm 2027" />
          </div>
        ` : buildMonthGridHtml(m)}

        <h2 class="section-heading" style="margin-top:6px;">
          ${monthEvts.length ? `Ngày lễ &amp; kỷ niệm trong tháng ${m}` : `Toàn bộ ngày lễ trọng tâm năm 2027`}
        </h2>
        <div class="cal-evt-list">
          ${(monthEvts.length ? monthEvts : D.calendar2027.events).map((ev) => `
            <div class="cal-evt-row">
              <span class="cal-evt-date">${String(ev.day).padStart(2, "0")}/${String(ev.month).padStart(2, "0")}</span>
              <span>${esc(ev.title)}</span>
              <span class="cal-evt-grp">${esc(ev.group)}</span>
            </div>
          `).join("")}
        </div>
      </section>
    `;
    $$("[data-ctab]", dom.pageCard).forEach((b) => {
      b.addEventListener("click", () => { state.calendarTab = b.dataset.ctab; renderCalendar(); });
    });
    $$("[data-mon]", dom.pageCard).forEach((b) => {
      b.addEventListener("click", () => { state.calendarMonth = Number(b.dataset.mon); renderCalendar(); });
    });
    $("#prevMonthBtn").addEventListener("click", () => { if (state.calendarMonth > 1) { state.calendarMonth--; renderCalendar(); } });
    $("#nextMonthBtn").addEventListener("click", () => { if (state.calendarMonth < 12) { state.calendarMonth++; renderCalendar(); } });
    bindZoomTriggers();
    // Preload adjacent month calendar images for instant flicker-free paging
    if (isImg) {
      [m - 1, m + 1].forEach((adj) => {
        if (adj >= 1 && adj <= 12) {
          const im = new Image();
          im.src = D.calendar2027.months[adj - 1].image;
        }
      });
    }
  }

  // ---------- Quiz ----------
  function startQuiz(n) {
    const pool = [...D.quiz];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    state.quiz = { mode: "running", count: Math.min(n, pool.length), questions: pool.slice(0, n), index: 0, score: 0, answered: null, log: [] };
    renderQuiz();
  }

  function answerQuiz(choiceIdx) {
    const qz = state.quiz;
    if (qz.answered !== null) return;
    const q = qz.questions[qz.index];
    qz.answered = choiceIdx;
    const ok = choiceIdx === q.answer;
    if (ok) qz.score++;
    qz.log.push({ q, picked: choiceIdx, ok });
    renderQuiz();
  }

  function renderQuiz() {
    const qz = state.quiz;
    if (qz.mode === "intro") {
      dom.pageCard.innerHTML = `
        <header class="page-head">
          <h1>Trắc nghiệm kiến thức</h1>
          <p>20 câu hỏi ôn tập bám sát tài liệu Lữ đoàn Phòng không 210, Quân khu 1, Điều lệnh Quản lý bộ đội, Thi đua Quyết thắng 2027 và 15 bài hát quy định.</p>
        </header>
        <section class="sheet-card">
          <div class="quiz-start">
            <h2>Chọn số lượng câu hỏi</h2>
            <p>Mỗi lượt câu hỏi sẽ được xáo trộn ngẫu nhiên. Sau khi chọn đáp án sẽ hiện kết quả và giải thích ngắn gọn.</p>
            <div class="quiz-counts">
              <button type="button" class="count-pill ${qz.count === 10 ? "active" : ""}" data-qc="10">10 câu (nhanh)</button>
              <button type="button" class="count-pill ${qz.count === 15 ? "active" : ""}" data-qc="15">15 câu</button>
              <button type="button" class="count-pill ${qz.count === 20 ? "active" : ""}" data-qc="20">20 câu (trọn bộ)</button>
            </div>
            <button type="button" class="btn btn-primary" id="startQuizBtn">${I.get("play", 15)} Bắt đầu làm bài</button>
          </div>
        </section>
      `;
      $$("[data-qc]", dom.pageCard).forEach((b) => { b.addEventListener("click", () => { state.quiz.count = Number(b.dataset.qc); renderQuiz(); }); });
      $("#startQuizBtn").addEventListener("click", () => startQuiz(qz.count));
      return;
    }

    if (qz.mode === "running") {
      const q = qz.questions[qz.index];
      const pct = Math.round(((qz.index + (qz.answered !== null ? 1 : 0)) / qz.questions.length) * 100);
      const letters = ["A", "B", "C", "D"];
      dom.pageCard.innerHTML = `
        <header class="page-head" style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap;">
          <div>
            <h1>Trắc nghiệm kiến thức</h1>
            <p>Có thể bấm phím 1–4 để chọn nhanh đáp án trên máy tính.</p>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="quitQuizBtn">${I.get("rotateCcw", 14)} Làm lại</button>
        </header>
        <section class="sheet-card">
          <div class="quiz-meta">
            <span>Câu ${qz.index + 1} / ${qz.questions.length}</span>
            <span>Đúng: ${qz.score}</span>
          </div>
          <div class="quiz-track"><div class="quiz-fill" style="width:${pct}%"></div></div>
          <div class="quiz-cat">${esc(q.category)}</div>
          <div class="quiz-q">${esc(q.q)}</div>
          <div class="quiz-choices">
            ${q.choices.map((ch, i) => {
              let cls = "";
              if (qz.answered !== null) {
                if (i === q.answer) cls = "correct";
                else if (i === qz.answered) cls = "wrong";
              }
              return `
                <button type="button" class="quiz-opt ${cls}" data-cidx="${i}" ${qz.answered !== null ? "disabled" : ""}>
                  <span class="quiz-letter">${letters[i]}</span>
                  <span>${esc(ch)}</span>
                </button>
              `;
            }).join("")}
          </div>
          ${qz.answered !== null ? `
            <div class="quiz-explain">
              <strong>${qz.answered === q.answer ? "Chính xác." : "Chưa đúng."}</strong> ${esc(q.explain)}
            </div>
            <div style="margin-top:16px;max-width:740px;display:flex;justify-content:flex-end;">
              <button type="button" class="btn btn-primary" id="nextQuizBtn">
                ${qz.index + 1 < qz.questions.length ? "Câu tiếp theo" : "Xem kết quả"} ${I.get("arrowRight", 15)}
              </button>
            </div>
          ` : ""}
        </section>
      `;
      $("#quitQuizBtn").addEventListener("click", () => { state.quiz.mode = "intro"; renderQuiz(); });
      $$(".quiz-opt", dom.pageCard).forEach((b) => b.addEventListener("click", () => answerQuiz(Number(b.dataset.cidx))));
      if ($("#nextQuizBtn")) {
        $("#nextQuizBtn").addEventListener("click", () => {
          if (qz.index + 1 < qz.questions.length) { qz.index++; qz.answered = null; }
          else qz.mode = "result";
          renderQuiz();
        });
      }
      return;
    }

    const ratio = qz.score / qz.questions.length;
    const verdict = ratio >= 0.9 ? "Xuất sắc" : ratio >= 0.75 ? "Khá tốt" : ratio >= 0.5 ? "Đạt yêu cầu" : "Cần ôn tập thêm";
    dom.pageCard.innerHTML = `
      <header class="page-head"><h1>Kết quả bài trắc nghiệm</h1></header>
      <section class="sheet-card">
        <div class="quiz-score-head">
          <div>
            <div class="score-big">${qz.score} / ${qz.questions.length}</div>
            <div class="score-sub">${verdict} (${Math.round(ratio * 100)}% câu trả lời đúng)</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-gold btn-sm" id="retryQuizBtn">${I.get("rotateCcw", 14)} Làm lượt mới</button>
            <button type="button" class="btn hero-btn-ghost btn-sm" id="pickQuizBtn">Chọn số câu</button>
          </div>
        </div>
        <h2 class="section-heading">Xem lại từng câu hỏi</h2>
        ${qz.log.map((item, i) => `
          <div class="review-row">
            <div class="review-q ${item.ok ? "ok" : "bad"}">
              ${I.get(item.ok ? "checkCircle" : "alertCircle", 16)}
              <span>Câu ${i + 1}: ${esc(item.q.q)}</span>
            </div>
            <p class="review-a"><strong>Đáp án đúng:</strong> ${esc(item.q.choices[item.q.answer])}. ${esc(item.q.explain)}</p>
          </div>
        `).join("")}
      </section>
    `;
    $("#retryQuizBtn").addEventListener("click", () => startQuiz(qz.count));
    $("#pickQuizBtn").addEventListener("click", () => { state.quiz.mode = "intro"; renderQuiz(); });
  }

  // ---------- Lightbox, QR, Install Guide, Mobile Sheet ----------
  function bindZoomTriggers() {
    $$("[data-zoom-src]", dom.pageCard).forEach((el) => {
      el.addEventListener("click", () => openLightbox(el.dataset.zoomSrc, el.dataset.zoomCap || ""));
    });
  }
  function openLightbox(src, caption) {
    const img = dom.lightboxImg;
    img.style.maxWidth = "";
    img.onload = () => {
      // Avoid upscaling low-resolution originals (like 250px QK1 crest) into blurry pixels
      if (img.naturalWidth > 0 && img.naturalWidth < 400 && !src.endsWith(".svg")) {
        img.style.maxWidth = `${Math.min(Math.round(img.naturalWidth * 1.65), 420)}px`;
        img.style.padding = "14px";
      } else {
        img.style.padding = "";
      }
    };
    img.src = src;
    dom.lightboxCaption.textContent = caption;
    dom.lightbox.classList.add("open");
  }
  function closeLightbox() { dom.lightbox.classList.remove("open"); dom.lightboxImg.src = ""; }

  function renderQrModal(url) {
    const clean = (url || "").trim();
    const valid = isValidHttpUrl(clean);
    const dlBtn = $("#qrDownloadPngBtn");
    const prBtn = $("#qrPrintBtn");
    const cpBtn = $("#qrCopyBtn");
    dom.qrUrlInput.value = clean;
    dlBtn.disabled = !valid;
    prBtn.disabled = !valid;
    cpBtn.disabled = !valid;

    if (!valid) {
      dom.qrSvgBox.innerHTML = `<div class="qr-empty-box">${I.get("qr", 40)}<span>Nhập đường dẫn <strong>https://...</strong> thật của bạn (hoặc chạy server Wi-Fi) để tạo mã QR chính xác.</span></div>`;
      dom.qrUrlDisplay.textContent = "Chưa có đường dẫn công khai";
      $("#qrPosterNote").textContent = "Không tạo mã QR trỏ link giả để tránh lỗi 404 khi quét.";
      dom.qrHint.textContent = "Gợi ý: chạy CHAY_TEST_QR_DIEN_THOAI.bat để thử qua Wi-Fi, hoặc deploy miễn phí lên Vercel / Cloudflare Pages / GitHub Pages rồi dán link vào ô trên.";
      return;
    }

    dom.qrSvgBox.innerHTML = makeQrSvg(clean, 6, 1);
    dom.qrUrlDisplay.textContent = clean;
    $("#qrPosterNote").textContent = "Mở camera điện thoại hoặc Zalo quét mã để xem ngay trên máy cá nhân, không cần tải qua cửa hàng ứng dụng.";
    if (/^(https?:\/\/)(localhost|127\.0\.0\.1)/i.test(clean)) {
      dom.qrHint.textContent = "Lưu ý: link localhost chỉ mở được trên chính máy tính này. Hãy dùng địa chỉ IP Wi-Fi hoặc link HTTPS công khai.";
    } else {
      dom.qrHint.textContent = "Mã QR trỏ thẳng tới địa chỉ trên. Có thể tải ảnh PNG hoặc in tờ QR đặt cạnh màn hình trưng bày.";
    }
  }
  function openQrModal() { renderQrModal(getActiveShareUrl()); dom.qrModal.classList.add("open"); }
  function closeQrModal() { dom.qrModal.classList.remove("open"); }

  function triggerInstallOrGuide() {
    openInstallModal();
  }

  function renderModalOfflineStatus() {
    if (!dom.installModal || !dom.installModal.classList.contains("open") || !IS_HTTP) return;
    const box = $("#modalOfflineBox", dom.installModalBody);
    if (!box) return;
    const n = state.cachedSongs.size;
    const total = D.songs.length;
    if (!IS_SECURE_SW) {
      box.className = "modal-offline-box";
      box.innerHTML = `
        <div class="modal-offline-head">${I.get("smartphone", 17)} Đang thử qua Wi-Fi nội bộ (HTTP)</div>
        <p class="modal-offline-sub">Chế độ tự động lưu trọn bộ offline (chữ, 22 ảnh, 12 lịch 2027 và 15 bài hát) tự kích hoạt khi mở qua đường dẫn HTTPS (Vercel / GitHub Pages).</p>
      `;
      return;
    }
    if (n >= total) {
      box.className = "modal-offline-box is-done";
      box.innerHTML = `
        <div class="modal-offline-head">${I.get("checkCircle", 18)} Đã lưu trọn bộ 100% về máy</div>
        <p class="modal-offline-sub">Đủ chữ, 22 ảnh, 12 tờ lịch 2027 và ${n}/${total} bài hát. Tắt mạng vẫn mở và nghe đầy đủ, không cần tải thêm.</p>
      `;
      return;
    }
    if (state.downloadingAll) {
      const pct = Math.min(100, Math.round((n / total) * 100));
      box.className = "modal-offline-box";
      box.innerHTML = `
        <div class="modal-offline-head">${I.get("download", 17)} Đang tải trọn bộ về máy: ${n}/${total} bài hát...</div>
        <p class="modal-offline-sub">Chữ, font tiếng Việt, 22 ảnh &amp; 12 tờ lịch 2027 đã lưu sẵn. Vui lòng giữ mạng ít giây để tải nốt nhạc offline.</p>
        <div class="modal-offline-track"><div class="modal-offline-fill" style="width:${pct}%"></div></div>
      `;
      return;
    }
    box.className = "modal-offline-box";
    box.innerHTML = `
      <div class="modal-offline-head">${I.get("download", 17)} Đã lưu chữ, 22 ảnh, 12 lịch &amp; ${n}/${total} bài hát</div>
      <p class="modal-offline-sub" style="margin-bottom:10px;">Bấm 1 lần bên dưới để lưu nốt trọn bộ 15 bài hát về máy (khoảng 24 MB), dùng offline hoàn toàn.</p>
      <button type="button" class="btn btn-green" style="width:100%;" id="modalDlAllBtn">${I.get("download", 16)} Tải trọn bộ về máy ngay (ảnh + lịch + 15 bài)</button>
    `;
    const dl = $("#modalDlAllBtn", box);
    if (dl) {
      dl.addEventListener("click", () => {
        state.userClearedAudio = false;
        state.syncBarDismissed = false;
        downloadAllMediaAndSongs();
      });
    }
  }

  function openInstallModal() {
    const zipBtn = D.meta.offlineZipUrl
      ? `<div class="install-divider"></div><a class="btn btn-outline" style="width:100%;text-decoration:none;" href="${esc(D.meta.offlineZipUrl)}" target="_blank" rel="noopener">${I.get("download", 16)} Tải gói cài đặt máy tính (.zip)</a>`
      : "";
    const inappTip = isInAppBrowser()
      ? `<div class="note-box" style="margin-top:0;margin-bottom:12px;"><strong>Đang mở bằng Zalo / trình duyệt nhúng:</strong> Hãy bấm dấu <strong>⋯</strong> ở góc trên phải màn hình → chọn <strong>Mở bằng Safari / Chrome</strong> trước khi cài ra màn hình chính.</div>`
      : "";
    const nativeBtn = state.deferredInstallPrompt
      ? `<button type="button" class="btn btn-primary" style="width:100%;" id="modalNativeInstallBtn">${I.get("download", 16)} Cài biểu tượng ra màn hình chính (1 chạm)</button>`
      : "";
    let html = "";
    if (!IS_HTTP) {
      html = `
        <p style="font-size:0.9rem;color:var(--ink-2);margin-bottom:12px;">
          Bạn đang mở trực tiếp bản offline trên máy tính. Toàn bộ chữ, ảnh, lịch 2027 và 15 bài hát đã nằm sẵn trong máy, chạy không cần mạng.
        </p>
        <div class="note-box" style="margin-top:0;">
          Để chiến sĩ quét QR trên điện thoại: chạy <strong>CHAY_TEST_QR_DIEN_THOAI.bat</strong> để thử qua Wi-Fi, hoặc đưa thư mục lên <strong>Vercel / Cloudflare Pages / GitHub Pages</strong> (xem file hướng dẫn).
        </div>
        ${zipBtn}
      `;
    } else if (isIOS()) {
      html = `${inappTip}
        <div id="modalOfflineBox"></div>
        <div class="install-divider"></div>
        <p style="font-size:0.9rem;color:var(--ink-2);margin-bottom:8px;">
          Trên iPhone / iPad (Safari), làm theo 2 bước để giữ bền dữ liệu offline và tạo biểu tượng như app:
        </p>
        <div class="install-step"><span class="install-step-num">1</span><div>Bấm nút <strong>Chia sẻ</strong> (ô vuông có mũi tên lên) ở thanh dưới trình duyệt Safari.</div></div>
        <div class="install-step"><span class="install-step-num">2</span><div>Chọn <strong>Thêm vào MH chính</strong>, sau đó bấm <strong>Thêm</strong> ở góc trên phải.</div></div>
        ${zipBtn}
      `;
    } else {
      html = `${inappTip}
        <div id="modalOfflineBox"></div>
        <div class="install-divider"></div>
        ${nativeBtn || `
          <p style="font-size:0.9rem;color:var(--ink-2);margin-bottom:8px;">
            Trên điện thoại Android (Chrome / Edge / Cốc Cốc):
          </p>
          <div class="install-step"><span class="install-step-num">1</span><div>Bấm biểu tượng <strong>ba chấm</strong> ở góc trên phải trình duyệt.</div></div>
          <div class="install-step"><span class="install-step-num">2</span><div>Chọn <strong>Cài đặt ứng dụng</strong> hoặc <strong>Thêm vào màn hình chính</strong>.</div></div>
        `}
        ${zipBtn}
      `;
    }
    dom.installModalBody.innerHTML = html;
    dom.installModal.classList.add("open");
    renderModalOfflineStatus();
    const nativeEl = $("#modalNativeInstallBtn", dom.installModalBody);
    if (nativeEl) {
      nativeEl.addEventListener("click", () => {
        if (!state.deferredInstallPrompt) return;
        state.deferredInstallPrompt.prompt();
        state.deferredInstallPrompt.userChoice.finally(() => {
          state.deferredInstallPrompt = null;
          openInstallModal();
        });
      });
    }
  }

  function openMoreSheet() { dom.sheetBackdrop.classList.add("open"); dom.moreSheet.classList.add("open"); }
  function closeMoreSheet() { dom.sheetBackdrop.classList.remove("open"); dom.moreSheet.classList.remove("open"); }

  // ---------- Optional Kiosk Idle Return (only in Fullscreen on desktop) ----------
  let idleTimer = null;
  function resetIdle() {
    clearTimeout(idleTimer);
    if (window.innerWidth > 900 && document.fullscreenElement) {
      idleTimer = setTimeout(() => {
        if (state.sectionId !== "home" && !state.isPlaying) goTo("home");
      }, KIOSK_IDLE_MS);
    }
  }
  ["click", "touchstart", "mousemove", "keydown"].forEach((e) => document.addEventListener(e, resetIdle));

  // ---------- Global Events ----------
  dom.brandHomeBtn.addEventListener("click", () => goTo("home"));
  dom.mobileHomeBtn.addEventListener("click", () => goTo("home"));
  dom.prevBtn.addEventListener("click", () => { const i = D.sections.findIndex((s) => s.id === state.sectionId); if (i > 0) goTo(D.sections[i - 1].id); });
  dom.nextBtn.addEventListener("click", () => { const i = D.sections.findIndex((s) => s.id === state.sectionId); if (i < D.sections.length - 1) goTo(D.sections[i + 1].id); });

  dom.searchInput.addEventListener("input", (e) => {
    dom.searchClear.classList.toggle("visible", e.target.value.length > 0);
    runSearch(e.target.value, dom.searchResults, false);
  });
  dom.searchClear.addEventListener("click", () => {
    dom.searchInput.value = "";
    dom.searchClear.classList.remove("visible");
    dom.searchResults.classList.remove("open");
    dom.searchInput.focus();
  });
  dom.mobileSearchInput.addEventListener("input", (e) => runSearch(e.target.value, dom.mobileSearchResults, true));
  document.addEventListener("click", (e) => { if (!e.target.closest(".search-wrap")) dom.searchResults.classList.remove("open"); });

  $$(".font-opt").forEach((b) => b.addEventListener("click", () => {
    const fs = b.dataset.fs;
    document.body.classList.remove("fs-sm", "fs-md", "fs-lg");
    document.body.classList.add(fs);
    $$(".font-opt").forEach((x) => x.classList.toggle("active", x.dataset.fs === fs));
  }));

  $("#openQrBtn").addEventListener("click", openQrModal);
  $("#sheetQrBtn").addEventListener("click", () => { closeMoreSheet(); openQrModal(); });
  dom.qrClose.addEventListener("click", closeQrModal);
  dom.qrModal.addEventListener("click", (e) => { if (e.target === dom.qrModal) closeQrModal(); });
  dom.qrUrlInput.addEventListener("input", (e) => {
    const v = e.target.value.trim();
    if (isValidHttpUrl(v)) {
      try { localStorage.setItem(QR_STORAGE_KEY, v); } catch (_) {}
      renderQrModal(v);
      if (state.sectionId === "home") renderHome();
    } else {
      $("#qrDownloadPngBtn").disabled = true;
      $("#qrPrintBtn").disabled = true;
      $("#qrCopyBtn").disabled = true;
    }
  });
  $("#qrCopyBtn").addEventListener("click", () => {
    const v = dom.qrUrlInput.value.trim();
    if (isValidHttpUrl(v)) navigator.clipboard?.writeText(v).then(() => showToast("Đã sao chép đường dẫn"));
  });
  $("#qrDownloadPngBtn").addEventListener("click", () => {
    const v = dom.qrUrlInput.value.trim();
    if (isValidHttpUrl(v)) downloadQrPng(v);
  });
  $("#qrPrintBtn").addEventListener("click", () => {
    if (isValidHttpUrl(dom.qrUrlInput.value.trim())) window.print();
  });

  $("#topInstallBtn").addEventListener("click", triggerInstallOrGuide);
  $("#sheetInstallBtn").addEventListener("click", () => { closeMoreSheet(); triggerInstallOrGuide(); });
  $("#inappClose").addEventListener("click", () => $("#inappBanner").classList.remove("visible"));
  dom.syncBarClose.addEventListener("click", () => { state.syncBarDismissed = true; dom.syncBar.classList.remove("visible"); });
  dom.installClose.addEventListener("click", () => dom.installModal.classList.remove("open"));
  dom.installModal.addEventListener("click", (e) => { if (e.target === dom.installModal) dom.installModal.classList.remove("open"); });

  dom.sheetClose.addEventListener("click", closeMoreSheet);
  dom.sheetBackdrop.addEventListener("click", closeMoreSheet);

  dom.miniPlayerBar.addEventListener("click", (e) => { if (e.target.closest("#miniPlayBtn")) togglePlay(); else goTo("songs"); });
  dom.mobileMiniPlayBtn.addEventListener("click", togglePlay);
  dom.mobileMiniOpenBtn.addEventListener("click", () => goTo("songs"));
  dom.mobileMiniNextBtn.addEventListener("click", playNext);

  $("#fullscreenBtn").addEventListener("click", () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  });
  document.addEventListener("fullscreenchange", () => {
    $("#topFsIco").innerHTML = I.get(document.fullscreenElement ? "minimize" : "maximize", 15);
    resetIdle();
  });

  dom.lightboxClose.addEventListener("click", closeLightbox);
  dom.lightbox.addEventListener("click", (e) => { if (e.target === dom.lightbox) closeLightbox(); });

  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    const typing = tag === "INPUT" || tag === "TEXTAREA";
    if (e.key === "Escape") {
      closeQrModal(); dom.installModal.classList.remove("open"); closeLightbox(); closeMoreSheet();
      dom.searchResults.classList.remove("open");
      return;
    }
    if (typing) return;
    if (e.key === "/") { e.preventDefault(); dom.searchInput.focus(); }
    else if (e.key === "ArrowRight") { const i = D.sections.findIndex((s) => s.id === state.sectionId); if (i < D.sections.length - 1) goTo(D.sections[i + 1].id); }
    else if (e.key === "ArrowLeft") { const i = D.sections.findIndex((s) => s.id === state.sectionId); if (i > 0) goTo(D.sections[i - 1].id); }
    else if (e.key === " " && state.sectionId === "songs") { e.preventDefault(); togglePlay(); }
    else if (state.sectionId === "quiz" && state.quiz.mode === "running" && state.quiz.answered === null && ["1", "2", "3", "4"].includes(e.key)) {
      answerQuiz(Number(e.key) - 1);
    }
  });

  function tickClock() {
    const n = new Date();
    dom.sidebarClock.textContent = `${String(n.getHours()).padStart(2, "0")}:${String(n.getMinutes()).padStart(2, "0")} (${String(n.getDate()).padStart(2, "0")}/${String(n.getMonth() + 1).padStart(2, "0")})`;
  }

  // Boot
  hydrateIcons();
  initMediaSession();
  if (isInAppBrowser()) {
    $("#inappBanner").classList.add("visible");
  }
  tickClock();
  setInterval(tickClock, 30000);
  registerSW();
  const h = location.hash.replace("#", "");
  goTo(D.sections.some((s) => s.id === h) ? h : "home");
})();
