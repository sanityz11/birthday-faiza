/* =========================================
   PIN LOCK
========================================= */

const correctPin = "110223";

let enteredPin = "";


/* =========================================
   ELEMENT
========================================= */

const dots = document.querySelectorAll(".dot");

const error = document.getElementById("error");

const birthday = document.getElementById("birthday");

const bgMusic = document.getElementById("bgMusic");

bgMusic.volume = 0.5;

const flash = document.getElementById("flash");


/* =========================================
   TEKAN ANGKA
========================================= */

function press(number) {

    // Maksimal 6 angka
    if (enteredPin.length >= 6) {
        return;
    }

    enteredPin += number;

    updateDots();

    // Hilangkan pesan error
    error.style.opacity = "0";


    // Kalau sudah 6 angka,
    // langsung cek PIN
    if (enteredPin.length === 6) {

        setTimeout(() => {

            checkPin();

        }, 350);

    }
}


/* =========================================
   UPDATE TITIK PIN
========================================= */

function updateDots() {

    dots.forEach((dot, index) => {

        if (index < enteredPin.length) {

            dot.classList.add("active");

        } else {

            dot.classList.remove("active");

        }

    });

}


/* =========================================
   HAPUS PIN
========================================= */

function deletePin() {

    if (enteredPin.length > 0) {

        enteredPin =
            enteredPin.slice(0, -1);

    }

    updateDots();

}


/* =========================================
   CEK PIN
========================================= */

function checkPin() {

    if (enteredPin === correctPin) {
        //mulai flash
        flash.classList.add("active")

        // Saat layar putih, tampilkan birthday 
        setTimeout(() => {
            birthday.classList.add("show");
        }, 600);

        // setelah flash selesai, baru muali lagu
        setTimeout(() => {
            bgMusic.play().catch(error => {
                console.log("lagu tidak bisa diputar");
            });
        }, 1800);

        // Mulai flower rain
        setTimeout(() => {
            setInterval(
                createFlower,
                500
            );
        }, 1800);



    } else {

        // Tampilkan error
        error.style.opacity = "1";


        // Ambil card PIN
        const card =
            document.querySelector(
                ".lock-card"
            );


        // Animasi shake
        card.animate(

            [

                {
                    transform:
                        "translate(-50%, -50%) rotate(4deg) translateX(0)"
                },

                {
                    transform:
                        "translate(-50%, -50%) rotate(4deg) translateX(-8px)"
                },

                {
                    transform:
                        "translate(-50%, -50%) rotate(4deg) translateX(8px)"
                },

                {
                    transform:
                        "translate(-50%, -50%) rotate(4deg) translateX(-6px)"
                },

                {
                    transform:
                        "translate(-50%, -50%) rotate(4deg) translateX(0)"
                }

            ],

            {
                duration: 350
            }

        );


        // Kosongkan PIN
        enteredPin = "";

        updateDots();

    }

}


/* =========================================
   FLOWER RAIN - PIN LOCK
========================================= */

function createPinFlower() {

    const container =
        document.querySelector(
            ".pin-flower-rain"
        );


    const flower =
        document.createElement(
            "div"
        );


    flower.classList.add(
        "pin-rain-flower"
    );


    // Bunga yang digunakan
    // Pilih bunga secara random
    const flowers = ["🌸", "🌻", "🌺"];

    flower.textContent =
        flowers[
        Math.floor(
            Math.random() * flowers.length
        )
        ];


    // Posisi random
    flower.style.left =
        Math.random() * 100 + "%";


    // Ukuran random
    flower.style.fontSize =
        (10 + Math.random() * 15) + "px";


    // Kecepatan random
    flower.style.animationDuration =
        (5 + Math.random() * 5) + "s";


    container.appendChild(
        flower
    );


    // Hapus setelah selesai
    setTimeout(() => {

        flower.remove();

    }, 10000);

}


/* =========================================
   MULAI FLOWER RAIN PIN LOCK
========================================= */

setInterval(
    createPinFlower,
    500
);


/* =========================================
   FLOWER RAIN - BIRTHDAY
========================================= */

function createFlower() {

    const container =
        document.querySelector(
            ".flower-rain"
        );


    const flower =
        document.createElement(
            "div"
        );


    flower.classList.add(
        "rain-flower"
    );


    // Pakai bunga 🌸
    const flowers = [
        "🌸",
        "🌺"

    ];


    // pilih bunga secara random
    flower.textContent =
        flowers[
        math.floor(
            Math.random() * flowers.length
        )
        ];

    // Posisi random
    flower.style.left =
        Math.random() * 100 + "%";


    // Ukuran random
    flower.style.fontSize =
        (12 + Math.random() * 14) + "px";


    // Kecepatan random
    flower.style.animationDuration =
        (4 + Math.random() * 4) + "s";


    // Transparansi random
    flower.style.opacity =
        0.5 +
        Math.random() * 0.5;


    flowerRain.appendChild(
        flower
    );


    // Hapus setelah selesai
    setTimeout(() => {

        flower.remove();

    }, 8500);

}


/* =========================================
   KEYBOARD PC
========================================= */

document.addEventListener(
    "keydown",
    function (event) {


        // Kalau tekan angka
        if (
            event.key >= "0" &&
            event.key <= "9"
        ) {

            press(event.key);

        }


        // Kalau tekan Backspace
        if (
            event.key === "Backspace"
        ) {

            deletePin();

        }

    }
);

/* =========================================
   FLOWER RAIN PAGE 2
========================================= */
function createFlower2() {

    const container =
        document.querySelector(
            ".flower-rain"
        );

    const flower =
        document.createElement(
            "div"
        );

    flower.classList.add(
        "rain-flower"
    );
    //pilihan bunga 
    const flowers = [
        "🌸",
        "🌺",
        "🌷",
        "🌻",
        "🌼"

    ];
    // pilih bunga secara random
    flower.textContent =
        flowers[
        Math.floor(
            Math.random() * flowers.length
        )
        ];
    // Posisi random
    flower.style.left =
        Math.random() * 100 + "%";

    // Ukuran random
    flower.style.fontSize =
        (12 + Math.random() * 14) + "px";

    // Kecepatan random
    flower.style.animationDuration =
        (4 + Math.random() * 4) + "s";

    //masukan bunga
    container.appendChild(
        flower
    );

    // Hapus setelah selesai
    setTimeout(() => {
        flower.remove();
    }, 8000);

}

// rain flower page 2
setInterval(
    createFlower2,
    500
);

/* =========================================
    slide 3
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const nextSlideBtn = document.getElementById("nextSlideBtn");
    const birthday = document.getElementById("birthday");
    const slide3 = document.getElementById("slide3");
    const backToBirthdayBtn = document.getElementById("backToBirthdayBtn");

    // Tombol menuju Slide 3
    nextSlideBtn.addEventListener("click", function () {

        // Sembunyikan halaman birthday
        birthday.style.display = "none";

        // Tampilkan halaman memories
        slide3.style.display = "block";

        // Sembunyikan gambar/halaman PIN
        document.body.classList.add("memories-open");

        // Mulai animasi
        slide3.classList.add("show");

        // Kembali ke bagian paling atas
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // Tombol kembali ke halaman birthday (Slide 2)
    backToBirthdayBtn.addEventListener("click", function () {

        // Sembunyikan halaman memories
        slide3.style.display = "none";

        // Tampilkan halaman birthday
        birthday.style.display = "block";

        // Kembali ke bagian paling atas
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});