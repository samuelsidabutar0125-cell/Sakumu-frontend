var namaBulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];
var singkatBulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

var sidebar = document.getElementById("sidebar");
var overlay = document.getElementById("overlay");
var tombolMenu = document.getElementById("tombolMenu");
var tombolKeluar = document.getElementById("tombolKeluar");
var pilihBulan = document.getElementById("pilihBulan");
var daftarRiwayat = document.getElementById("daftarRiwayat");

function ambilData(kunci) {
    var data = localStorage.getItem(kunci);

    if (data == null) {
        return [];
    }
    return JSON.parse(data);
}

function formatRupiah(angka) {
    return "RP " + angka.toLocaleString("id-ID");
}

function bulanDariTanggal(teks) {
    var bagian = teks.split("-");
    return namaBulan[Number(bagian[1]) - 1] + " " + bagian[0];
}

function ambilJam(transaksi) {
    if (transaksi.jam == undefined) {
        return "00:00";
    }
    return transaksi.jam;
}

function formatWaktu(transaksi) {
    var bagian = transaksi.tanggal.split("-");
    var hasil = Number(bagian[2]) + " " + singkatBulan[Number(bagian[1]) - 1] + " " + bagian[0];

    if (transaksi.jam != undefined) {
        hasil = hasil + ", " + transaksi.jam.replace(":", ".");
    }
    return hasil;
}

function isiPilihanBulan() {
    var hariIni = new Date();

    for (var i = 0; i < 12; i++) {
        var nomor = hariIni.getMonth() - i;
        var tahun = hariIni.getFullYear();

        if (nomor < 0) {
            nomor = nomor + 12;
            tahun = tahun - 1;
        }

        var pilihan = document.createElement("option");
        pilihan.value = namaBulan[nomor] + " " + tahun;
        pilihan.text = namaBulan[nomor] + " " + tahun;
        pilihBulan.appendChild(pilihan);
    }

    var semua = document.createElement("option");
    semua.value = "semua";
    semua.text = "Semua Bulan";
    pilihBulan.appendChild(semua);
}

function buatBaris(transaksi) {
    var baris = document.createElement("div");
    baris.className = "baris";

    var waktu = document.createElement("span");
    waktu.className = "waktu";
    waktu.textContent = formatWaktu(transaksi);

    var keterangan = document.createElement("span");
    keterangan.className = "keterangan";
    keterangan.textContent = transaksi.keterangan;

    var nominal = document.createElement("span");
    nominal.className = "nominal";

    if (transaksi.jenis == "pemasukan") {
        nominal.classList.add("pemasukan");
        nominal.textContent = "+" + formatRupiah(Number(transaksi.nominal));
    } else {
        nominal.textContent = formatRupiah(Number(transaksi.nominal));
    }

    baris.appendChild(waktu);
    baris.appendChild(keterangan);
    baris.appendChild(nominal);
    return baris;
}

function tampilRiwayat() {
    var semuaTransaksi = ambilData(kunciUser("transaksi"));
    var dipilih = pilihBulan.value;
    var data = [];

    for (var i = 0; i < semuaTransaksi.length; i++) {
        if (dipilih == "semua" || bulanDariTanggal(semuaTransaksi[i].tanggal) == dipilih) {
            data.push(semuaTransaksi[i]);
        }
    }

    daftarRiwayat.innerHTML = "";

    if (data.length == 0) {
        var kosong = document.createElement("p");
        kosong.className = "kosong";
        kosong.textContent = "Belum ada transaksi di bulan ini";
        daftarRiwayat.appendChild(kosong);
        return;
    }

    data.sort(function (a, b) {
        var kunciA = a.tanggal + " " + ambilJam(a);
        var kunciB = b.tanggal + " " + ambilJam(b);

        if (kunciA < kunciB) {
            return 1;
        }
        if (kunciA > kunciB) {
            return -1;
        }
        return 0;
    });

    var bulanTerakhir = "";

    for (var j = 0; j < data.length; j++) {
        var bulan = bulanDariTanggal(data[j].tanggal);

        if (bulan != bulanTerakhir) {
            var judul = document.createElement("h2");
            judul.className = "judul-bulan";
            judul.textContent = bulan;
            daftarRiwayat.appendChild(judul);
            bulanTerakhir = bulan;
        }
        daftarRiwayat.appendChild(buatBaris(data[j]));
    }
}

function bukaSidebar() {
    sidebar.classList.add("buka");
    overlay.classList.add("tampil");
}

function tutupSidebar() {
    sidebar.classList.remove("buka");
    overlay.classList.remove("tampil");
}

tombolMenu.addEventListener("click", bukaSidebar);
overlay.addEventListener("click", tutupSidebar);

tombolKeluar.addEventListener("click", function (event) {
    event.preventDefault();

    if (confirm("Yakin ingin keluar?")) {
        window.location.href = "../html/login.html";
    }
});

pilihBulan.addEventListener("change", tampilRiwayat);

isiPilihanBulan();
tampilRiwayat();