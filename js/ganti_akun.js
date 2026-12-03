var daftarAkun = document.getElementById("daftarAkun");

function ambilAkun() {
    var data = localStorage.getItem("daftarAkun");

    if (data == null) {
        return [];
    }
    return JSON.parse(data);
}

// pindah ke login dulu, email terisi otomatis, sandi harus diisi
function masukDenganAkun(akun) {
    window.location.href = "../html/login.html?email=" + encodeURIComponent(akun.email);
}

function buatKartu(akun) {
    var tombol = document.createElement("button");
    tombol.type = "button";
    tombol.className = "akun";

    var gambar;

    if (akun.avatar) {
        gambar = document.createElement("img");
        gambar.src = akun.avatar;
        gambar.alt = "Foto " + akun.nama;
    } else {
        // belum punya foto, tampilkan lingkaran kosong
        gambar = document.createElement("div");
        gambar.className = "tanpa-foto";
    }

    var info = document.createElement("div");
    info.className = "info";

    var nama = document.createElement("span");
    nama.className = "nama";
    nama.textContent = akun.nama;

    var email = document.createElement("span");
    email.className = "email";
    email.textContent = akun.email;

    info.appendChild(nama);
    info.appendChild(email);
    tombol.appendChild(gambar);
    tombol.appendChild(info);

    tombol.addEventListener("click", function () {
        masukDenganAkun(akun);
    });

    return tombol;
}

function tampilkanAkun() {
    var semua = ambilAkun();

    daftarAkun.innerHTML = "";

    for (var i = 0; i < semua.length; i++) {
        if (semua[i] && semua[i].nama && semua[i].email) {
            daftarAkun.appendChild(buatKartu(semua[i]));
        }
    }
}

tampilkanAkun();
