Nama: Muhammad Emil Fikar
Kelas: 11 B
Nama Proyek: Mini Project 3 — Dashboard React + CSS Modules


1. Definisi Stack & Arsitektur
ReactJS dengan Vite
Styling menggunakan CSS Modules
Menggunakan component React
AI Assistant: ChatGPT
Alasan Pemisahan Komponen

Saya memisahkan component seperti Sidebar, Navbar, dan StatsCard agar kode lebih rapi dan mudah digunakan kembali.

Struktur folder:

src/
 ├── components/
 │    ├── Sidebar.jsx
 │    ├── Sidebar.module.css
 │    ├── Navbar.jsx
 │    ├── Navbar.module.css
 │    ├── StatsCard.jsx
 │    └── StatsCard.module.css
 │
 ├── App.jsx
 ├── App.module.css
 ├── index.css
 └── main.jsx

2. Strategi Prompting
Prompt 1

"Buatkan dashboard React menggunakan component dan CSS Modules."

Prompt 2

"Buatkan desain dashboard modern dengan sidebar dan card statistik."

Hasil Evaluasi Prompt

AI memberikan struktur dashboard dengan baik, tetapi saya tetap memperbaiki beberapa bagian layout dan memahami cara kerja CSS Modules.

3. Log Problem Solving
Deskripsi Error / Bug

Muncul error:

Failed to resolve import "./App.module.css"
Langkah Investigasi

Saya mengecek struktur folder dan nama file CSS Modules.

Kolaborasi dengan AI

Saya meminta AI menjelaskan penyebab error dan posisi file yang benar.

Solusi Akhir

Ternyata file App.module.css belum dibuat di folder src. Setelah membuat file dengan nama yang benar, project kembali berjalan normal.

4. Refleksi Pribadi

Saya belajar cara membuat dashboard menggunakan component React dan CSS Modules. Saya juga memahami bahwa CSS Modules membuat styling lebih rapi dan tidak bentrok dengan component lain.