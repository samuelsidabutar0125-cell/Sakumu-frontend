if (localStorage.getItem("emailUser") == null) {
    window.location.href = "../html/login.html";
} else if (adaSaldo() == false) {
    window.location.href = "../html/masukan_saldo.html";
}

var namaBulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];
var namaHari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
var judulKolom = ["Tanggal", "Keterangan", "Kategori", "Nominal"];

var gambarDompetSenang = "../assets/image/dompet_senang.png";
var gambarDompetSedih = "../assets/image/dompet_sedih.png";
var gambarTropi = "../assets/image/nontifikasi_penghargaan.png";
var batasSaldo = 50000;

var sidebar = document.getElementById("sidebar");
var overlay = document.getElementById("overlay");
var tombolMenu = document.getElementById("tombolMenu");
var tombolKeluar = document.getElementById("tombolKeluar");
var tombolLonceng = document.getElementById("tombolLonceng");
var panelNotifikasi = document.getElementById("panelNotifikasi");
var daftarNotifikasi = document.getElementById("daftarNotifikasi");
var popup = document.getElementById("popup");
var tombolTutup = document.getElementById("tombolTutup");

var bulanAktif = "";
var totalPemasukan = 0;
var totalPengeluaran = 0;
var totalSaldo = 0;

function ambilData(kunci) {
    var data = localStorage.getItem(kunci);

    if (data == null) {
        return [];
    }
    return JSON.parse(data);
}

function formatRupiah(angka) {
    if (angka < 0) {
        return "-RP " + Math.abs(angka).toLocaleString("id-ID");
    }
    return "RP " + angka.toLocaleString("id-ID");
}

function tampilNama() {
    var nama = localStorage.getItem("namaUser");

    if (nama == null || nama == "") {
        var email = localStorage.getItem("emailUser");

        if (email != null && email != "") {
            nama = email.split("@")[0];
        } else {
            nama = "username";
        }
    }
    document.getElementById("nama_lengkap").textContent = nama;
}

function tampilTanggal() {
    var sekarang = new Date();
    var hari = namaHari[sekarang.getDay()];
    var tanggal = sekarang.getDate();
    var bulan = namaBulan[sekarang.getMonth()];
    var tahun = sekarang.getFullYear();

    document.getElementById("tanggal").textContent =
        hari + ", " + tanggal + " " + bulan + " " + tahun;
}

function formatTanggal(teks) {
    var bagian = teks.split("-");
    return bagian[2] + "/" + bagian[1] + "/" + bagian[0];
}

function bulanDariTanggal(teks) {
    var bagian = teks.split("-");
    return namaBulan[Number(bagian[1]) - 1] + " " + bagian[0];
}

function hitungRingkasan() {
    var hariIni = new Date();
    var semua = ambilData(kunciUser("transaksi"));

    bulanAktif = localStorage.getItem(kunciUser("bulanDipilih"));
    if (bulanAktif == null) {
        bulanAktif = namaBulan[hariIni.getMonth()] + " " + hariIni.getFullYear();
    }

    var saldoAwal = totalSaldoBulan(bulanAktif);

    totalPemasukan = saldoAwal;
    totalPengeluaran = 0;

    for (var i = 0; i < semua.length; i++) {
        if (bulanDariTanggal(semua[i].tanggal) == bulanAktif) {
            var jenis = String(semua[i].jenis).toLowerCase();

            if (jenis == "pemasukan") {
                totalPemasukan = totalPemasukan + Number(semua[i].nominal);
            } else if (jenis == "pengeluaran") {
                totalPengeluaran = totalPengeluaran + Number(semua[i].nominal);
            }
        }
    }

    totalSaldo = totalPemasukan - totalPengeluaran;

    document.getElementById("totalSaldo").textContent = formatRupiah(totalSaldo);
    document.getElementById("totalPemasukan").textContent = formatRupiah(totalPemasukan);
    document.getElementById("totalPengeluaran").textContent = formatRupiah(totalPengeluaran);
}

function tampilDompet() {
    var gambarDompet = document.getElementById("gambarDompet");

    if (totalSaldo < batasSaldo) {
        gambarDompet.src = gambarDompetSedih;
        gambarDompet.alt = "dompet_sedih";
    } else {
        gambarDompet.src = gambarDompetSenang;
        gambarDompet.alt = "dompet_senang";
    }
}

