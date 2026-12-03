var sidebar = document.getElementById("sidebar");
var overlay = document.getElementById("overlay");
var tombolMenu = document.getElementById("tombolMenu");
var tombolKeluar = document.getElementById("tombolKeluar");
var form = document.getElementById("formTransaksi");
var inputKeterangan = document.getElementById("keterangan");
var inputNominal = document.getElementById("nominal");
var semuaKartu = document.querySelectorAll(".kartu-kategori");

var kategoriDipilih = "";

function tambahNol(angka) {
    if (angka < 10) {
        return "0" + angka;
    }
    return angka;
}

function ambilAngka(teks) {
    var hasil = "";

    for (var i = 0; i < teks.length; i++) {
        if ("0123456789".indexOf(teks[i]) != -1) {
            hasil = hasil + teks[i];
        }
    }
    return hasil;
}

function ambilData(kunci) {
    var data = localStorage.getItem(kunci);

    if (data == null) {
        return [];
    }
    return JSON.parse(data);
}

function hapusPilihan() {
    for (var i = 0; i < semuaKartu.length; i++) {
        semuaKartu[i].classList.remove("dipilih");
    }
}

for (var i = 0; i < semuaKartu.length; i++) {
    semuaKartu[i].addEventListener("click", function () {
        hapusPilihan();
        this.classList.add("dipilih");
        kategoriDipilih = this.getAttribute("data-kategori");
    });
}

inputNominal.addEventListener("input", function () {
    var angka = ambilAngka(inputNominal.value);

    if (angka == "") {
        inputNominal.value = "";
    } else {
        inputNominal.value = Number(angka).toLocaleString("id-ID");
    }
});

form.addEventListener("submit", function (event) {
    event.preventDefault();

    var keterangan = inputKeterangan.value.trim();
    var nominal = Number(ambilAngka(inputNominal.value));

    if (kategoriDipilih == "") {
        alert("Pilih kategori dulu ya");
        return;
    }

    if (keterangan == "") {
        alert("Keterangan tidak boleh kosong");
        return;
    }

    if (nominal <= 0) {
        alert("Nominal harus lebih dari 0");
        return;
    }

    var sekarang = new Date();
    var tanggal = sekarang.getFullYear() + "-" + tambahNol(sekarang.getMonth() + 1) + "-" + tambahNol(sekarang.getDate());
    var jam = tambahNol(sekarang.getHours()) + ":" + tambahNol(sekarang.getMinutes());

    var transaksiBaru = {
        tanggal: tanggal,
        jam: jam,
        keterangan: keterangan,
        kategori: kategoriDipilih,
        jenis: "pengeluaran",
        nominal: nominal
    };

    var semua = ambilData(kunciUser("transaksi"));
    semua.push(transaksiBaru);
    localStorage.setItem(kunciUser("transaksi"), JSON.stringify(semua));

    alert("Transaksi berhasil disimpan!");

    form.reset();
    hapusPilihan();
    kategoriDipilih = "";
});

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
        window.location.href = "login.html";
    }
});