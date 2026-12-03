var form = document.getElementById("formDaftar");
var inputPassword = document.getElementById("password");
var iconMata = document.getElementById("iconMata");

function cekSimbol(password) {
    var daftarSimbol = "!@#$%^&*()_+-=[]{};:,.<>/?";

    for (var i = 0; i < password.length; i++) {
        if (daftarSimbol.indexOf(password[i]) != -1) {
            return true;
        }
    }
    return false;
}

iconMata.addEventListener("click", function () {
    if (inputPassword.type == "password") {
        inputPassword.type = "text";
        iconMata.src = "../assets/icon/buka_mata.png";
    } else {
        inputPassword.type = "password";
        iconMata.src = "../assets/icon/Mata.png";
    }
});

function ambilAkun() {
    var data = localStorage.getItem("daftarAkun");

    if (data == null) {
        return [];
    }
    return JSON.parse(data);
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    var nama = document.getElementById("nama").value.trim();
    var email = document.getElementById("email").value.trim().toLowerCase();
    var password = inputPassword.value;

    if (cekSimbol(password) == false) {
        alert("Kata sandi harus memakai simbol, contoh: @ # !");
        return;
    }

    var daftar = ambilAkun();

    for (var i = 0; i < daftar.length; i++) {
        if (String(daftar[i].email).toLowerCase() == email) {
            alert("Email sudah terdaftar, silakan login.");
            return;
        }
    }

    // akun baru belum punya foto, harus pilih avatar dulu di Data Pribadi
    var avatarAwal = "";

    daftar.push({ nama: nama, email: email, sandi: password, avatar: avatarAwal });
    localStorage.setItem("daftarAkun", JSON.stringify(daftar));

    localStorage.setItem("namaUser", nama);
    localStorage.setItem("emailUser", email);
    localStorage.removeItem("avatarUser");

    alert("Pendaftaran berhasil!");
    window.location.href = "../html/masukan_saldo.html";
});
