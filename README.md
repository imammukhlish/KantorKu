# Kantorku — Kantor AI Multi-Agent 3D

> **Kantorku** adalah aplikasi kantor virtual 3D tempat hingga **12 agent AI** bekerja bersama layaknya satu tim nyata. Setiap agent memiliki meja kerja sendiri di kantor 3D, sesi akun web AI yang terisolasi penuh (mendukung Muse AI, ChatGPT, Gemini, Claude, DeepSeek, hingga jalur API Key opsional), serta instruksi kerja tetap (SOP) dan Knowledge Base masing-masing. Dilengkapi **Auto-Susun Workflow oleh Leader**, handoff antar-agent otomatis, **Rapat Multi-Agent + Notulen Markdown**, Broadcast serentak, serta manajemen Tim & Export/Import konfigurasi lintas **Windows Desktop** dan **Android**.

---

## Fitur Utama

### 1. Kantor Virtual 3D Interaktif
- Visualisasi gedung kantor 2 lantai + area Coffee Shop & Taman Baca dengan hingga **12 agent aktif** dan **17 slot meja**.
- Kustomisasi tampilan karakter tiap agent (warna baju, gaya rambut/hijab/peci, warna rambut, warna kulit) serta sinkronisasi **warna tim** langsung di scene 3D.
- Pantau status bekerja, progres langkah, dan antrean pesan agent secara real-time di atas meja masing-masing.

### 2. Multi-Slot Akun Web AI Terisolasi & Jalur API Key Opsional
- Setiap slot memiliki sesi penyimpanan terisolasi (`cookie` dan login antar-slot tidak saling bercampur).
- Mendukung preset **Muse AI**, **ChatGPT**, **Gemini**, **Claude**, **DeepSeek**, maupun **URL kustom** apa pun.
- **Toolbar Mini di Jendela Slot (Desktop)**: dilengkapi tombol **Back / Forward / Reload**, **Address Bar** untuk ganti URL langsung di jendela slot, serta tombol cepat **"Oper Jawaban Terakhir ke Slot Lain…"** untuk handoff 1 klik langsung dari jendela chat AI.
- **Jalur API Key Opsional**: mendukung berbagai provider AI dengan penyimpanan kunci terenkripsi lokal (AES-256-GCM) dan **Combo Fallback** otomatis jika satu model gagal/limit.

### 3. Skill / SOP Tetap per Agent
- Setiap agent dapat diberi instruksi kerja permanen (misalnya gaya copywriting persuasif atau format hasil berupa tabel & checklist), lengkap dengan preset siap pakai.
- SOP tetap ini otomatis disisipkan saat agent menjalankan **Workflow**, **Broadcast**, **Rapat**, maupun **Oper Cepat**.

### 4. Auto-Susun Workflow oleh Leader & Handoff Antar-Slot
- Cukup ketik **1 perintah besar** (misalnya *"Buat materi peluncuran produk X"*), lalu agent **Leader** otomatis memecahnya menjadi urutan langkah terstruktur dan menugaskannya ke slot-slot yang sesuai.
- Mendukung rantai tugas campuran antar-slot Akun Web dan API Key, lengkap dengan jeda **Persetujuan Manual** (edit hasil, ambil ulang, ulangi, atau lompati) dan penyimpanan otomatis hasil ke file Markdown.

### 5. Knowledge Base (`.txt` / `.md` per Agent, Tim, & Kantor)
- Unggah dokumen produk, SOP bisnis, atau panduan gaya bahasa (`.txt`/`.md`, maks 2 MB) maupun catatan langsung.
- Dokumen dipecah per bagian dan otomatis diambil potongan paling relevan saat agent mengerjakan tugas, rapat, atau broadcast — tanpa mengubah dokumen menjadi instruksi sistem — serta mencantumkan sumber referensi pada hasil Markdown.

### 6. Rapat Multi-Agent + Notulen Otomatis
- Pilih 2–4 agent untuk berdiskusi bergiliran dengan **Leader sebagai moderator** (mendukung intervensi arahan pengguna di tengah diskusi).
- Ringkasan keputusan dan transkrip diskusi tersimpan otomatis sebagai dokumen Markdown rapi di folder `notulen/`.

### 7. Monitor, Broadcast Serentak, Tim, & Export/Import Config
- **Monitor Sesi**: pantau slot aktif/hangat, status bekerja, jumlah pesan belum dibaca, dan kuota dari satu layar.
- **Broadcast Multi-Slot**: kirim satu perintah serentak ke banyak slot akun web sekaligus (opsional menyertakan SOP & Knowledge Base tiap agent).
- **Tim & Template Tim**: kelola grup tim beserta warna tim di 3D dan terapkan template tim siap pakai.
- **Export / Import Config Aman**: pindahkan atau bagikan konfigurasi agent, URL slot, SOP, tim, dan template dalam format JSON **tanpa menyertakan API key maupun cookie login** (mendukung format lintas **Desktop ↔ Android**).

---

## Dukungan Platform

| Kemampuan | Windows Desktop (`.exe` Portable) | Android (APK) |
|---|---|---|
| Kantor 3D Interaktif & Tap Meja | Tersedia (kualitas Rendah/Sedang/Tinggi) | Tersedia (WebView lokal terintegrasi) |
| Multi-Slot Akun Web Terisolasi | Tersedia (jendela slot + toolbar mini) | 11 slot terisolasi penuh (`:acc1`–`:acc11`) |
| Keep-Alive & Hangatkan Semua Slot | Tersedia | Tersedia (layanan per slot) |
| Monitor Status, Unread, & Kuota | Tersedia | Tersedia |
| Broadcast Multi-Slot | Tersedia | Tersedia (Background Service) |
| Workflow, Auto-Susun Leader, SOP, KB, Rapat, & Tim | Tersedia penuh | Sinkronisasi profil slot via Export/Import Config |

---

## Privasi & Keamanan
- Seluruh data berjalan **secara lokal** di perangkat pengguna.
- Sesi login antar-slot terisolasi penuh; tidak ada server pihak ketiga yang menyimpan riwayat chat atau akun Anda.
- Fitur Export Config **tidak pernah menyertakan** API key, token, maupun cookie login.

---

> **Catatan Repositori:** Repositori publik ini memuat **README / dokumentasi produk Kantorku**. Berkas aplikasi, kode sumber, dan aset build tidak dipublikasikan di repositori ini.
