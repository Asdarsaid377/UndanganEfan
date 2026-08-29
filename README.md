# Undangan Digital Khitanan

Undangan digital sederhana, 100% statis (HTML/CSS/JS) — **tanpa backend/API**. Bisa langsung di-deploy ke GitHub Pages atau Vercel.

## Struktur

```
undangan/
├── index.html          # Halaman undangan (dibuka tamu)
├── generate.html        # Panel untuk membuat link per tamu
├── assets/
│   ├── css/style.css
│   ├── img/icons/        # ikon SVG (Twemoji, CC-BY 4.0)
│   ├── js/config.js     # ⚠️ EDIT FILE INI untuk isi data acara
│   ├── js/main.js       # logic halaman undangan
│   └── js/generate.js   # logic pembuat link
└── README.md
```

## Kredit aset

Ikon dekoratif menggunakan [Twemoji](https://twemoji.twitter.com/) (Twitter Emoji), berlisensi [CC-BY 4.0](https://creativecommons.org/licenses/by/4.0/). Disimpan lokal di `assets/img/icons/` sehingga situs tetap 100% statis tanpa memanggil layanan luar saat diakses.

## 1. Edit data acara

Buka `assets/js/config.js` dan ganti nama anak, tanggal, lokasi, nomor WhatsApp, dll sesuai acara kamu.

## 2. Coba di komputer sendiri (opsional)

Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
npx serve .
# atau
python3 -m http.server 8080
```

## 3. Cara kerja link per tamu

Nama tamu dikirim lewat parameter URL `?to=`, contoh:

```
https://situskamu.vercel.app/index.html?to=Budi%20Santoso
```

Halaman akan otomatis menampilkan "Kepada Yth. Bapak/Ibu/Saudara/i **Budi Santoso**".

Untuk membuat link ini secara massal, buka **`generate.html`** setelah situs sudah online: isi daftar nama tamu (satu nama per baris), lalu klik "Buat Link Undangan". Setiap link bisa langsung disalin atau dibagikan lewat WhatsApp.

> Halaman `generate.html` murni berjalan di browser (client-side) — tidak ada data yang dikirim ke server mana pun.

## 4. Deploy ke GitHub Pages

1. Buat repo baru di GitHub, push folder ini:
   ```bash
   git init
   git add .
   git commit -m "Undangan digital khitanan"
   git branch -M main
   git remote add origin https://github.com/USERNAME/NAMA-REPO.git
   git push -u origin main
   ```
2. Di repo GitHub: **Settings → Pages → Source** pilih branch `main`, folder `/ (root)`.
3. Tunggu beberapa menit, situs akan online di:
   `https://USERNAME.github.io/NAMA-REPO/`

## 5. Deploy ke Vercel (alternatif)

1. Push repo ke GitHub seperti langkah di atas.
2. Buka [vercel.com](https://vercel.com) → **Add New Project** → import repo tersebut.
3. Framework preset pilih **Other** (situs statis, tidak perlu build command).
4. Deploy. Situs akan online di `https://nama-project.vercel.app/`.

Setelah online, buka `https://nama-project.vercel.app/generate.html` untuk mulai membuat link tamu.
# UndanganEfan
