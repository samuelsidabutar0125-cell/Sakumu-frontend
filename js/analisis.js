var namaBulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];

var gambarPeringatan = "../assets/icon/peringatan.png";

var sidebar = document.getElementById("sidebar");
var overlay = document.getElementById("overlay");
var tombolMenu = document.getElementById("tombolMenu");
var tombolKeluar = document.getElementById("tombolKeluar");
var tombolRentang = document.getElementById("tombolRentang");
var latarPopup = document.getElementById("latarPopup");
var tombolTerapkan = document.getElementById("tombolTerapkan");
var tombolBatal = document.getElementById("tombolBatal");
var pilihBulan = document.getElementById("pilihBulan");
var pilihTahun = document.getElementById("pilihTahun");
var isiKategori = document.getElementById("isiKategori");

var daftarKategori = [
    { nama: "Makanan / Minuman", ikon: "../assets/icon/makanan.png", total: 0 },
    { nama: "Transportasi", ikon: "../assets/icon/bus.png", total: 0 },
    { nama: "Pendidikan", ikon: "../assets/icon/pendidikan.png", total: 0 },
    { nama: "Tempat Tinggal", ikon: "../assets/icon/rumah.png", total: 0 },
    { nama: "Kebutuhan Lainnya", ikon: "../assets/icon/lainnya.png", total: 0 }
];

var bulanAktif = 0;
var tahunAktif = 0;
var totalPengeluaran = 0;

function ambilData(kunci) {
    var data = localStorage.getItem(kunci);

    if (data == null) {
        return [];
    }
    return JSON.parse(data);
}

function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
}

function dua(angka) {
    if (angka < 10) {
        return "0" + angka;
    }
    return String(angka);
}

function cariNomorKategori(nama) {
    for (var i = 0; i < daftarKategori.length; i++) {
        if (daftarKategori[i].nama == nama) {
            return i;
        }
    }
    return daftarKategori.length - 1;
}

function aturBulanAwal() {
    var hariIni = new Date();
    var bulanDipilih = localStorage.getItem(kunciUser("bulanDipilih"));

    bulanAktif = hariIni.getMonth();
    tahunAktif = hariIni.getFullYear();

    if (bulanDipilih != null) {
        var bagian = bulanDipilih.split(" ");
        var nomor = namaBulan.indexOf(bagian[0]);

        if (nomor >= 0 && bagian.length == 2) {
            bulanAktif = nomor;
            tahunAktif = Number(bagian[1]);
        }
    }
}

function isiPilihan() {
    var tahunIni = new Date().getFullYear();
    var tahunAwal = Math.min(tahunIni - 5, tahunAktif);
    var tahunAkhir = Math.max(tahunIni + 1, tahunAktif);

    pilihBulan.innerHTML = "";
    pilihTahun.innerHTML = "";

    for (var i = 0; i < namaBulan.length; i++) {
        var opsiBulan = document.createElement("option");
        opsiBulan.value = i;
        opsiBulan.textContent = namaBulan[i];
        pilihBulan.appendChild(opsiBulan);
    }

    for (var t = tahunAkhir; t >= tahunAwal; t--) {
        var opsiTahun = document.createElement("option");
        opsiTahun.value = t;
        opsiTahun.textContent = t;
        pilihTahun.appendChild(opsiTahun);
    }
}

function hitungPengeluaran() {
    var semua = ambilData(kunciUser("transaksi"));
    var awalan = tahunAktif + "-" + dua(bulanAktif + 1);

    totalPengeluaran = 0;

    for (var i = 0; i < daftarKategori.length; i++) {
        daftarKategori[i].total = 0;
    }

    for (var j = 0; j < semua.length; j++) {
        if (semua[j].jenis == "pengeluaran" && String(semua[j].tanggal).substring(0, 7) == awalan) {
            var nomor = cariNomorKategori(semua[j].kategori);
            var nominal = Number(semua[j].nominal);

            daftarKategori[nomor].total = daftarKategori[nomor].total + nominal;
            totalPengeluaran = totalPengeluaran + nominal;
        }
    }

    daftarKategori.sort(function (a, b) {
        return b.total - a.total;
    });
}

function tampilAnalisis() {
    tombolRentang.textContent = namaBulan[bulanAktif] + " " + tahunAktif;
    document.getElementById("totalPengeluaran").textContent = formatRupiah(totalPengeluaran);

    isiKategori.innerHTML = "";

    for (var i = 0; i < daftarKategori.length; i++) {
        var baris = document.createElement("tr");
        var kolomNama = document.createElement("td");
        var kolomNominal = document.createElement("td");
        var sel = document.createElement("div");
        sel.className = "sel-kategori";

        var ikon = document.createElement("img");
        ikon.src = daftarKategori[i].ikon;
        ikon.alt = daftarKategori[i].nama;

        var nama = document.createElement("span");
        nama.textContent = daftarKategori[i].nama;

        sel.appendChild(ikon);
        sel.appendChild(nama);

        if (i == 0 && daftarKategori[i].total > 0) {
            var peringatan = document.createElement("img");
            peringatan.src = gambarPeringatan;
            peringatan.alt = "Peringatan";
            peringatan.className = "peringatan";
            sel.appendChild(peringatan);
        }

        kolomNama.appendChild(sel);
        kolomNominal.textContent = formatRupiah(daftarKategori[i].total);

        baris.appendChild(kolomNama);
        baris.appendChild(kolomNominal);
        isiKategori.appendChild(baris);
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

function bukaPopup() {
    isiPilihan();
    pilihBulan.value = bulanAktif;
    pilihTahun.value = tahunAktif;
    latarPopup.classList.add("tampil");
}

function tutupPopup() {
    latarPopup.classList.remove("tampil");
}

function terapkanPilihan() {
    bulanAktif = Number(pilihBulan.value);
    tahunAktif = Number(pilihTahun.value);

    hitungPengeluaran();
    tampilAnalisis();
    tutupPopup();
}

tombolMenu.addEventListener("click", bukaSidebar);
overlay.addEventListener("click", tutupSidebar);
tombolRentang.addEventListener("click", bukaPopup);
tombolTerapkan.addEventListener("click", terapkanPilihan);
tombolBatal.addEventListener("click", tutupPopup);

latarPopup.addEventListener("click", function (event) {
    if (event.target == latarPopup) {
        tutupPopup();
    }
});

tombolKeluar.addEventListener("click", function (event) {
    event.preventDefault();

    if (confirm("Yakin ingin keluar?")) {
        window.location.href = "../html/login.html";
    }
});

aturBulanAwal();
hitungPengeluaran();
tampilAnalisis();