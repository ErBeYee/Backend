const { log } = require("console");
const readline = require("readline");

const ques = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// ques.question("Masukkan nominal :", (harga) => {
//   console.log("\n=== MENU UTAMA ===");
//   console.log("jumlah :", harga);
//   ques.close();
// });

const quest = (q) => new Promise((resolve) => ques.question(q, resolve));

const menu = {
  1: "Mahasiswa",
  2: "siswa",
  3: "jawa",
};

async function utama() {
  while (true) {
    console.log("\n==Menu Utama==");
    console.log("1");
    console.log("2");
    console.log("3");

    const pilih = await quest("Pilih :");

    if (pilih === "1") {
      console.log(`anda memilih ${menu[1]}`);
    } else if (pilih === "2") {
      console.log(`anda memilih ${menu[2]}`);
    } else if (pilih === "3") {
    tnya
    } else {
      console.log("isi input");
    }

    const tnya = await quest ("tanya apa?")
        if (pilih === "1") {
      console.log(`anda tanya ${menu[1]}`);
    } else if (pilih === "2") {
      console.log(`anda tanya ${menu[2]}`);
    } else if (pilih === "3") {
      console.log(`anda tanya ${menu[3]}`);
    } else {
      console.log("isi input");
    }
  }
}
utama();
