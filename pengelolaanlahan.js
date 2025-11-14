// ==========================================================
// PEMROGRAMAN BERBASIS PLATFORM – PENGELOLAAN LAHAN
// Ratu Bunga Nisa
// Universitas Nusa Putra
// ==========================================================

// -------------------------------
// 1. DATA LAHAN (ARRAY 2D)
// -------------------------------
const lahan = [
  ["subur", "kering", "subur", "subur"],
  ["kering", "subur", "kering", "tandus"],
  ["subur", "subur", "subur", "kering"],
  ["tandus", "kering", "kering", "tandus"]
];

// -------------------------------
// 2. DATA CUACA (OBJECT LITERAL)
// -------------------------------
const cuaca = {
  suhu: 25,         // dalam °C
  kelembapan: 70,   // dalam persen %
  angin: 10         // km/h
};

// -------------------------------
// 3. FUNGSI CEK KONDISI CUACA
// -------------------------------
function cekKondisiCuaca(dataCuaca) {
  const suhuIdeal = dataCuaca.suhu >= 20 && dataCuaca.suhu <= 30;
  const lembapIdeal = dataCuaca.kelembapan > 50;
  const anginIdeal = dataCuaca.angin < 15;

  return suhuIdeal && lembapIdeal && anginIdeal;
}

// -------------------------------
// 4. FUNGSI MENGHITUNG PETAK SUBUR
// -------------------------------
function hitungSubur(baris) {
  return baris.filter(petak => petak === "subur").length;
}

// -------------------------------
// 5. FUNGSI MENGUBAH BARIS MENJADI KERING
// -------------------------------
function buatKering(baris) {
  return baris.map(() => "kering");
}

// -------------------------------
// 6. PROSES PENGELOLAAN LAHAN
// -------------------------------
function prosesLahan(matrixLahan) {
  for (let i = 0; i < matrixLahan.length; i++) {
    const baris = matrixLahan[i];
    const jumlahSubur = hitungSubur(baris);
    const minimalSubur = baris.length / 2;

    // Jika subur < 50% → ubah jadi kering
    if (jumlahSubur < minimalSubur) {
      matrixLahan[i] = buatKering(baris);
    }
  }
}

// Jalankan proses lahan
prosesLahan(lahan);

// -------------------------------
// 7. HITUNG TOTAL SETELAH PROSES
// -------------------------------
function hitungTotal(matrix) {
  let totalSubur = 0;
  let totalTanam = 0;

  for (let baris of matrix) {
    for (let petak of baris) {
      if (petak === "subur") {
        totalSubur++;
        totalTanam++;
      }
    }
  }

  return { totalSubur, totalTanam };
}

const hasil = hitungTotal(lahan);

// -------------------------------
// 8. OUTPUT AKHIR
// -------------------------------
console.log("=========================================");
console.log("HASIL PENGELOLAAN LAHAN");
console.log("=========================================");
console.log("Total petak subur:", hasil.totalSubur);
console.log("Total petak yang ditanami:", hasil.totalTanam);

if (cekKondisiCuaca(cuaca)) {
  console.log("Cuaca cocok untuk bercocok tanam");
} else {
  console.log("Peringatan: Cuaca tidak cocok untuk bercocok tanam");
}

console.log("=========================================");
