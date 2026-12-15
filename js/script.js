// ===== 1. Menu hamburger (semua halaman) =====
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

if (hamburger && menu) {
    hamburger.addEventListener("click", function () {
        menu.classList.toggle("tampil");
    });
}

// ===== 2. Fungsi format Rupiah =====
function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

// ===== 3. Hitung total + ongkir otomatis & validasi (halaman pesan.html) =====
const form = document.getElementById("formPesan");

if (form) {
    const produk = document.getElementById("produk");
    const jumlah = document.getElementById("jumlah");
    const subtotalEl = document.getElementById("subtotal");
    const ongkirEl = document.getElementById("ongkir");
    const totalEl = document.getElementById("total");

    function hitungTotal() {
        const harga = parseInt(produk.value, 10);
        const qty = parseInt(jumlah.value, 10) || 0;
        const subtotal = harga * qty;
        // Latihan 4.2: ongkir Rp10.000 jika subtotal di bawah Rp500.000 (gratis ongkir >= Rp500.000)
        const ongkir = subtotal > 0 && subtotal < 500000 ? 10000 : 0;
        const hasil = subtotal + ongkir;

        subtotalEl.textContent = formatRupiah(subtotal);
        ongkirEl.textContent = ongkir === 0 ? "Rp0 (Gratis)" : formatRupiah(ongkir);
        totalEl.textContent = formatRupiah(hasil);

        return { subtotal: subtotal, ongkir: ongkir, total: hasil };
    }

    produk.addEventListener("change", hitungTotal);
    jumlah.addEventListener("input", hitungTotal);
    form.addEventListener("reset", function () {
        setTimeout(function () {
            hitungTotal();
            document.getElementById("pesanError").textContent = "";
            document.getElementById("ringkasan").style.display = "none";
        }, 0);
    });

    // Jalankan sekali saat halaman dimuat agar rincian awal sesuai
    hitungTotal();

    // ===== 4. Validasi & ringkasan pesanan =====
    form.addEventListener("submit", function (event) {
        event.preventDefault(); // cegah halaman reload

        const nama = document.getElementById("nama").value.trim();
        const wa = document.getElementById("wa").value.trim();
        const tanggalStr = document.getElementById("tanggal").value;
        const error = document.getElementById("pesanError");
        const ringkasan = document.getElementById("ringkasan");

        if (nama.length < 3) {
            error.textContent = "Nama minimal 3 huruf.";
            ringkasan.style.display = "none";
            return;
        }

        if (!/^08[0-9]{8,11}$/.test(wa)) {
            error.textContent = "Nomor WhatsApp harus diawali 08 dan berisi 10-13 angka.";
            ringkasan.style.display = "none";
            return;
        }

        // Latihan 4.3: tanggal antar minimal besok
        if (!tanggalStr) {
            error.textContent = "Tanggal antar wajib diisi.";
            ringkasan.style.display = "none";
            return;
        }

        const besok = new Date();
        besok.setHours(0, 0, 0, 0);
        besok.setDate(besok.getDate() + 1);
        const tanggalAntar = new Date(tanggalStr + "T00:00:00");

        if (tanggalAntar < besok) {
            error.textContent = "Tanggal antar minimal besok.";
            ringkasan.style.display = "none";
            return;
        }

        error.textContent = "";

        const rincian = hitungTotal();
        const namaProduk = produk.options[produk.selectedIndex].text.split(" - ")[0];
        const infoOngkir = rincian.ongkir === 0 ? "Gratis" : formatRupiah(rincian.ongkir);
        const emailPemesan = document.getElementById("email").value.trim();
        const alamatPemesan = document.getElementById("alamat").value.trim();
        const metodeBayar = form.querySelector('input[name="bayar"]:checked');
        const labelBayar = metodeBayar && metodeBayar.value === "transfer" ? "Transfer bank" : "Bayar di tempat (COD)";
        const pakaiKartu = document.getElementById("kartu").checked ? "Ya (gratis)" : "Tidak";

        const pesanWA =
            "Halo Permata Intan Martapura, saya ingin memesan:\n" +
            "- Nama: " + nama + "\n" +
            "- Email: " + emailPemesan + "\n" +
            "- WhatsApp: " + wa + "\n" +
            "- Alamat: " + alamatPemesan + "\n" +
            "- Produk: " + jumlah.value + " x " + namaProduk + "\n" +
            "- Subtotal: " + formatRupiah(rincian.subtotal) + "\n" +
            "- Ongkir: " + infoOngkir + "\n" +
            "- Total Bayar: " + formatRupiah(rincian.total) + "\n" +
            "- Tanggal Antar: " + tanggalStr + "\n" +
            "- Pembayaran: " + labelBayar + "\n" +
            "- Kotak beludru & kartu ucapan: " + pakaiKartu;
        const nomorTujuanWA = wa.replace(/^0/, "62");
        const urlWA = "https://wa.me/" + nomorTujuanWA + "?text=" + encodeURIComponent(pesanWA);

        ringkasan.innerHTML =
            "<h3>Terima kasih, " + nama + "!</h3>" +
            "<p>Pesanan: " + jumlah.value + " x " + namaProduk + "</p>" +
            "<p>Subtotal: " + formatRupiah(rincian.subtotal) + " | Ongkir: " + infoOngkir + "</p>" +
            "<p>Total bayar: <strong>" + formatRupiah(rincian.total) + "</strong></p>" +
            "<p>Tanggal antar: " + tanggalStr + "</p>" +
            "<p>Konfirmasi akan dikirim ke WhatsApp " + wa + ".</p>" +
            '<p class="aksi-ringkasan"><a class="tombol-wa" href="' + urlWA + '" target="_blank" rel="noopener noreferrer">Kirim Pesanan ke WhatsApp</a></p>';
        ringkasan.style.display = "block";
    });
}

