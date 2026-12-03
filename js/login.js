var form = document.getElementById("formLogin");
var inputPassword = document.getElementById("password");
var iconMata = document.getElementById("iconMata");

iconMata.addEventListener("click", function () {
    if (inputPassword.type == "password") {
        inputPassword.type = "text";
        iconMata.src = "../assets/icon/buka_mata.png";
    } else {
        inputPassword.type = "password";
        iconMata.src = "../assets/icon/Mata.png";
    }
});

// kalau dari halaman ganti akun, email langsung terisi
var alamat = window.location.search;

if (alamat.indexOf("email=") != -1) {
    document.getElementById("email").value = decodeURIComponent(alamat.split("email=")[1]);
    inputPassword.focus();
}

function ambilAkun() {
    var data = localStorage.getItem("daftarAkun");

    if (data == null) {
        return [];
    }
    return JSON.parse(data);
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    var email = document.getElementById("email").value.trim().toLowerCase();
    var password = inputPassword.value;
    var daftar = ambilAkun();
    var akun = null;

    for (var i = 0; i < daftar.length; i++) {
        if (String(daftar[i].email).toLowerCase() == email) {
            akun = daftar[i];
        }
    }

    if (akun == null) {
        alert("Email belum terdaftar. Silakan daftar akun dulu.");
        return;
    }

    if (akun.sandi != password) {
        alert("Kata sandi salah.");
        return;
    }

    localStorage.setItem("namaUser", akun.nama);
    localStorage.setItem("emailUser", akun.email);
    if (akun.avatar) {
        localStorage.setItem("avatarUser", akun.avatar);
    } else {
        localStorage.removeItem("avatarUser");
    }

    alert("Login berhasil!");
    window.location.href = "../html/beranda.html";
});
