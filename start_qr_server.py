#!/usr/bin/env python3
"""
May chu Wi-Fi noi bo cho So tay chien si so - Lu doan Phong khong 210
Ho tro HTTP 206 Range cho nhac .m4a (tua muot tren iPhone/Android).
"""
import functools
import http.server
import mimetypes
import os
import re
import socket
import socketserver
import webbrowser
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PORT = 8088

mimetypes.add_type("audio/mp4", ".m4a")
mimetypes.add_type("font/woff2", ".woff2")
mimetypes.add_type("application/manifest+json", ".webmanifest")
mimetypes.add_type("application/manifest+json", ".json")


def detect_lan_ip() -> str:
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "127.0.0.1"


class RangeHandler(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        path = self.translate_path(self.path)
        if os.path.isdir(path):
            return super().send_head()
        if not os.path.exists(path):
            self.send_error(404, "File not found")
            return None
        ctype = self.guess_type(path)
        file_size = os.path.getsize(path)
        range_header = self.headers.get("Range")
        f = open(path, "rb")
        if range_header:
            m = re.match(r"bytes=(\d+)-(\d*)", range_header)
            if m:
                start = int(m.group(1))
                end = min(int(m.group(2)) if m.group(2) else file_size - 1, file_size - 1)
                if start >= file_size or start > end:
                    f.close()
                    self.send_response(416)
                    self.send_header("Content-Range", f"bytes */{file_size}")
                    self.end_headers()
                    return None
                length = end - start + 1
                f.seek(start)
                self.send_response(206)
                self.send_header("Content-Type", ctype)
                self.send_header("Content-Range", f"bytes {start}-{end}/{file_size}")
                self.send_header("Content-Length", str(length))
                self.send_header("Accept-Ranges", "bytes")
                self.send_header("Cache-Control", "no-cache")
                self.end_headers()
                self._rem = length
                return f
        self._rem = None
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(file_size))
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        return f

    def copyfile(self, source, outputfile):
        rem = getattr(self, "_rem", None)
        if rem is None:
            return super().copyfile(source, outputfile)
        while rem > 0:
            chunk = source.read(min(65536, rem))
            if not chunk:
                break
            outputfile.write(chunk)
            rem -= len(chunk)

    def log_message(self, format, *args):
        pass


class ThreadedServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


def main():
    ip = detect_lan_ip()
    url = f"http://{ip}:{PORT}/"
    no_open = "--no-open" in os.sys.argv

    qr_html = f"""<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Mã QR – Sổ tay chiến sĩ số Lữ đoàn 210</title>
  <link rel="stylesheet" href="assets/css/fonts.css" />
  <style>
    body {{ margin:0; padding:28px; font-family:"Be Vietnam Pro",system-ui,sans-serif; background:#f2f5f9; color:#162235; display:flex; align-items:center; justify-content:center; min-height:100vh; box-sizing:border-box; }}
    .card {{ background:#fff; border:2px solid #152742; border-radius:16px; padding:28px 30px; max-width:440px; width:100%; text-align:center; box-shadow:0 14px 36px rgba(14,27,46,0.12); }}
    .head {{ display:flex; align-items:center; justify-content:center; gap:12px; text-align:left; margin-bottom:18px; }}
    .head img {{ width:54px; height:54px; border-radius:50%; border:2px solid #e2b13c; }}
    h1 {{ font-family:"Source Serif 4",Georgia,serif; margin:0; font-size:1.38rem; color:#152742; line-height:1.15; }}
    .sub {{ font-size:0.83rem; color:#a61c22; font-weight:600; margin-top:2px; }}
    #qr {{ width:246px; height:246px; margin:0 auto 14px; padding:10px; border:1px solid #dde3ec; border-radius:10px; background:#fff; }}
    #qr svg {{ width:100%; height:100%; display:block; }}
    .url {{ font-weight:600; font-size:0.88rem; color:#152742; word-break:break-all; background:#f8fafc; padding:8px 12px; border-radius:8px; border:1px solid #dde3ec; }}
    .note {{ font-size:0.82rem; color:#435066; margin-top:12px; line-height:1.5; }}
    .btn {{ display:inline-block; margin-top:16px; padding:10px 20px; border-radius:6px; background:#152742; color:#fff; text-decoration:none; font-size:0.86rem; font-weight:600; }}
    @media print {{ body {{ background:#fff; }} .btn {{ display:none; }} }}
  </style>
</head>
<body>
  <div class="card">
    <div class="head">
      <img src="assets/images/logo-ludoan-210.png" alt="Logo Lữ đoàn 210" />
      <div>
        <h1>Sổ tay chiến sĩ số</h1>
        <div class="sub">Lữ đoàn Phòng không 210 – Quân khu 1</div>
      </div>
    </div>
    <div id="qr"></div>
    <div class="url">{url}</div>
    <div class="note">Điện thoại và máy tính cần kết nối <strong>cùng mạng Wi-Fi</strong>. Mở camera hoặc Zalo quét mã để trải nghiệm ngay 10 mục nội dung, 15 bài hát thật và Lịch 2027.</div>
    <a class="btn" href="{url}">Mở Sổ tay trên máy tính</a>
  </div>
  <script src="assets/js/qrcode.js"></script>
  <script>
    var q = qrcode(0, "M");
    q.addData("{url}", "Byte");
    q.make();
    document.getElementById("qr").innerHTML = q.createSvgTag({{ cellSize: 6, margin: 1, scalable: true }});
  </script>
</body>
</html>"""
    (ROOT / "MA_QR_TEST_WIFI.html").write_text(qr_html, encoding="utf-8")

    handler = functools.partial(RangeHandler, directory=str(ROOT))
    with ThreadedServer(("0.0.0.0", PORT), handler) as httpd:
        print("=" * 62)
        print("  SO TAY CHIEN SI SO - LU DOAN PHONG KHONG 210 (LAN QR)")
        print("=" * 62)
        print(f"  Mo tren dien thoai (cung Wi-Fi): {url}")
        print(f"  Trang quet QR: {url}MA_QR_TEST_WIFI.html")
        print("  Nhan Ctrl + C de tat may chu.")
        print("=" * 62)
        if not no_open:
            webbrowser.open(f"{url}MA_QR_TEST_WIFI.html")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nDa tat may chu.")


if __name__ == "__main__":
    main()
