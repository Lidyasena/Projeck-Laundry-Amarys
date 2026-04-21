/* ============================================================
   LAUNDRY AMARIS - SISTEM INFORMASI
   script.js (ANNOTATED - PARALLELISM CONCEPTS)
   ============================================================ */

/* =====================
   KONSEP PARALELISME
   ===================== */

// DATA PARALLELISM
// Data pesanan diproses berulang (loop)
// Secara paralel: tiap data bisa diproses di core berbeda

// TASK PARALLELISM
// Fungsi berbeda bisa berjalan bersamaan
// Contoh: renderBeranda(), renderTblPesanan(), renderLaporan()

// PIPELINE PARALLELISM
// Alur bertahap: Input → Proses → Output

/* ============================================================
   KONSTANTA & DATA AWAL
   ============================================================ */

const HARGA = {
  cuci_kering:  4000,
  cuci_setrika: 5000,
  full_service: 7000,
  express:      10000
};

const NAMA_LAYANAN = {
  cuci_kering:  'Cuci + Kering',
  cuci_setrika: 'Cuci + Setrika',
  full_service: 'Full Service',
  express:      'Express'
};

const STATUS_ORDER = ['menunggu', 'cuci', 'kering', 'setrika', 'selesai', 'diambil'];

/* ============================================================
   DATA PARALLELISM (CONTOH REAL)
   ============================================================ */

let pesanan = [
  { id:'TRX-001', nama:'Ernawaty', status:'selesai' },
  { id:'TRX-002', nama:'Hindriyana', status:'setrika' }
];

// Loop data (bisa paralel jika multi-core)
pesanan.forEach(p => {
  console.log("Proses pesanan:", p.nama);
});

/* ============================================================
   TASK PARALLELISM (CONTOH)
   ============================================================ */

function inputData() {
  console.log("Input data pesanan");
}

function prosesData() {
  console.log("Memproses laundry");
}

function simpanData() {
  console.log("Menyimpan ke database");
}

// Secara konsep bisa jalan bersamaan
inputData();
prosesData();
simpanData();

/* ============================================================
   PIPELINE PARALLELISM (CONTOH)
   ============================================================ */

function pipelineLaundry(data) {
  let cuci = "Cuci: " + data;
  let kering = "Kering: " + cuci;
  let setrika = "Setrika: " + kering;
  return setrika;
}

console.log(pipelineLaundry("Baju"));

/* ============================================================
   CATATAN UNTUK MAHASISWA
   ============================================================ */

// Data Parallelism  = loop data
// Task Parallelism  = fungsi berbeda
// Pipeline          = alur bertahap
