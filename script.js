
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Membuka dan menutup menu navigasi
menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const menuTerbuka = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", menuTerbuka);
    menuToggle.textContent = menuTerbuka ? "✕" : "☰";
});

// Menutup menu setelah tautan diklik
const semuaLink = navLinks.querySelectorAll("a");

semuaLink.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

// Tahun otomatis pada footer
document.getElementById("year").textContent =
    new Date().getFullYear();


const daftarMateri = {
    1: [
        {
            judul: "Tentang HMSI",
            narasumber: "Nabil Nur Fauzan & Syukri Ma'am, S.Kom.",
            isi: `
                <h3>Mengenal HMSI</h3>
                <p>
                    HMSI atau Himpunan Mahasiswa Sistem Informasi
                    dibentuk pada 23 Juli 2016.
                </p>
                <p>
                    HMSI menjadi sarana komunikatif, akomodatif,
                    dan penyambungan akademik dan non-akademik.
                    Selain itu, HMSI juga menyalurkan informasi
                    tentang lomba-lomba.
                </p>
                <div class="visi-box">
                    <h3>Visi dan Misi</h3>
                    <p>
                        Mewujudkan mahasiswa Sistem Informasi MIPA
                        yang inovatif dan adaptif.
                    </p>
                </div>
            `
        },
        {
            judul: "Sistem Informasi",
            narasumber: "Devi Gusmita, S.Kom., M.Kom.",
            isi: `
                <h3>Mengenal Sistem Informasi</h3>
                <p>
                    Sistem Informasi merupakan hubungan antara
                    Teknologi, Manajemen, dan Bisnis.
                </p>
                <div class="visi-box">
                    <h3>Etika dalam Berkomunikasi</h3>
                    <p>
                        Dalam lingkungan perkuliahan, penting
                        untuk memperhatikan etika dalam
                        berkomunikasi, seperti:
                    </p>
                    <ul>
                        <li>
                            Memperhatikan sopan santun dalam
                            menyampaikan suatu gagasan.
                        </li>
                        <li>
                            Berkomunikasi hanya pada saat
                            jam kerja.
                        </li>
                    </ul>
                </div>
            `
        }
    ],

    2: [
        {
            judul: "Public Speaking",
            narasumber: "Irwansyah",
            isi: `
                <h3>Mengenal Public Speaking</h3>
                <p>
                    Public speaking adalah suatu teknik untuk
                    memengaruhi pendengar di depan khalayak ramai
                    atau di depan umum.
                </p>
                <h3>Hal yang Perlu Diperhatikan</h3>
                <ul>
                    <li>
                        <b>Penampilan:</b> Menjaga penampilan
                        agar tetap rapi.
                    </li>
                    <li>
                        <b>Tata bahasa:</b> Menggunakan tata
                        bahasa yang terstruktur.
                    </li>
                    <li>
                        <b>Kontak mata:</b> Menjaga kontak mata
                        dengan pendengar.
                    </li>
                    <li>
                        <b>Gesture:</b> Menggunakan gerakan
                        tubuh yang tepat saat berbicara.
                    </li>
                </ul>
                <p>
                    Hal-hal tersebut sangat penting agar
                    pendengar merasa nyaman, menerima, dan
                    percaya terhadap apa yang disampaikan
                    oleh pembicara.
                </p>
            `
        },
        {
            judul: "Psikologi",
            narasumber: "Fitri",
            isi: `
                <h3>Pentingnya Kesehatan Psikologi</h3>
                <p>
                    Penting untuk menjaga kesehatan psikologi,
                    terutama bagi mahasiswa yang sedang
                    mengalami masa transisi dari bangku
                    pendidikan tingkat SMA ke perkuliahan.
                    Hal ini karena budaya pembelajaran di
                    perkuliahan sangat berbeda dengan masa SMA.
                </p>
                <p>
                    Seorang mahasiswa sangat mungkin mengalami
                    stres karena tekanan besar yang didapatkan
                    selama menjalani perkuliahan.
                </p>
                <div class="visi-box">
                    <h3>Mengenal Diri melalui Kompas Jiwa</h3>
                    <p>
                        Mengenal diri lebih dalam dapat dilakukan
                        dengan cara menulis hal-hal yang dialami
                        melalui Kompas Jiwa, yang terdiri dari
                        lima poin:
                    </p>
                    <ul>
                        <li>Titik Balik</li>
                        <li>Modal Awal</li>
                        <li>Celah Pertumbuhan</li>
                        <li>Potensi Diri</li>
                        <li>Arah Hidup</li>
                    </ul>
                </div>
            `
        }
    ]
};

