// const readline = require("readline");

// const rl = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout,
// });

// rl.question("Masukkan namamu: ", (nama) => {
//   console.log("Hai,", nama);
//   rl.close();
// });


// untuk pilihan
// const readline = require("readline");

// const rl = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout,
// });
// rl.question("Pilih (1 / 2): ", (pilihan) => {
//   if (pilihan === "1") {
//     console.log("Kamu memilih pilihan 1");
//   } else if (pilihan === "2") {
//     console.log("Kamu memilih pilihan 2");
//   } else {
//     console.log("Pilihan tidak valid");
//   }

//   rl.close();
// });

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = (q) =>
  new Promise((resolve) => rl.question(q, resolve));

// data produk
const produk = {
  1: "Mobil",
  2: "Motor",
  3: "Sepeda",
};

// keranjang
const keranjang = [];

async function menuUtama() {
  while (true) {
    console.log("\n=== MENU UTAMA ===");
    console.log("1. Pilih Produk");
    console.log("2. Lihat Keranjang");
    console.log("3. Keluar");

    const pilih = await question("Pilih: ");

    if (pilih === "1") {
      await menuProduk();
    } else if (pilih === "2") {
      lihatKeranjang();
    } else if (pilih === "3") {
      console.log("Terima kasih 👋");
      rl.close();
      break;
    } else {
      console.log("Pilihan tidak valid");
    }
  }
}

async function menuProduk() {
  console.log("\n=== DAFTAR PRODUK ===");
  Object.entries(produk).forEach(([key, value]) => {
    console.log(`${key}. ${value}`);
  });

  const pilihProduk = await question("Pilih produk: ");

  if (produk[pilihProduk]) {
    keranjang.push({
      nama: produk[pilihProduk],
      waktu: new Date().toLocaleString(),
    });
    console.log(`${produk[pilihProduk]} ditambahkan ke keranjang`);
  } else {
    console.log("Produk tidak ada");
  }
}

function lihatKeranjang() {
  console.log("\n=== KERANJANG ===");

  if (keranjang.length === 0) {
    console.log("Keranjang kosong");
    return;
  }

  keranjang.forEach((item, index) => {
    console.log(`${index + 1}. ${item.nama} (${item.waktu})`);
  });
}

menuUtama();
