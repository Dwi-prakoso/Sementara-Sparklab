# Menyiapkan GitHub bersama tim

Dokumen ini adalah petunjuk untuk pemilik akun. Paket belum membuat repo atau mengirim undangan.

## A. Pilih pemilik dan nama

- Nama repo yang diusulkan: sparklab-absensi.
- Visibility: Private.
- Jika Dude Vybe sudah memiliki GitHub Organization, gunakan organisasi tersebut.
- Jika belum, mulai dari akun GitHub Mahmud dan undang rekan sebagai collaborator. Akun personal tidak menyediakan pembagian peran segranular Organization.
- Tetapkan siapa yang memegang kepemilikan dan pemulihan akun. Gunakan akun masing-masing, jangan satu password bersama.
- Jangan menambahkan lisensi open source sebelum pengaturan haknya disepakati.

## B. Buat repo kosong dan unggah paket

1. Ekstrak ZIP. Buka folder sparklab-absensi yang berisi README.md.
2. Di GitHub, pilih New repository. Nama: sparklab-absensi. Pilih Private.
3. Untuk cara terminal di bawah, jangan centang pembuatan README, .gitignore, atau license di GitHub; file awal sudah ada dalam paket.
4. Buka folder tadi di VS Code, lalu Terminal > New Terminal. Pastikan Git sudah terpasang.
5. Jalankan perintah berikut. Ganti USERNAME dengan pemilik repo sebenarnya sebelum menjalankan git remote add.

```bash
git init
git add .
git commit -m "chore: siapkan alur kerja proyek SparkLab"
git branch -M main
git remote add origin https://github.com/USERNAME/sparklab-absensi.git
git push -u origin main
```

Autentikasi menggunakan mekanisme login Git yang tersedia di komputermu. Jangan menempelkan token ke URL, README, atau chat. Jika Git meminta nama/email commit, gunakan identitas GitHub milikmu; jangan mengisi dengan identitas rekan.

Setelah push, periksa README.md, docs/, .gitignore dan folder .github/ sudah ada. Folder .github penting agar template issue dan PR terbaca.

Alternatif: GitHub Desktop dapat digunakan untuk commit/push bila belum nyaman dengan terminal. Tetap pastikan seluruh isi folder, termasuk .github dan .gitignore, ikut masuk.

## C. Undang rekan

Untuk repo personal:
1. Buka repository > Settings > Collaborators > Add people.
2. Cari username GitHub rekan yang sudah dikonfirmasi.
3. Kirim undangan; rekan menerima dari akun masing-masing.
4. Rekan clone repo ke komputernya.

Untuk Organization, gunakan akses repository sesuai peran. Mahmud memegang pengelolaan; berikan akses menulis hanya kepada anggota yang mengembangkan. Akses repo bukan pengganti kesepakatan kerahasiaan dan hak hasil kerja.

Jangan otomatis mengundang klien ke repo internal. Pasal 11 meminta kejelasan pilihan hak terlebih dahulu. Tinjauan klien dapat dilakukan melalui staging dan dokumen UAT.

## D. Atur main dan review

Aturan tim yang diusulkan:
- Tidak ada push langsung ke main setelah inisialisasi.
- Perubahan melalui PR, setidaknya satu persetujuan dari rekan selain pembuat.
- Percakapan review diselesaikan; tidak ada force push atau penghapusan main.
- Terapkan aturan kepada admin juga jika tersedia.
- Tambahkan pemeriksaan build/lint/test yang benar-benar sesuai stack setelah aplikasinya ada. Paket ini tidak memasang CI kosong yang seolah-olah memvalidasi aplikasi.

Protected branches untuk private repo memerlukan paket yang mendukungnya, misalnya Pro untuk repo personal atau Team untuk organisasi. Bila opsi tidak tersedia, tetap gunakan private repo dan disiplin review manual; pahami bahwa kesepakatan manual tidak bisa menahan push secara teknis. Jangan membuat repo publik hanya untuk mendapat fitur tersebut.

## E. Buat board pekerjaan

Buat GitHub Project dengan visibility private, beri nama “SparkLab Delivery”, dan tambahkan tim yang berhak mengakses. Atur kolom:
Backlog → Ready → In Progress → Review → Testing → Done.

Properti yang diusulkan:
- PIC / assignee
- Priority: P0, P1, P2
- Milestone / target minggu
- Jenis: task, bug, change
- Blocked: ya/tidak

Buat label task, bug, change-request, needs-approval dan blocked. Buat milestones M1 Fondasi, M2 Absensi, M3 Admin dan Insentif, M4 UAT, M5 Rilis. Sesuaikan tanggal setelah kickoff jelas.

Salin BACKLOG.md menjadi issues; daftar tersebut belum otomatis terpasang di GitHub. Nomor B01 dan seterusnya adalah kode rencana, bukan nomor issue GitHub.

## F. Siklus anggota tim

```bash
git switch main
git pull --ff-only
git switch -c feat/check-in
# Kerjakan perubahan, lalu periksa git diff.
git add NAMA_FILE_YANG_DIUBAH
git commit -m "feat: tambah alur check-in"
git push -u origin feat/check-in
```

Ganti NAMA_FILE_YANG_DIUBAH dengan file yang benar. Lalu buka PR ke main melalui GitHub. Isi template dan hubungkan issue yang benar. Sesudah review dan merge, hapus branch yang sudah selesai.

Jangan menjalankan git init lagi di clone rekan. Jika pull gagal karena perubahan lokal, periksa dan selesaikan dahulu; jangan menghapus pekerjaan rekan atau memakai force push sebagai jalan pintas.

## Sumber resmi

Diakses 5 November 2026:
- https://docs.github.com/en/get-started/using-github/github-flow
- https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/inviting-collaborators-to-a-personal-repository
- https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/permission-levels-for-a-personal-account-repository
- https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches

