var form = document.getElementById("formSaldo");
var pilihBulan = document.getElementById("bulan");
var inputNominal = document.getElementById("nominal");

var namaBulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];

var hariIni = new Date();
var bulanSekarang = hariIni.getMonth();
var tahunSekarang = hariIni.getFullYear();

for (var i = 0; i < 12; i++) {
    var bulan = bulanSekarang + i;
    var tahun = tahunSekarang;

    if (bulan > 11) {
        bulan = bulan - 12;
        tahun = tahun + 1;
    }

    var pilihan = document.createElement("option");
    pilihan.value = namaBulan[bulan] + " " + tahun;
    pilihan.text = "Bulan: " + namaBulan[bulan] + " " + tahun;
    pilihBulan.appendChild(pilihan);
}

function ambilAngka(teks) {
    var hasil = "";

    for (var i = 0; i < teks.length; i++) {
        if ("0123456789".indexOf(teks[i]) != -1) {
            hasil = hasil + teks[i];
        }
    }
    return hasil;
}

var infoSaldo = document.getElementById("infoSaldo");
var tombolSubmit = document.getElementById("tombolSubmit");

function tampilInfoSaldo() {
    var total = totalSaldoBulan(pilihBulan.value);

    if (total > 0) {
        infoSaldo.textContent = "Uang saku tercatat bulan ini: Rp " + total.toLocaleString("id-ID") + ". Nominal baru akan ditambahkan.";
        tombolSubmit.value = "Tambah Uang Saku";
    } else {
        infoSaldo.textContent = "";
        tombolSubmit.value = "Mulai Catat Bulan Ini";
    }
}

pilihBulan.addEventListener("change", tampilInfoSaldo);

var bulanTersimpan = localStorage.getItem(kunciUser("bulanDipilih"));
for (var k = 0; k < pilihBulan.options.length; k++) {
    if (pilihBulan.options[k].value == bulanTersimpan) {
        pilihBulan.selectedIndex = k;
    }
}
tampilInfoSaldo();

inputNominal.addEventListener("input", function () {
    var angka = ambilAngka(inputNominal.value);

    if (angka == "") {
        inputNominal.value = "";
    } else {
        inputNominal.value = Number(angka).toLocaleString("id-ID");
    }
});

form.addEventListener("submit", function (event) {
    event.preventDefault();

    var angka = ambilAngka(inputNominal.value);

    if (angka == "" || Number(angka) <= 0) {
        alert("Nominal uang saku harus lebih dari 0");
        return;
    }

    tambahSaldoBulan(pilihBulan.value, Number(angka));
    localStorage.setItem(kunciUser("bulanDipilih"), pilihBulan.value);
    alert("Uang saku ditambahkan. Total bulan ini: Rp " + totalSaldoBulan(pilihBulan.value).toLocaleString("id-ID"));
    window.location.href = "../html/beranda.html";
});