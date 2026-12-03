var formSandi = document.getElementById("formSandi");
var sandiLama = document.getElementById("sandiLama");
var sandiBaru = document.getElementById("sandiBaru");
var sandiKonfirmasi = document.getElementById("sandiKonfirmasi");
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

sandiLama.addEventListener("input", function () {
    tampilkanPesan("", "");
});

sandiBaru.addEventListener("input", function () {
    tampilkanPesan("", "");
});

sandiKonfirmasi.addEventListener("input", function () {
    tampilkanPesan("", "");
});

formSandi.addEventListener("submit", function (event) {
    event.preventDefault();

    var daftar = ambilAkun();
    var emailAktif = localStorage.getItem("emailUser");
    var posisi = -1;

    for (var j = 0; j < daftar.length; j++) {
        if (daftar[j].email == emailAktif) {
            posisi = j;
        }
    }

    if (posisi == -1) {
        tampilkanPesan("Akun tidak ditemukan. Silakan masuk kembali.", "galat");
        return;
    }

    if (sandiLama.value == "" || sandiBaru.value == "" || sandiKonfirmasi.value == "") {
        tampilkanPesan("Semua kolom harus diisi.", "galat");
        return;
    }

    if (daftar[posisi].sandi != sandiLama.value) {
        tampilkanPesan("Kata sandi saat ini salah.", "galat");
        return;
    }

    if (sandiBaru.value.length < 3) {
        tampilkanPesan("Kata sandi baru minimal 3 karakter.", "galat");
        return;
    }

    if (sandiBaru.value == sandiLama.value) {
        tampilkanPesan("Kata sandi baru harus berbeda dari yang lama.", "galat");
        return;
    }

    if (sandiBaru.value != sandiKonfirmasi.value) {
        tampilkanPesan("Konfirmasi sandi tidak cocok.", "galat");
        return;
    }

    daftar[posisi].sandi = sandiBaru.value;
    localStorage.setItem("daftarAkun", JSON.stringify(daftar));

    tombolSimpan.disabled = true;
    tampilkanPesan("Kata sandi berhasil diubah.", "sukses");

    setTimeout(function () {
        window.location.href = "../html/profil.html";
    }, 1200);
});
