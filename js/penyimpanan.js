// kunci penyimpanan per akun, contoh: "transaksi:email@gmail.com"
function kunciUser(nama) {
    var email = localStorage.getItem("emailUser");

    if (email == null) {
        email = "";
    }
    return nama + ":" + email.toLowerCase();
}

// data versi lama (kunci tanpa email) dipindah ke akun pertama
function migrasiDataLama() {
    var data = localStorage.getItem("daftarAkun");

    if (data == null) {
        return;
    }

    var daftar = JSON.parse(data);

    if (daftar.length == 0) {
        return;
    }

    var pemilik = String(daftar[0].email).toLowerCase();
    var kunciLama = ["transaksi", "saldoAwal", "bulanDipilih", "notifikasi"];

    for (var i = 0; i < kunciLama.length; i++) {
        var nilai = localStorage.getItem(kunciLama[i]);

        if (nilai != null) {
            if (localStorage.getItem(kunciLama[i] + ":" + pemilik) == null) {
                localStorage.setItem(kunciLama[i] + ":" + pemilik, nilai);
            }
            localStorage.removeItem(kunciLama[i]);
        }
    }
}

// saldo disimpan per bulan, contoh: {"Desember 2026": 500000}
function ambilSaldoBulan() {
    var kunci = kunciUser("saldoBulan");
    var data = localStorage.getItem(kunci);

    if (data != null) {
        return JSON.parse(data);
    }

    var hasil = {};
    var saldoLama = localStorage.getItem(kunciUser("saldoAwal"));
    var bulanLama = localStorage.getItem(kunciUser("bulanDipilih"));

    if (saldoLama != null && bulanLama != null) {
        hasil[bulanLama] = Number(saldoLama);
        localStorage.setItem(kunci, JSON.stringify(hasil));
        localStorage.removeItem(kunciUser("saldoAwal"));
    }
    return hasil;
}

function totalSaldoBulan(bulan) {
    var semua = ambilSaldoBulan();

    if (semua[bulan]) {
        return Number(semua[bulan]);
    }
    return 0;
}

function tambahSaldoBulan(bulan, jumlah) {
    var semua = ambilSaldoBulan();

    semua[bulan] = totalSaldoBulan(bulan) + Number(jumlah);
    localStorage.setItem(kunciUser("saldoBulan"), JSON.stringify(semua));
}

function adaSaldo() {
    var semua = ambilSaldoBulan();

    for (var bulan in semua) {
        return true;
    }
    return false;
}

migrasiDataLama();
