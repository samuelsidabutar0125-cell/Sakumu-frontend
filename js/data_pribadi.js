var gambarAvatar = document.getElementById("gambarAvatar");
var tombolFoto = document.getElementById("tombolFoto");
var tombolUbahFoto = document.getElementById("tombolUbahFoto");
var tombolSimpan = document.getElementById("tombolSimpan");
var popup = document.getElementById("popup");
var daftarAvatar = document.querySelectorAll(".tombol-avatar");
var inputNama = document.getElementById("nama");
var inputEmail = document.getElementById("email");

var avatarTersimpan = "";
var avatarTerpilih = "";

function tampilkanAvatar(sumber) {
    if (sumber == "") {
        gambarAvatar.removeAttribute("src");
        gambarAvatar.classList.add("sembunyi");
    } else {
        gambarAvatar.src = sumber;
        gambarAvatar.classList.remove("sembunyi");
    }
}

function ambilData() {
    var nama = localStorage.getItem("namaUser");
    var email = localStorage.getItem("emailUser");
    var avatar = localStorage.getItem("avatarUser");

    if (nama == null || nama == "") {
        nama = "Nama User";
    }
    if (email == null || email == "") {
        email = "namauser@gmail.com";
    }
    if (avatar == null) {
        avatar = "";
    }

    inputNama.value = nama;
    inputEmail.value = email;
    avatarTersimpan = avatar;
    avatarTerpilih = avatar;
    tampilkanAvatar(avatar);
}

function tandaiAvatar(sumber) {
    for (var i = 0; i < daftarAvatar.length; i++) {
        if (sumber != "" && daftarAvatar[i].getAttribute("data-avatar") == sumber) {
            daftarAvatar[i].classList.add("dipilih");
        } else {
            daftarAvatar[i].classList.remove("dipilih");
        }
    }
}

function bukaPopup() {
    avatarTerpilih = avatarTersimpan;
    tampilkanAvatar(avatarTersimpan);
    tandaiAvatar(avatarTersimpan);
    popup.classList.add("tampil");
}

function tutupPopup() {
    popup.classList.remove("tampil");
}

function batalkanPerubahan() {
    avatarTerpilih = avatarTersimpan;
    tampilkanAvatar(avatarTersimpan);
    tutupPopup();
}

function simpanAvatar() {
    avatarTersimpan = avatarTerpilih;
    tampilkanAvatar(avatarTersimpan);

    if (avatarTersimpan == "") {
        localStorage.removeItem("avatarUser");
    } else {
        localStorage.setItem("avatarUser", avatarTersimpan);
    }

    // simpan juga ke daftar akun supaya tidak hilang saat ganti akun / login lagi
    var data = localStorage.getItem("daftarAkun");
    var emailAktif = localStorage.getItem("emailUser");

    if (data != null && emailAktif != null) {
        var daftar = JSON.parse(data);

        for (var i = 0; i < daftar.length; i++) {
            if (String(daftar[i].email).toLowerCase() == emailAktif.toLowerCase()) {
                daftar[i].avatar = avatarTersimpan;
            }
        }
        localStorage.setItem("daftarAkun", JSON.stringify(daftar));
    }
    tutupPopup();
}

function pasangAvatar(tombol) {
    tombol.addEventListener("click", function () {
        avatarTerpilih = tombol.getAttribute("data-avatar");
        tampilkanAvatar(avatarTerpilih);
        tandaiAvatar(avatarTerpilih);
    });
}

for (var i = 0; i < daftarAvatar.length; i++) {
    pasangAvatar(daftarAvatar[i]);
}

tombolFoto.addEventListener("click", bukaPopup);
tombolUbahFoto.addEventListener("click", bukaPopup);
tombolSimpan.addEventListener("click", simpanAvatar);

popup.addEventListener("click", function (event) {
    if (event.target == popup) {
        batalkanPerubahan();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key == "Escape" && popup.classList.contains("tampil")) {
        batalkanPerubahan();
    }
});

ambilData();