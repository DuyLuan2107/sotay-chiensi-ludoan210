/* =====================================================================
   Service Worker — Sổ tay chiến sĩ số (Lữ đoàn Phòng không 210)
   Lưu trọn bộ lõi, font VN & toàn bộ ảnh ngay lần quét QR đầu tiên:
   - CORE_CACHE (sotay210-core-v10): lõi giao diện, 14 font VN tự host,
     logo, icon tròn nền trong, 2 cờ vector SVG, 7 ảnh biểu trưng/bảng gốc & 12 tờ lịch 2027
     (~3.4 MB) để 100% chữ & ảnh dùng offline ngay kể cả chưa từng mở mục.
   - MEDIA_CACHE (sotay210-media-v1): dự phòng cache động cho ảnh phát sinh.
   - AUDIO_CACHE (sotay210-audio-v1): 15 bài hát quy định .m4a (tải lẻ
     từng bài hoặc trọn bộ, hỗ trợ HTTP 206 Range tua mượt trên Safari iPhone).
   ===================================================================== */

const CORE_CACHE = "sotay210-core-v10";
const MEDIA_CACHE = "sotay210-media-v1";
const AUDIO_CACHE = "sotay210-audio-v1";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./assets/css/fonts.css",
  "./assets/css/style.css",
  "./assets/js/qrcode.js",
  "./assets/js/icons.js",
  "./assets/js/data.js",
  "./assets/js/app.js",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/apple-touch-icon.png",
  "./assets/icons/favicon-32.png",
  "./assets/fonts/be-vietnam-pro-vietnamese-italic-400-0.woff2",
  "./assets/fonts/be-vietnam-pro-latin-italic-400-1.woff2",
  "./assets/fonts/be-vietnam-pro-vietnamese-normal-400-2.woff2",
  "./assets/fonts/be-vietnam-pro-latin-normal-400-3.woff2",
  "./assets/fonts/be-vietnam-pro-vietnamese-normal-500-4.woff2",
  "./assets/fonts/be-vietnam-pro-latin-normal-500-5.woff2",
  "./assets/fonts/be-vietnam-pro-vietnamese-normal-600-6.woff2",
  "./assets/fonts/be-vietnam-pro-latin-normal-600-7.woff2",
  "./assets/fonts/be-vietnam-pro-vietnamese-normal-700-8.woff2",
  "./assets/fonts/be-vietnam-pro-latin-normal-700-9.woff2",
  "./assets/fonts/source-serif-4-vietnamese-italic-400-0.woff2",
  "./assets/fonts/source-serif-4-latin-italic-400-1.woff2",
  "./assets/fonts/source-serif-4-vietnamese-normal-500-4.woff2",
  "./assets/fonts/source-serif-4-latin-normal-500-5.woff2",
  "./assets/images/logo-ludoan-210.png",
  "./assets/images/symbol-quoc-ky.svg",
  "./assets/images/symbol-quan-ky.svg",
  "./assets/images/symbol-quoc-huy.jpg",
  "./assets/images/symbol-quan-hieu.jpg",
  "./assets/images/symbol-quan-khu-1.jpg",
  "./assets/images/poster-ngay-le.jpg",
  "./assets/images/poster-lich-su-210.jpg",
  "./assets/images/poster-truyen-thong-210.jpg",
  "./assets/images/poster-thi-dua-2027.jpg",
  "./assets/images/calendar/thang-01.jpg",
  "./assets/images/calendar/thang-02.jpg",
  "./assets/images/calendar/thang-03.jpg",
  "./assets/images/calendar/thang-04.jpg",
  "./assets/images/calendar/thang-05.jpg",
  "./assets/images/calendar/thang-06.jpg",
  "./assets/images/calendar/thang-07.jpg",
  "./assets/images/calendar/thang-08.jpg",
  "./assets/images/calendar/thang-09.jpg",
  "./assets/images/calendar/thang-10.jpg",
  "./assets/images/calendar/thang-11.jpg",
  "./assets/images/calendar/thang-12.jpg"
];

function cleanResponse(res) {
  if (!res.redirected) return res;
  return new Response(res.body, {
    status: res.status,
    statusText: res.statusText,
    headers: res.headers
  });
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CORE_CACHE).then((cache) =>
      Promise.all(
        CORE_ASSETS.map((u) =>
          fetch(u, { cache: "no-cache" })
            .then((r) => (r.ok ? cache.put(u, cleanResponse(r)) : null))
            .catch(() => null)
        )
      )
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  const keep = new Set([CORE_CACHE, MEDIA_CACHE, AUDIO_CACHE]);
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => !keep.has(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function buildRangeResponse(request, fullRes) {
  const range = request.headers.get("range");
  if (!range) return fullRes;
  const buf = await fullRes.arrayBuffer();
  const total = buf.byteLength;
  const m = /bytes=(\d+)-(\d*)/.exec(range);
  if (!m) return fullRes;
  const start = parseInt(m[1], 10);
  const end = m[2] ? Math.min(parseInt(m[2], 10), total - 1) : total - 1;
  if (start >= total || end < start) {
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${total}` } });
  }
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    statusText: "Partial Content",
    headers: {
      "Content-Type": fullRes.headers.get("Content-Type") || "audio/mp4",
      "Content-Range": `bytes ${start}-${end}/${total}`,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes"
    }
  });
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Audio: cache-first with Range support
  if (url.pathname.includes("/assets/audio/")) {
    event.respondWith((async () => {
      const cache = await caches.open(AUDIO_CACHE);
      const cleanUrl = new URL(url.pathname, self.location.origin).href;
      const cached = await cache.match(cleanUrl);
      if (cached) return buildRangeResponse(req, cached.clone());
      try {
        const full = await fetch(cleanUrl);
        if (full && full.status === 200) {
          await cache.put(cleanUrl, full.clone());
          return buildRangeResponse(req, full);
        }
        return fetch(req);
      } catch (_) {
        return new Response("Offline", { status: 503 });
      }
    })());
    return;
  }

  // Fonts: cache-first forever (search both caches)
  if (url.pathname.includes("/assets/fonts/")) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CORE_CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => hit || new Response("", { status: 503 })))
    );
    return;
  }

  // Raster images (posters, crests, 12 calendar sheets): search CORE_CACHE + MEDIA_CACHE first
  if (url.pathname.includes("/assets/images/") && /\.(jpe?g|png|webp)$/i.test(url.pathname) && !url.pathname.endsWith("logo-ludoan-210.png")) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(MEDIA_CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => hit || new Response("", { status: 503 })))
    );
    return;
  }

  // Navigation: network-first with offline fallback
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copyHome = cleanResponse(res.clone());
            const copyIndex = cleanResponse(res.clone());
            caches.open(CORE_CACHE).then((c) =>
              Promise.all([c.put("./", copyHome), c.put("./index.html", copyIndex)])
            );
          }
          return res;
        })
        .catch(() => caches.match("./").then((c) => c || caches.match("./index.html")))
    );
    return;
  }

  // Core assets: stale-while-revalidate
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res.ok && res.status === 200) {
          const copy = res.clone();
          caches.open(CORE_CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => hit || new Response("", { status: 503 }));
      return hit || net;
    })
  );
});
