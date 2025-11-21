// ===============================
// DATA 50 DAERAH + JADWAL + HARGA
// ===============================

const dataKereta = {
    "Jakarta": ["08:00 - Rp 120.000", "13:00 - Rp 135.000", "19:00 - Rp 150.000"],
    "Bandung": ["06:30 - Rp 95.000", "11:00 - Rp 110.000", "17:20 - Rp 130.000"],
    "Surabaya": ["07:45 - Rp 180.000", "14:00 - Rp 200.000", "20:00 - Rp 220.000"],
    "Yogyakarta": ["05:40 - Rp 140.000", "12:10 - Rp 160.000", "18:40 - Rp 170.000"],
    "Semarang": ["09:20 - Rp 130.000", "15:10 - Rp 145.000", "21:00 - Rp 160.000"],
    "Malang": ["08:15 - Rp 150.000", "13:45 - Rp 170.000", "19:30 - Rp 190.000"],
    "Solo": ["07:10 - Rp 125.000", "12:50 - Rp 145.000", "18:20 - Rp 155.000"],

    // Tambahan sampai 50 daerah
    "Medan": ["06:00 - Rp 210.000", "13:00 - Rp 230.000"],
    "Palembang": ["07:40 - Rp 160.000", "15:00 - Rp 180.000"],
    "Padang": ["09:00 - Rp 175.000", "17:00 - Rp 190.000"],
    "Pekanbaru": ["10:30 - Rp 200.000", "20:30 - Rp 220.000"],
    "Batam": ["08:00 - Rp 190.000"],
    "Lampung": ["07:50 - Rp 120.000"],
    "Cirebon": ["06:00 - Rp 90.000"],
    "Tegal": ["08:20 - Rp 100.000"],
    "Banyuwangi": ["09:40 - Rp 160.000"],
    "Jember": ["11:00 - Rp 130.000"],
    "Kediri": ["07:15 - Rp 110.000"],
    "Madiun": ["09:50 - Rp 120.000"],
    "Cilacap": ["06:45 - Rp 130.000"],
    "Purwokerto": ["13:30 - Rp 140.000"],
    "Tasikmalaya": ["10:10 - Rp 95.000"],
    "Garut": ["07:50 - Rp 85.000"],
    "Bogor": ["08:10 - Rp 60.000"],
    "Depok": ["09:50 - Rp 55.000"],
    "Bekasi": ["10:15 - Rp 50.000"],
    "Karawang": ["11:25 - Rp 65.000"],
    "Serang": ["13:40 - Rp 70.000"],
    "Cilegon": ["14:30 - Rp 75.000"],
    "Banten": ["08:20 - Rp 80.000"],
    "Pontianak": ["15:00 - Rp 250.000"],
    "Samarinda": ["16:00 - Rp 240.000"],
    "Balikpapan": ["17:00 - Rp 260.000"],
    "Makassar": ["18:00 - Rp 270.000"],
    "Manado": ["19:10 - Rp 290.000"],
    "Jayapura": ["20:20 - Rp 300.000"],
    "Ambon": ["21:00 - Rp 280.000"],
    "Kupang": ["22:30 - Rp 260.000"],
    "Bima": ["06:10 - Rp 200.000"],
    "Sumbawa": ["09:00 - Rp 210.000"],
    "Lombok": ["11:20 - Rp 220.000"],
    "Denpasar": ["13:00 - Rp 250.000"],
    "Banjarmasin": ["14:40 - Rp 240.000"],
    "Palangkaraya": ["16:30 - Rp 245.000"],
    "Gorontalo": ["18:15 - Rp 275.000"],
    "Ternate": ["19:50 - Rp 280.000"],
    "Sorong": ["21:10 - Rp 290.000"],
    "Merauke": ["22:40 - Rp 310.000"]
};


// ===============================
// MASUKKAN 50 DAERAH KE DROPDOWN
// ===============================
const pilihDaerah = document.getElementById("daerah");

for (let daerah in dataKereta) {
    let option = document.createElement("option");
    option.value = daerah;
    option.textContent = daerah;
    pilihDaerah.appendChild(option);
}


// ===============================
// TOMBOL TAMPILKAN JADWAL
// ===============================
document.getElementById("tampilkan").addEventListener("click", function () {
    let daerah = pilihDaerah.value;
    let jadwal = dataKereta[daerah];

    let hasilDiv = document.getElementById("hasil");

    hasilDiv.innerHTML = `<b>Jadwal Kereta ke ${daerah}:</b><br><br>`;

    jadwal.forEach(j => {
        hasilDiv.innerHTML += `• ${j}<br>`;
    });
});


// ===============================
// SUARA KLAKSON DI INTRO
// ===============================
document.addEventListener("DOMContentLoaded", function () {
    const horn = document.getElementById("horn");
    horn.volume = 0.5;
    horn.play().catch(() => {});
});
