var sidebar = document.getElementById("sidebar");
var overlay = document.getElementById("overlay");
var tombolMenu = document.getElementById("tombolMenu");
var tombolKeluar = document.getElementById("tombolKeluar");
var tombolGantiAkun = document.getElementById("tombolGantiAkun");
var avatarProfil = document.getElementById("avatarProfil");

function tampilAvatar() {
    var avatar = localStorage.getItem("avatarUser");

    if (avatar != null && avatar != "") {
        avatarProfil.src = avatar;
        avatarProfil.classList.remove("sembunyi");
    } else {
        avatarProfil.removeAttribute("src");
        avatarProfil.classList.add("sembunyi");
    }
}

function tampilNama() {
    var nama = localStorage.getItem("namaUser");

    if (nama == null || nama == "") {
        var email = localStorage.getItem("emailUser");

        if (email != null && email != "") {
            nama = email.split("@")[0];
        } else {
            nama = "Nama_User";
        }
    }
    document.getElementById("nama_lengkap").textContent = nama;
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
        window.location.href = "../html/login.html";
    }
});

tombolGantiAkun.addEventListener("click", function (event) {
    event.preventDefault();

    window.location.href = "../html/ganti_akun.html";
});

tampilNama();
tampilAvatar();

// kalau kembali lewat tombol back, halaman bisa dari cache, jadi diperbarui lagi
window.addEventListener("pageshow", function () {
    tampilNama();
    tampilAvatar();
});