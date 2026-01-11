// Ambil elemen pengumuman
const judul = document.getElementById('judul-pengumuman');
const isi = document.getElementById('isi-pengumuman');

// Jika kosong, tampilkan pesan default
if (!judul.textContent.trim() && !isi.textContent.trim()) {
    judul.textContent = "TIDAK ADA PENGUMUMAN SAAT INI";
    isi.textContent = "";
}