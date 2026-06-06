const inputNominal = document.getElementById("nominal");
const preview = document.getElementById("preview");

const pecahanInput = document.getElementById("pecahanInput");
const daftarPecahan = document.getElementById("daftarPecahan");

const hasilSection = document.getElementById("hasilSection");
const nominalAwal = document.getElementById("nominalAwal");
const totalPecahanText = document.getElementById("totalPecahan");
const sisaUangText = document.getElementById("sisaUang");
const tabelHasil = document.getElementById("tabelHasil");

const simulasiContainer = document.getElementById("simulasiContainer");
const statusSimulasi = document.getElementById("statusSimulasi");

let langkahGreedy = [];
let prosesSimulasi = null;

function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0
    }).format(angka);
}

function ambilPecahan() {
    let input = pecahanInput.value;

    let pecahan = input
        .split(",")
        .map(item => Number(item.trim()))
        .filter(item => item > 0);

    pecahan = [...new Set(pecahan)];

    pecahan.sort((a, b) => b - a);

    return pecahan;
}

function tampilkanPreviewPecahan() {
    let pecahan = ambilPecahan();

    daftarPecahan.innerHTML = "";

    if (pecahan.length === 0) {
        daftarPecahan.innerHTML = "<span>Belum ada pecahan</span>";
        return;
    }

    pecahan.forEach(function (uang) {
        let span = document.createElement("span");
        span.innerText = uang.toLocaleString("id-ID");
        daftarPecahan.appendChild(span);
    });
}

inputNominal.addEventListener("input", function () {
    let nilai = Number(inputNominal.value);

    if (!nilai || nilai < 0) {
        preview.innerText = "Rp 0";
    } else {
        preview.innerText = formatRupiah(nilai);
    }
});

pecahanInput.addEventListener("input", function () {
    tampilkanPreviewPecahan();
});

function hitungGreedy() {
    let nominal = Number(inputNominal.value);
    let pecahan = ambilPecahan();

    if (!nominal || nominal <= 0) {
        alert("Masukkan nominal uang terlebih dahulu!");
        return;
    }

    if (pecahan.length === 0) {
        alert("Masukkan pecahan uang terlebih dahulu!");
        return;
    }

    let sisa = nominal;
    let totalPecahan = 0;
    let hasil = [];
    langkahGreedy = [];

    for (let i = 0; i < pecahan.length; i++) {
        let uang = pecahan[i];

        if (sisa >= uang) {
            let jumlah = Math.floor(sisa / uang);
            sisa = sisa % uang;

            hasil.push({
                pecahan: uang,
                jumlah: jumlah,
                total: uang * jumlah
            });

            totalPecahan += jumlah;

            langkahGreedy.push(
                "Ambil " + formatRupiah(uang) +
                " sebanyak " + jumlah +
                " kali, sisa uang " + formatRupiah(sisa)
            );
        }
    }

    tampilkanHasil(nominal, hasil, totalPecahan, sisa);
}

function tampilkanHasil(nominal, hasil, totalPecahan, sisa) {
    hasilSection.style.display = "block";

    nominalAwal.innerText = formatRupiah(nominal);
    totalPecahanText.innerText = totalPecahan + " lembar/koin";
    sisaUangText.innerText = formatRupiah(sisa);

    tabelHasil.innerHTML = "";

    if (hasil.length === 0) {
        tabelHasil.innerHTML = `
            <tr>
                <td colspan="4">Nominal tidak bisa ditukar dengan pecahan yang dimasukkan.</td>
            </tr>
        `;
    } else {
        for (let i = 0; i < hasil.length; i++) {
            let row = `
                <tr>
                    <td>${i + 1}</td>
                    <td>${formatRupiah(hasil[i].pecahan)}</td>
                    <td>${hasil[i].jumlah}</td>
                    <td>${formatRupiah(hasil[i].total)}</td>
                </tr>
            `;

            tabelHasil.innerHTML += row;
        }
    }

    resetSimulasi();

    hasilSection.scrollIntoView({
        behavior: "smooth"
    });
}

function mulaiSimulasi() {
    resetSimulasi();

    if (langkahGreedy.length === 0) {
        alert("Hitung penukaran terlebih dahulu!");
        return;
    }

    let index = 0;
    statusSimulasi.innerText = "Simulasi sedang berjalan...";

    prosesSimulasi = setInterval(function () {
        if (index < langkahGreedy.length) {
            let div = document.createElement("div");

            div.className = "step-box animasi-step";
            div.innerHTML = "<strong>Langkah " + (index + 1) + ":</strong> " + langkahGreedy[index];

            simulasiContainer.appendChild(div);

            setTimeout(function () {
                div.classList.add("show");
            }, 100);

            index++;
        } else {
            clearInterval(prosesSimulasi);
            statusSimulasi.innerText = "Simulasi selesai. Semua pecahan sudah diproses menggunakan algoritma greedy.";
        }
    }, 900);
}

function resetSimulasi() {
    clearInterval(prosesSimulasi);
    simulasiContainer.innerHTML = "";
    statusSimulasi.innerText = "";
}

function resetSemua() {
    inputNominal.value = "";
    preview.innerText = "Rp 0";

    hasilSection.style.display = "none";
    tabelHasil.innerHTML = "";

    langkahGreedy = [];
    resetSimulasi();

    pecahanInput.value = "100000,50000,20000,10000,5000,2000,1000,500,200,100";
    tampilkanPreviewPecahan();
}

tampilkanPreviewPecahan();