const partisiList = document.getElementById("partisi-list");
const materiList = document.getElementById("materi-list");
const materiDetail = document.getElementById("materi-detail");

function tampilkanPartisi() {
    partisiList.style.display = "grid";
    materiList.innerHTML = "";
    materiDetail.innerHTML = "";

    partisiList.innerHTML = `
        <div class="partisi-card" onclick="tampilkanMateri(1)">
            <div class="partisi-number">01</div>
            <h3>Partisi 1</h3>
            <p>Tentang HMSI dan Sistem Informasi</p>
            <span class="partisi-button">Lihat Materi →</span>
        </div>

        <div class="partisi-card" onclick="tampilkanMateri(2)">
            <div class="partisi-number">02</div>
            <h3>Partisi 2</h3>
            <p>Public Speaking dan Psikologi</p>
            <span class="partisi-button">Lihat Materi →</span>
        </div>
    `;
}

function tampilkanMateri(nomor) {
    partisiList.style.display = "none";
    materiDetail.innerHTML = "";

    let isi = `
        <button class="kembali-button" onclick="tampilkanPartisi()">
            ← Kembali ke Partisi
        </button>

        <h2 class="materi-heading">Materi Partisi ${nomor}</h2>

        <div class="materi-grid">
    `;

    daftarMateri[nomor].forEach((materi, index) => {
        isi += `
            <div class="materi-card"
                 onclick="bukaMateri(${nomor}, ${index})">

                <div class="materi-icon">📚</div>
                <h3>Materi ${index + 1}</h3>
                <p>${materi.judul}</p>
                <span class="partisi-button">Baca Materi →</span>
            </div>
        `;
    });

    isi += `</div>`;
    materiList.innerHTML = isi;
}

function bukaMateri(nomor, index) {
    const materi = daftarMateri[nomor][index];

    materiList.innerHTML = "";

    materiDetail.innerHTML = `
        <button class="kembali-button"
                onclick="tampilkanMateri(${nomor})">
            ← Kembali ke Materi
        </button>

        <article class="materi-article">
            <span class="partisi-label">
                PARTISI ${nomor} · MATERI ${index + 1}
            </span>

            <h2>${materi.judul}</h2>

            <p class="narasumber">
                Narasumber: ${materi.narasumber}
            </p>

            <hr>

            ${materi.isi}
        </article>
    `;

    materiDetail.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

tampilkanPartisi();



function toggleGallery(galleryId) {
    const gallery = document.getElementById(galleryId);

    gallery.classList.toggle("show");
}

function openTravelPhoto(photo) {
    const lightbox = document.getElementById("travelLightbox");
    const image = document.getElementById("travelLightboxImage");

    image.src = photo.src;
    lightbox.classList.add("show");
}

function closeTravelPhoto() {
    document.getElementById("travelLightbox").classList.remove("show");
}

// FAVORITE QUOTE
const quotes = [
    '"Every little step is part of a beautiful journey."',
    '"Believe in yourself and enjoy the process."',
    '"Small progress is still progress."',
    '"Keep learning, keep growing, and keep shining."',
    '"Create memories, collect moments, and enjoy life."'
];

let currentQuote = 0;

function changeQuote() {
    currentQuote++;

    if (currentQuote >= quotes.length) {
        currentQuote = 0;
    }

    document.getElementById("quoteText").textContent =
        quotes[currentQuote];
}

