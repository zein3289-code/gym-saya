# Gym Saya — Aplikasi Pencatatan Gym Personal (Offline)

PWA personal untuk Dikky: split kustom nama bebas (tanpa preset), 187 gerakan
bawaan, progressive overload manual, report anatomi per otot. Semua data
tersimpan lokal di HP (localStorage), tanpa akun, PIN, atau server.

## Menjalankan lokal

Di folder ini:

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000` di browser. Di HP, buka alamat yang sama
lewat jaringan yang sama, lalu "Tambahkan ke Layar Utama" agar jadi seperti
aplikasi. Setelah pertama dibuka, aplikasi bisa dipakai offline.

Catatan: membuka `index.html` langsung sebagai file (file://) juga bisa untuk
mencoba, tetapi service worker/offline penuh dan instalasi PWA butuh
http(s) (localhost atau hosting statis seperti GitHub Pages).

## Cara pakai singkat

1. Menu **Split** → buat split dengan nama bebas (mis. Upper), ketuk kartunya.
2. **+ Tambah Gerakan** → cari/filter dari 187 gerakan, atau tambah manual.
   Isi beban saat ini (kg/plate) dan range repetisi sebagai titik awal.
3. Atur **interval overload** (tiap berapa minggu) di layar edit split atau
   menu Data. Besar kenaikan tidak dipatok.
4. Menu **Latihan** → pilih split hari ini. Otot yang menyala merah mengikuti
   gerakan di split itu. Stopwatch rest selalu tampil; ketuk untuk mulai/jeda.
5. Saat badge **Waktunya Overload** muncul, buka menu Split → edit gerakan →
   naikkan bebannya manual. Riwayat tanggal + beban lama/baru tercatat.
6. Menu **Report** → ketuk otot pada anatomi untuk melihat persentase
   kenaikan beban dari beban awal.
7. Menu **Data** → Backup mengunduh satu file JSON; Restore memulihkan dari
   file itu. Simpan file backup di tempat aman (mis. Google Drive).

Tidak ada pencatatan log sesi setelah latihan, sesuai keputusan awal.

## File

- `index.html` — struktur 4 layar + modal picker/edit gerakan
- `styles.css` — gaya layar utama dari Claude, token sama untuk layar lain
- `app.js` — logika aplikasi + data 187 gerakan tertanam
- `manifest.webmanifest`, `sw.js`, `icons/` — PWA/offline