function tampilTabel() {
    var semua = ambilData(kunciUser("transaksi"));
    var isiTabel = document.getElementById("isiTabel");

    isiTabel.innerHTML = "";

    if (semua.length == 0) {
        var barisKosong = document.createElement("tr");
        var sel = document.createElement("td");
        sel.colSpan = 4;
        sel.className = "kosong";
        sel.style.textAlign = "center";
        sel.textContent = "Belum ada transaksi";
        barisKosong.appendChild(sel);
        isiTabel.appendChild(barisKosong);
        return;
    }

    var terakhir = semua.slice(-3).reverse();

    for (var i = 0; i < terakhir.length; i++) {
        var data = terakhir[i];
        var tanda = "+";

        if (String(data.jenis).toLowerCase() == "pengeluaran") {
            tanda = "-";
        }

        var isi = [
            formatTanggal(data.tanggal),
            data.keterangan,
            data.kategori,
            tanda + formatRupiah(Number(data.nominal))
        ];

        var baris = document.createElement("tr");

        for (var j = 0; j < isi.length; j++) {
            var kolom = document.createElement("td");
            kolom.setAttribute("data-label", judulKolom[j]);
            kolom.textContent = isi[j];
            baris.appendChild(kolom);
        }
        isiTabel.appendChild(baris);
    }
}

function tampilPopup(notif) {
    var gambar = gambarTropi;

    if (notif.jenis == "sedih") {
        gambar = gambarDompetSedih;
    }

    document.getElementById("gambarPopup").src = gambar;
    document.getElementById("judulPopup").textContent = notif.judul;
    document.getElementById("isiPopup").textContent = notif.isi;
    popup.classList.add("tampil");
}

function buatItemNotifikasi(notif) {
    var item = document.createElement("li");
    item.textContent = notif.judul + " (" + notif.bulan + ")";

    item.addEventListener("click", function () {
        panelNotifikasi.classList.remove("tampil");
        tampilPopup(notif);
    });
    return item;
}

function tampilDaftarNotifikasi() {
    var data = ambilData(kunciUser("notifikasi"));

    daftarNotifikasi.innerHTML = "";

    if (data.length == 0) {
        var kosong = document.createElement("li");
        kosong.textContent = "Belum ada notifikasi";
        daftarNotifikasi.appendChild(kosong);
        return;
    }

    for (var i = data.length - 1; i >= 0; i--) {
        daftarNotifikasi.appendChild(buatItemNotifikasi(data[i]));
    }
}

function cekNotifikasi() {
    var bagian = bulanAktif.split(" ");
    var nomorBulan = namaBulan.indexOf(bagian[0]);
    var tahun = Number(bagian[1]);
    var awalBulanDepan = new Date(tahun, nomorBulan + 1, 1);
    var sekarang = new Date();

    if (sekarang < awalBulanDepan) {
        return;
    }

    var data = ambilData(kunciUser("notifikasi"));

    for (var i = 0; i < data.length; i++) {
        if (data[i].bulan == bulanAktif) {
            return;
        }
    }

    var baru;

    if (totalSaldo <= 0) {
        baru = {
            bulan: bulanAktif,
            jenis: "sedih",
            judul: "Pengeluaran Bulan Ini Melebihi Batas",
            isi: "Pengeluaran bulan ini melebihi batas. Sayang sekali target hemat bulan ini belum berhasil. Yuk, atur strategi lebih ketat lagi di bulan depan."
        };
    } else {
        baru = {
            bulan: bulanAktif,
            jenis: "tropi",
            judul: "Penghargaan Berhemat Bulan Ini",
            isi: "Selamat! Anda berhasil menuntaskan misi berhemat bulan ini. Pertahankan kebiasaan baikmu untuk bulan berikutnya."
        };
    }

    data.push(baru);
    localStorage.setItem(kunciUser("notifikasi"), JSON.stringify(data));
    tampilPopup(baru);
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
        localStorage.removeItem("namaUser");
        localStorage.removeItem("emailUser");
        localStorage.removeItem("avatarUser");
        window.location.href = "../html/login.html";
    }
});

tombolLonceng.addEventListener("click", function () {
    panelNotifikasi.classList.toggle("tampil");
});

tombolTutup.addEventListener("click", function () {
    popup.classList.remove("tampil");
});

tampilNama();
tampilTanggal();
setInterval(tampilTanggal, 1000);
hitungRingkasan();
tampilDompet();
tampilTabel();
cekNotifikasi();
tampilDaftarNotifikasi();