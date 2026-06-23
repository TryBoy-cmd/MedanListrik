"""
Web Server untuk Medan Listrik
Menjalankan HTTP server lokal pada port 8000
"""

import http.server
import socketserver
import os
import webbrowser
from pathlib import Path

# Konfigurasi
PORT = 8000
HANDLER = http.server.SimpleHTTPRequestHandler

# Dapatkan direktori script
SCRIPT_DIR = Path(__file__).parent.absolute()

def run_server():
    """Menjalankan HTTP server"""
    os.chdir(SCRIPT_DIR)
    
    with socketserver.TCPServer(("", PORT), HANDLER) as httpd:
        server_url = f"http://localhost:{PORT}"
        
        print("=" * 60)
        print("🌐 MEDAN LISTRIK - Web Server")
        print("=" * 60)
        print(f"\n✅ Server sedang berjalan di: {server_url}")
        print(f"📁 Direktori: {SCRIPT_DIR}")
        print(f"🔧 Port: {PORT}")
        print("\n💡 Tekan Ctrl+C untuk menghentikan server\n")
        print("=" * 60 + "\n")
        
        try:
            # Buka browser otomatis
            try:
                webbrowser.open(server_url)
                print("🌍 Membuka browser...\n")
            except:
                print(f"⚠️ Tidak bisa membuka browser otomatis. Buka manual: {server_url}\n")
            
            # Jalankan server
            httpd.serve_forever()
            
        except KeyboardInterrupt:
            print("\n\n⏹️ Server dihentikan oleh user")
            print("=" * 60)

if __name__ == "__main__":
    run_server()
