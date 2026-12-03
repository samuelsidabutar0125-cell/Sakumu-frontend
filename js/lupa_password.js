var formEmail = document.getElementById("formEmail");
var inputEmail = document.getElementById("email");
var pesan = document.getElementById("pesan");
var tombolKirim = document.getElementById("tombolKirim");

function tampilkanPesan(teks, jenis) {
    pesan.textContent = teks;
    pesan.className = "pesan " + jenis;
}

function ambilAkun() {
    var data = localStorage.getItem("daftarAkun");

    if (data == null) {
        return [];
    }
    return JSON.parse(data);
}

function cekEmail(email) {
    var posisiAt = email.indexOf("@");
    var posisiTitik = email.lastIndexOf(".");

    if (email.indexOf(" ") != -1) {
        return false;
    }
    if (posisiAt < 1) {
        return false;
    }
    if (posisiTitik < posisiAt + 2) {
        return false;
    }
    if (posisiTitik == email.length - 1) {
        return false;
    }
    return true;
}

function buatKode() {
    var kode = Math.floor(100000 + Math.random() * 900000);
    return String(kode);
}

inputEmail.addEventListener("input", function () {
    tampilkanPesan("", "");
});

formEmail.addEventListener("submit", function (event) {
    event.preventDefault();

    var email = inputEmail.value.trim().toLowerCase();

    if (email == "") {
        tampilkanPesan("Email harus diisi.", "galat");
        return;
    }

    if (cekEmail(email) == false) {
        tampilkanPesan("Format email tidak valid.", "galat");
        return;
    }

    var daftar = ambilAkun();
    var terdaftar = false;

    for (var i = 0; i < daftar.length; i++) {
        if (String(daftar[i].email).toLowerCase() == email) {
            terdaftar = true;
        }
    }

    if (terdaftar == false) {
        tampilkanPesan("Email belum terdaftar.", "galat");
        return;
    }

    sessionStorage.setItem("resetEmail", email);
    sessionStorage.setItem("resetKode", buatKode());
    sessionStorage.setItem("resetKadaluarsa", String(Date.now() + 3 * 60 * 1000));
    sessionStorage.removeItem("resetTerverifikasi");

    tombolKirim.disabled = true;
    tampilkanPesan("Kode verifikasi dikirim ke email anda.", "sukses");

    setTimeout(function () {
        window.location.href = "../html/verifikasi_kode.html";
    }, 800);
});
