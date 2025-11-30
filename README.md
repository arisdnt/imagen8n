# 🖼️ Image Links - React + Netlify

Project React.js sederhana untuk menampilkan list direct link gambar yang ada di folder `/img/`. Cocok untuk hosting gambar di Netlify.

## ✨ Fitur

- ✅ Direct link access ke semua gambar
- ✅ UI sederhana - hanya list link
- ✅ **Deteksi gambar otomatis** - tidak perlu manual update JSON
- ✅ Responsive design
- ✅ Siap deploy ke Netlify

## 📁 Struktur Project

```
imagen8n/
├── public/
│   └── img/              # 👈 Upload gambar Anda di sini
│       ├── sample1.jpg
│       ├── sample2.jpg
│       └── sample3.jpg
├── src/
│   ├── App.jsx           # Komponen utama (auto-detect gambar)
│   ├── App.css           # Styling aplikasi
│   └── main.jsx          # Entry point
├── netlify.toml          # Konfigurasi Netlify
└── package.json
```

## 🚀 Cara Menggunakan

### 1. Install Dependencies

```bash
npm install
```

### 2. Upload Gambar

Letakkan file gambar Anda di folder `public/img/`. Contoh:
- `public/img/foto1.jpg`
- `public/img/banner.png`
- `public/img/logo.svg`

**Gambar akan otomatis terdeteksi!** Tidak perlu edit file JSON atau konfigurasi apapun.

### 3. Run Development Server

```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5174`

### 4. Build untuk Production

```bash
npm run build
```

## 🌐 Deploy ke Netlify

### Cara 1: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login ke Netlify
netlify login

# Deploy
netlify deploy --prod
```

### Cara 2: Netlify Dashboard

1. Push project ke GitHub repository
2. Login ke [Netlify](https://netlify.com)
3. Click "New site from Git"
4. Pilih repository Anda
5. Netlify akan otomatis detect konfigurasi dari `netlify.toml`
6. Click "Deploy site"

### Cara 3: Drag & Drop

1. Build project: `npm run build`
2. Login ke [Netlify](https://netlify.com)
3. Drag & drop folder `dist` ke Netlify dashboard

## 🔗 Akses Direct Link

Setelah deploy, gambar Anda bisa diakses dengan format:

```
https://namasite.netlify.app/img/namafile.jpg
```

Contoh:
- `https://mysite.netlify.app/img/foto1.jpg`
- `https://mysite.netlify.app/img/banner.png`

## 📝 Catatan Penting

- Semua gambar HARUS diletakkan di folder `public/img/`
- Format yang didukung: JPG, PNG, GIF, SVG, WebP, dll
- File di folder `public/` akan langsung tersedia sebagai static assets
- Konfigurasi redirect di `netlify.toml` memastikan routing React bekerja dengan baik

## 🎨 Kustomisasi

### Mengubah Warna

Edit file `src/App.css`, bagian `:root`:

```css
:root {
  --primary: #667eea;        /* Warna utama */
  --secondary: #764ba2;      /* Warna sekunder */
  --bg-light: #f8f9fa;       /* Background terang */
}
```

### Menambah Fitur Auto-list Images

Jika ingin otomatis mendeteksi semua gambar di folder, Anda perlu:
1. Gunakan API/endpoint untuk list files, atau
2. Generate daftar file saat build time menggunakan Vite plugin

## 🛠️ Tech Stack

- **React** - UI Framework
- **Vite** - Build Tool
- **Netlify** - Hosting Platform
- **CSS** - Styling (dengan gradient & animations)

## 📄 License

MIT - Silakan gunakan untuk project pribadi atau komersial.

---

Made with ❤️ for easy image hosting
