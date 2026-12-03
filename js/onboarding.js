var slides = document.querySelector(".Slides");
var titik = document.querySelectorAll(".titik");
var slider = document.querySelector(".Slider");

var jumlah = titik.length;
var nomor = 0;

var sedangGeser = false;
var awalX = 0;
var selisihX = 0;

function pindahSlide(urutan) {
    if (urutan < 0) {
        urutan = 0;
    }
    if (urutan > jumlah - 1) {
        urutan = jumlah - 1;
    }

    nomor = urutan;
    slides.style.transform = "translateX(-" + (nomor * 100) + "%)";

    for (var i = 0; i < titik.length; i++) {
        if (i == nomor) {
            titik[i].classList.add("active");
        } else {
            titik[i].classList.remove("active");
        }
    }
}

function mulaiGeser(event) {
    sedangGeser = true;
    awalX = event.clientX;
    selisihX = 0;
    slides.classList.add("menggeser");
    slider.classList.add("menggeser");
}

function sedangMenggeser(event) {
    if (sedangGeser == false) {
        return;
    }

    selisihX = event.clientX - awalX;

    var lebar = slider.offsetWidth;
    var posisi = -(nomor * lebar) + selisihX;
    slides.style.transform = "translateX(" + posisi + "px)";
}

function selesaiGeser() {
    if (sedangGeser == false) {
        return;
    }

    sedangGeser = false;
    slides.classList.remove("menggeser");
    slider.classList.remove("menggeser");

    var batas = slider.offsetWidth * 0.2;

    if (selisihX < -batas) {
        pindahSlide(nomor + 1);
    } else if (selisihX > batas) {
        pindahSlide(nomor - 1);
    } else {
        pindahSlide(nomor);
    }
}

slider.addEventListener("pointerdown", mulaiGeser);
slider.addEventListener("pointermove", sedangMenggeser);
slider.addEventListener("pointerup", selesaiGeser);
slider.addEventListener("pointercancel", selesaiGeser);
slider.addEventListener("pointerleave", selesaiGeser);

pindahSlide(0);