// ===== 5. Tombol "Ke Atas" saat digulir > 300px (Latihan 4.4 — semua halaman) =====
const tombolKeAtas = document.getElementById("keAtas");

if (tombolKeAtas) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            tombolKeAtas.classList.add("tampil");
        } else {
            tombolKeAtas.classList.remove("tampil");
        }
    });

    tombolKeAtas.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// ===== 6. Fitur tambahan Tugas 4: Pencarian produk di tabel (halaman produk.html) =====
const inputCari = document.getElementById("cariProduk");
const tabelProduk = document.getElementById("tabelProduk");

if (inputCari && tabelProduk) {
    const barisProduk = tabelProduk.querySelectorAll("tbody tr");
    const selKategori = tabelProduk.querySelectorAll("tbody td[rowspan]");

    inputCari.addEventListener("input", function () {
        const kataKunci = inputCari.value.trim().toLowerCase();

        // Saat pencarian aktif, sembunyikan kolom kategori rowspan agar baris tidak bergeser
        selKategori.forEach(function (sel) {
            sel.style.display = kataKunci === "" ? "" : "none";
        });

        const headerKategori = tabelProduk.querySelector("thead th:first-child");
        if (headerKategori) {
            headerKategori.style.display = kataKunci === "" ? "" : "none";
        }

        barisProduk.forEach(function (baris) {
            const teks = baris.textContent.toLowerCase();
            baris.style.display = teks.includes(kataKunci) ? "" : "none";
        });
    });
}

// ===== 7. Fitur tambahan Tugas 4: Validasi formulir Kritik & Saran (halaman kontak.html) =====
const formKontak = document.getElementById("formKontak");

if (formKontak) {
    formKontak.addEventListener("submit", function (event) {
        event.preventDefault();

        const nama = document.getElementById("nama").value.trim();
        const email = document.getElementById("email").value.trim();
        const kategori = document.getElementById("kategori");
        const penilaian = formKontak.querySelector('input[name="penilaian"]:checked');
        const saran = document.getElementById("saran").value.trim();
        const error = document.getElementById("kontakError");
        const ringkasan = document.getElementById("ringkasanKontak");

        if (nama.length < 3) {
            error.textContent = "Nama minimal 3 huruf.";
            ringkasan.style.display = "none";
            return;
        }

        if (saran.length < 10) {
            error.textContent = "Kritik dan saran minimal 10 karakter.";
            ringkasan.style.display = "none";
            return;
        }

        error.textContent = "";
        const labelKategori = kategori.options[kategori.selectedIndex].text;
        const skor = penilaian ? penilaian.value : "-";

        const pesanKontak =
            "Halo Permata Intan Martapura, berikut kritik & saran saya:\n" +
            "- Nama: " + nama + "\n" +
            "- Email: " + email + "\n" +
            "- Kategori: " + labelKategori + "\n" +
            "- Penilaian: " + skor + " / 5\n" +
            "- Saran: " + saran;
        const urlWAKontak = "https://wa.me/6281387240217?text=" + encodeURIComponent(pesanKontak);
        const subjekEmail = "Kritik & Saran (" + labelKategori + ") - " + nama;
        const urlEmail = "mailto:" + encodeURIComponent(email) + "?subject=" + encodeURIComponent(subjekEmail) + "&body=" + encodeURIComponent(pesanKontak);

        ringkasan.innerHTML =
            "<h3>Masukan Terkirim, " + nama + "!</h3>" +
            "<p>Kategori: <strong>" + labelKategori + "</strong> | Penilaian: <strong>" + skor + " / 5</strong></p>" +
            "<p>Balasan akan dikirim ke email " + email + ".</p>" +
            '<p class="aksi-ringkasan">' +
            '<a class="tombol-wa" href="' + urlWAKontak + '" target="_blank" rel="noopener noreferrer">Kirim via WhatsApp</a> ' +
            '<a class="tombol-email" href="' + urlEmail + '">Kirim via Email</a>' +
            "</p>";
        ringkasan.style.display = "block";
    });
}

// ===== 8. Fitur Tambahan Pribadi: Mode Gelap (localStorage) =====
const tombolTema = document.getElementById("tombolTema");

if (tombolTema) {
    if (localStorage.getItem("tema") === "gelap") {
        document.body.classList.add("gelap");
        tombolTema.innerHTML = "&#9728;&#65039;";
    }

    tombolTema.addEventListener("click", function () {
        document.body.classList.toggle("gelap");
        const sedangGelap = document.body.classList.contains("gelap");
        localStorage.setItem("tema", sedangGelap ? "gelap" : "terang");
        tombolTema.innerHTML = sedangGelap ? "&#9728;&#65039;" : "&#127769;";
    });
}
