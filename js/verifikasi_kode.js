var formKode = document.getElementById("formKode");
var kolom = document.querySelectorAll("#kolomKode input");
var pesan = document.getElementById("pesan");
var tombolVerifikasi = document.getElementById("tombolVerifikasi");
var teksHitung = document.getElementById("teksHitung");
var tombolKirimUlang = document.getElementById("tombolKirimUlang");
var demo = document.getElementById("demo");

var penghitung = null;

function tampilkanPesan(teks, jenis) {
    pesan.textContent = teks;
    pesan.className = "pesan " + jenis;
}

function tambahNol(angka) {
    if (angka < 10) {
        return "0" + angka;
    }
    return angka;
}

// ambil angka saja dari teks
function ambilAngka(teks) {
    var hasil = "";

    for (var i = 0; i < teks.length; i++) {
        if ("0123456789".indexOf(teks[i]) != -1) {
            hasil = hasil + teks[i];
        }
    }
    return hasil;
}

function sisaWaktu() {
    var batas = Number(sessionStorage.getItem("resetKadaluarsa"));
    var sisa = batas - Date.now();

    if (sisa < 0) {
        return 0;
    }
    return sisa;
}

function formatWaktu(milidetik) {
    var total = Math.ceil(milidetik / 1000);
    var menit = Math.floor(total / 60);
    var detik = total % 60;

    return tambahNol(menit) + "." + tambahNol(detik);
}

// mode demo: kode ditampilkan di layar karena belum ada server email
function tampilkanKodeDemo() {
    demo.textContent = "Mode demo, kode anda: " + sessionStorage.getItem("resetKode");
}

function perbaruiHitungan() {
    var sisa = sisaWaktu();

    if (sisa > 0) {
        teksHitung.textContent = "Belum menerima kode? Kirim ulang dalam " + formatWaktu(sisa);
        tombolKirimUlang.classList.remove("tampil");
        tombolVerifikasi.disabled = false;
    } else {
        clearInterval(penghitung);
        teksHitung.textContent = "Kode kedaluwarsa.";
        tombolKirimUlang.classList.add("tampil");
        tombolVerifikasi.disabled = true;
    }
}

function mulaiHitungan() {
    clearInterval(penghitung);
    perbaruiHitungan();
    penghitung = setInterval(perbaruiHitungan, 1000);
}

function kosongkanKolom() {
    for (var i = 0; i < kolom.length; i++) {
        kolom[i].value = "";
    }
    kolom[0].focus();
}

function ambilKode() {
    var kode = "";

    for (var i = 0; i < kolom.length; i++) {
        kode = kode + kolom[i].value;
    }
    return kode;
}

function pasangEvent(nomor) {
    var kotak = kolom[nomor];

    kotak.addEventListener("input", function () {
        kotak.value = ambilAngka(kotak.value).slice(0, 1);
        tampilkanPesan("", "");

        if (kotak.value != "" && nomor < kolom.length - 1) {
            kolom[nomor + 1].focus();
        }
    });

    kotak.addEventListener("keydown", function (event) {
        if (event.key == "Backspace" && kotak.value == "" && nomor > 0) {
            kolom[nomor - 1].focus();
            kolom[nomor - 1].value = "";
        }
    });

    kotak.addEventListener("paste", function (event) {
        event.preventDefault();

        var teks = ambilAngka(event.clipboardData.getData("text"));

        for (var j = 0; j < teks.length && j < kolom.length; j++) {
            kolom[j].value = teks[j];
        }

        if (teks.length >= kolom.length) {
            kolom[kolom.length - 1].focus();
        } else {
            kolom[teks.length].focus();
        }
    });

    kotak.addEventListener("focus", function () {
        kotak.select();
    });
}

for (var i = 0; i < kolom.length; i++) {
    pasangEvent(i);
}

tombolKirimUlang.addEventListener("click", function () {
    var kodeBaru = Math.floor(100000 + Math.random() * 900000);

    sessionStorage.setItem("resetKode", String(kodeBaru));
    sessionStorage.setItem("resetKadaluarsa", String(Date.now() + 3 * 60 * 1000));
    kosongkanKolom();
    tampilkanKodeDemo();
    tampilkanPesan("Kode baru sudah dikirim ke email anda.", "sukses");
    mulaiHitungan();
});

formKode.addEventListener("submit", function (event) {
    event.preventDefault();

    var kode = ambilKode();

    if (kode.length < kolom.length) {
        tampilkanPesan("Masukkan 6 digit kode.", "galat");
        return;
    }

    if (sisaWaktu() <= 0) {
        tampilkanPesan("Kode sudah kedaluwarsa. Silakan kirim ulang.", "galat");
        return;
    }

    if (kode != sessionStorage.getItem("resetKode")) {
        tampilkanPesan("Kode salah. Coba lagi.", "galat");
        return;
    }

    sessionStorage.setItem("resetTerverifikasi", sessionStorage.getItem("resetEmail"));
    tombolVerifikasi.disabled = true;
    tampilkanPesan("Verifikasi berhasil.", "sukses");

    setTimeout(function () {
        window.location.href = "../html/password_baru.html";
    }, 700);
});

if (sessionStorage.getItem("resetEmail") == null || sessionStorage.getItem("resetKode") == null) {
    window.location.href = "../html/lupa_password.html";
} else {
    tampilkanKodeDemo();
    mulaiHitungan();
    kolom[0].focus();
}
