const readline = require("readline");

const ques = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const quest = (q) => new Promise((resolve) => ques.question(q, resolve));

const warung = [
  { id: 1, kode: "NG", Menu: "Nasi Goreng", harga: 15000 },
  { id: 2, kode: "AG", Menu: "Ayam Geprek", harga: 10000 },
  { id: 3, kode: "AB", Menu: "Ayam Bakar", harga: 12000 },
  { id: 4, kode: "ET", Menu: "Es Teh Manis", harga: 5000 },
  { id: 5, kode: "EJ", Menu: "Es Jeruk Peras", harga: 8000 },
];

console.log("\n --=( Warung BABA CHAN )=--");
console.log("\n Daftar Menu :");

async function menu() {
  warung.forEach((data) => {
    const bagi = data.harga / 1000;
    console.log(`- (${data.kode}) ${data.Menu} - ${bagi}.000`);
    // console.log(`- (${data.kode}) ${data.Menu} - ${data.harga}`);
  });

  let opis = true;

  while (opis) {
    console.log("\n Opsi :");
    console.log("1. Pesan");
    console.log("2. Daftar Pesanan Saya");
    console.log("3. Keluar");

    const pilih = await quest("Pilih (1/2/3) : ");
    if (pilih === "1") {
      await tambah();
    } else if (pilih === "2") {
      await orderan();
    } else if (pilih === "3") {
      console.log("Terima kasih sudah berkunjung ke warung kami ..");
      opis = false;
      ques.close();
    }
  }
}

let order = [];

// async function pesanan() {
//   const pilih = await quest("Masukkan kode makanan :");
//   if (pilih === "ng") {
//     order.push(warung[0]);
//   }
//   if (pilih === "ag") {
//     order.push(warung[1]);
//   }
//   if (pilih === "ab") {
//     order.push(warung[2]);
//   }
//   if (pilih === "et") {
//     order.push(warung[3]);
//   }
//   if (pilih === "ej") {
//     order.push(warung[4]);
//   }
//   console.log("----------------------------");
//   console.log("Pesanan berhasil ditambahkan");
//   console.log("----------------------------");
// }
function tambah() {
  return new Promise((resolve) => {
    ques.question("Masukkan kode makanan: ", (nambah) => {
      const item = warung.find(
        (Cari) => Cari.kode.toLowerCase() === nambah.toLowerCase()
      );

      if (item) {
        order.push(item);
        console.log("\n----------------------------");
        console.log("Pesanan berhasil ditambahkan");
        console.log("----------------------------");
      }
      resolve();
    });
  });
}

async function orderan() {
  order.forEach((or, index) => {
    console.log(`\n ${index + 1}. ${or.Menu} - ${or.harga}`);
  });

  if (order.length === 0) {
    console.log("\n===========================");
    console.log("Anda belum memesan apapun");
    console.log("===========================");
  }
}
menu();
