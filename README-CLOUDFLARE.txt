UNDANGAN DIGITAL NADIA & ZIKRI — PAKET CLOUDFLARE PAGES + D1

ISI PAKET
- index.html dan assets/: website undangan dan media
- functions/api/wishes.js: API untuk membaca dan menyimpan ucapan
- schema.sql: struktur tabel database ucapan

PENTING
Paket ini perlu di-deploy melalui GitHub + Cloudflare Pages (Git integration),
atau Wrangler CLI. Jangan gunakan Dashboard > Drag and drop untuk paket ini:
Cloudflare Dashboard Drag and drop tidak mengompilasi folder functions/.

LANGKAH RINGKAS
1. Buat repository baru di GitHub, misalnya undangan-nadia-zikri.
2. Upload SEMUA ISI folder paket ini ke root repository (index.html harus terlihat
   di halaman utama repository; jangan upload folder ZIP-nya).
3. Cloudflare Dashboard > Workers & Pages > Create application > Pages > Connect to Git.
4. Pilih repository undangan-nadia-zikri. Framework preset: None. Build command: kosong.
   Build output directory: / (jika UI tidak menerima /, gunakan .).
5. Setelah project terbuat, buka Storage & databases > D1 SQL Database > Create database.
   Nama database: wedding-guestbook.
6. Buka database > Console, salin seluruh isi schema.sql, lalu Execute.
7. Buka Workers & Pages > project undangan > Settings > Bindings > Add > D1 database.
   Variable name: DB. Pilih database wedding-guestbook. Save.
8. Trigger deployment baru (Deployments > Retry deployment, atau push commit baru).
9. Uji website: kirim satu ucapan percobaan. Refresh halaman dan pastikan ucapan masih ada.

CATATAN
- Fungsi API menggunakan binding bernama DB. Huruf besar-kecil harus sama persis.
- Database D1 dibuat terpisah dari file website; jangan upload schema.sql sebagai asset
Deployment test - Nadia dan Zikri.
  dan jangan letakkan database di folder assets.
- Jangan membagikan kredensial Cloudflare atau GitHub kepada siapa pun.
- Domain khusus dapat disambungkan setelah alamat *.pages.dev berhasil diuji.
