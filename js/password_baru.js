var formPassword = document.getElementById("formPassword");
var passwordBaru = document.getElementById("passwordBaru");
var passwordKonfirmasi = document.getElementById("passwordKonfirmasi");
var pesan = document.getElementById("pesan");
var tombolSimpan = document.getElementById("tombolSimpan");
var tombolMata = document.querySelectorAll(".mata");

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

function cekSimbol(password) {
    var daftarSimbol = "!@#$%^&*()_+-=[]{};:,.<>/?";

    for (var i = 0; i < password.length; i++) {
        if (daftarSimbol.indexOf(password[i]) != -1) {
            return true;
        }
    }
    return false;
}

function bersihkanSesiReset() {
    sessionStorage.removeItem("resetEmail");
    sessionStorage.removeItem("resetKode");
    sessionStorage.removeItem("resetKadaluarsa");
    sessionStorage.removeItem("resetTerverifikasi");
}

function pasangMata(tombol) {
    tombol.addEventListener("click", function () {
        var input = document.getElementById(tombol.getAttribute("data-target"));
        var gambar = tombol.querySelector("img");

        if (input.type == "password") {
            input.type = "text";
            gambar.src = "../assets/icon/buka_mata.png";
            gambar.alt = "Sembunyikan sandi";
        } else {
            input.type = "password";
            gambar.src = "../assets/icon/Mata.png";
            gambar.alt = "Tampilkan sandi";
        }
    });
}

for (var i = 0; i < tombolMata.length; i++) {
    pasangMata(tombolMata[i]);
}

passwordBaru.addEventListener("input", function () {
    tampilkanPesan("", "");
});

passwordKonfirmasi.addEventListener("input", function () {
    tampilkanPesan("", "");
});

formPassword.addEventListener("submit", function (event) {
    event.preventDefault();

    var email = sessionStorage.getItem("resetTerverifikasi");
    var daftar = ambilAkun();
    var posisi = -1;

    for (var j = 0; j < daftar.length; j++) {
        if (String(daftar[j].email).toLowerCase() == email) {
            posisi = j;
        }
    }

    if (email == null || posisi == -1) {
        tampilkanPesan("Sesi tidak valid. Silakan ulangi dari awal.", "galat");
        return;
    }

    if (passwordBaru.value == "" || passwordKonfirmasi.value == "") {
        tampilkanPesan("Semua kolom harus diisi.", "galat");
        return;
    }

    if (passwordBaru.value.length < 8) {
        tampilkanPesan("Password minimal 8 karakter.", "galat");
        return;
    }

    if (cekSimbol(passwordBaru.value) == false) {
        tampilkanPesan("Password harus mengandung simbol.", "galat");
        return;
    }

    if (passwordBaru.value != passwordKonfirmasi.value) {
        tampilkanPesan("Konfirmasi password tidak cocok.", "galat");
        return;
    }

    daftar[posisi].sandi = passwordBaru.value;

    localStorage.setItem("daftarAkun", JSON.stringify(daftar));
    localStorage.setItem("namaUser", daftar[posisi].nama);
    localStorage.setItem("emailUser", daftar[posisi].email);
    if (daftar[posisi].avatar) {
        localStorage.setItem("avatarUser", daftar[posisi].avatar);
    } else {
        localStorage.removeItem("avatarUser");
    }

    bersihkanSesiReset();
    tombolSimpan.disabled = true;
    tampilkanPesan("Password berhasil diubah.", "sukses");

    setTimeout(function () {
        window.location.href = "../html/beranda.html";
    }, 1000);
});

if (sessionStorage.getItem("resetTerverifikasi") == null) {
    window.location.href = "../html/lupa_password.html";
}
