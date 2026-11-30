
// DATA PELANGGAN
let nama = prompt("Masukkan nama pelanggan:");
let kelas = prompt("Masukkan kelas:");
let kode = prompt("Masukkan kode transaksi:");

// MANIPULASI STRING
let namaBersih = nama.trim();
let namaKapital = namaBersih.toUpperCase();

// DATA VOUCHER
let jenis = prompt(
    "Pilih Voucher:\n" +
    "1. Voucher 1 Jam - Rp2.000\n" +
    "2. Voucher 3 Jam - Rp5.000\n" +
    "3. Voucher 1 Hari - Rp10.000\n" +
    "4. Voucher 7 Hari - Rp25.000\n" +
    "5. Voucher 30 Hari - Rp75.000"
);

let daftarVoucher = [
    "Voucher 1 Jam",
    "Voucher 3 Jam",
    "Voucher 1 Hari",
    "Voucher 7 Hari",
    "Voucher 30 Hari"
];

let daftarHarga = [
    2000,
    5000,
    10000,
    25000,
    75000
];

// MENGAMBIL DATA VOUCHER
let nomor = Number(jenis) - 1;

let voucher = daftarVoucher[nomor];
let harga = daftarHarga[nomor];

// INPUT JUMLAH DAN PEMBAYARAN
let jumlah = Number(prompt("Masukkan jumlah voucher:"));

let pembayaran = Number(
    prompt("Masukkan uang pembayaran:")
);

// PERHITUNGAN
let subtotal = harga * jumlah;

let diskon = subtotal * 5 / 100;

let administrasi = 1000;

let total = subtotal - diskon + administrasi;

let kembalian = pembayaran - total;

// MEMBUAT KODE TRANSAKSI
let kodeTransaksi = "SV-" + kode;

// MANIPULASI STRING
let namaKecil = voucher.toLowerCase();

let panjangNama = namaBersih.length;

// FORMAT RUPIAH
let formatSubtotal = subtotal.toLocaleString("id-ID");
let formatDiskon = diskon.toLocaleString("id-ID");
let formatAdmin = administrasi.toLocaleString("id-ID");
let formatTotal = total.toLocaleString("id-ID");
let formatBayar = pembayaran.toLocaleString("id-ID");
let formatKembali = kembalian.toLocaleString("id-ID");
let formatHarga = harga.toLocaleString("id-ID");

// MENAMPILKAN STRUK
document.getElementById("hasil").innerHTML = `
    <h3>Data Pelanggan</h3>

    Nama: ${namaKapital}<br>
    Kelas: ${kelas}<br>
    Kode Transaksi: ${kodeTransaksi}<br>
    Jumlah Karakter: ${panjangNama}<br>

    <h3>Detail Pembelian</h3>

    Voucher: ${voucher}<br>
    Harga: Rp${formatHarga}<br>
    Jenis Huruf Kecil: ${namaKecil}<br>
    Jumlah: ${jumlah}<br>

    <h3>Rincian Pembayaran</h3>

    Subtotal: Rp${formatSubtotal}<br>
    Diskon 5%: Rp${formatDiskon}<br>
    Administrasi: Rp${formatAdmin}<br>

    <div class="total">
        Total Pembayaran: Rp${formatTotal}
    </div>

    Uang Pembayaran: Rp${formatBayar}<br>

    <div class="total">
        Uang Kembalian: Rp${formatKembali}
    </div>

    <h3>Terima Kasih!</h3>
    <p>Silakan gunakan voucher internet Anda.</p>
`;

// OUTPUT CONSOLE
console.log("SMART VOUCHER");
console.log("Nama:", namaKapital);
console.log("Kelas:", kelas);
console.log("Voucher:", voucher);
console.log("Harga:", harga);
console.log("Jumlah:", jumlah);
console.log("Subtotal:", subtotal);
console.log("Diskon:", diskon);
console.log("Administrasi:", administrasi);
console.log("Total:", total);
console.log("Pembayaran:", pembayaran);
console.log("Kembalian:", kembalian);

// CEK TIPE DATA
console.log("Tipe nama:", typeof nama);
console.log("Tipe harga:", typeof harga);
console.log("Tipe jumlah:", typeof jumlah);


