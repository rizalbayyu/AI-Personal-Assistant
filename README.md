# J.A.R.V.I.S Lite AI Assistant

J.A.R.V.I.S Lite adalah Asisten AI ini difokuskan sebagai *Personal Productivity Assistant* yang memberikan jawaban cerdas, efisien, ringkas, dan jelas.

## Fitur Utama

- **Multi-Model AI:** Mendukung dua pilihan *Large Language Model* (LLM) mutakhir:
  - Google Gemini (`gemini-2.5-flash-lite`)
  - Anthropic Claude (`claude-haiku-4-5-20251001`)
- **Memori Kontekstual:** Menyimpan riwayat percakapan sehingga AI memahami konteks obrolan sebelumnya secara berkelanjutan.

## Prasyarat

- [Node.js](https://nodejs.org/) (Versi 18 atau lebih tinggi direkomendasikan)
- API Key aktif dari Google Gemini (Google AI Studio)
- (Opsional) API Key aktif dari Anthropic Console jika ingin menggunakan model Claude.

## Cara Instalasi

1. Pastikan Anda sudah mengunduh/mengkloning repositori ini.
2. Buka terminal di direktori proyek dan jalankan perintah untuk menginstal dependensi:
   ```bash
   npm install
   ```
3. Salin file *environment example* untuk membuat file `.env`:
   ```bash
   cp .env.example .env
   ```
   *(Atau secara manual: buat file bernama `.env` lalu salin isi dari `.env.example` ke dalamnya).*
4. Buka file `.env` dan masukkan API Key Anda:
   ```env
   GEMINI_API_KEY=api_key_google_anda_di_sini
   ANTHROPIC_API_KEY=api_key_anthropic_anda_di_sini
   ```

## Menjalankan Aplikasi

Jalankan *server* menggunakan perintah:
```bash
node index.js
```

Aplikasi akan berjalan di `http://localhost:3000`. Buka tautan tersebut di peramban (*browser*) Anda untuk berinteraksi dengan J.A.R.V.I.S Lite!
