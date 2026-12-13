# Fleurish De Luxe — Website statis

Website dibuat menggunakan HTML, CSS, dan JavaScript murni agar bisa langsung dipublikasikan melalui GitHub Pages.

## Isi proyek
- `index.html` — Beranda
- `tentang.html` — Tentang Kami
- `katalog.html` — Katalog dan filter kategori
- `kontak.html` — Kontak dan formulir yang meneruskan pesan ke WhatsApp
- `style.css` — Gaya responsif
- `script.js` — Navigasi, filter katalog, dan interaksi WhatsApp
- `assets/images/` — Gambar yang dipakai situs
- `assets/reference/` — Empat gambar desain referensi yang diunggah

## Cara upload ke GitHub
1. Ekstrak ZIP ini.
2. Buka repository `fleurish-de-luxe`.
3. Klik **Add file → Upload files**.
4. Upload semua isi folder `fleurish-de-luxe` (bukan folder pembungkusnya) ke root repository.
5. Klik **Commit changes**.

## Hal yang wajib disesuaikan sebelum dipublikasikan
Buka `script.js`, lalu ganti:
- `WHATSAPP_NUMBER` dengan nomor WhatsApp bisnis yang benar, format internasional tanpa tanda `+`, spasi, atau tanda baca. Contoh format: `62812...`.
- `INSTAGRAM_URL` dan `FACEBOOK_URL` dengan URL akun resmi.

Periksa juga email, alamat, deskripsi, dan nama produk pada `kontak.html` serta `katalog.html`. Informasi kontak yang ada sekarang diambil dari teks pada desain referensi dan perlu dikonfirmasi sebelum digunakan secara publik.

## Mengganti foto produk
Ganti gambar dalam `assets/images/` dengan foto produk asli. Pertahankan nama file yang dipakai HTML, atau ubah `src` pada HTML sesuai nama file baru. Gambar `product-blue.jpg`, `product-red.jpg`, dan `product-placeholder.jpg` merupakan crop dari gambar desain referensi, bukan pengganti ideal untuk foto katalog resolusi penuh.

## Aktifkan GitHub Pages
1. Repository → **Settings** → **Pages**.
2. Build and deployment → Source: **Deploy from a branch**.
3. Branch: `main`, folder: `/ (root)`, lalu **Save**.
4. Tunggu deployment selesai. URL biasanya `https://USERNAME.github.io/fleurish-de-luxe/`.

## Google Analytics 4
Setelah situs terbit:
1. Buat GA4 property dan Web data stream.
2. Salin Measurement ID yang diawali `G-`.
3. Tambahkan tag GA4 di bagian `<head>` pada keempat file HTML. Gunakan ID yang sama di semua halaman.
4. Uji melalui Reports → Realtime. Pertimbangkan pemberitahuan privasi/cookie sesuai kebutuhan dan aturan yang berlaku.

Kode GA4 yang dipasang di setiap halaman (ganti `G-XXXXXXXXXX`):
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

## Catatan
- Situs ini front-end statis. Formulir kontak membuka WhatsApp dengan isi pesan terisi; tidak mengirim email atau menyimpan data di server.
- Semua file dalam repository Public dapat dilihat publik.
- Pastikan izin penggunaan foto, logo, dan font sudah sesuai.
