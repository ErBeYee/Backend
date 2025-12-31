const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
let orderan = [];

const warung = [
  { id: 1, kode: "NG", Menu: "Nasi Goreng", harga: 15000 },
  { id: 2, kode: "AG", Menu: "Ayam Geprek", harga: 10000 },
  { id: 3, kode: "AB", Menu: "Ayam Bakar", harga: 12000 },
  { id: 4, kode: "ET", Menu: "Es Teh Manis", harga: 5000 },
  { id: 5, kode: "EJ", Menu: "Es Jeruk Peras", harga: 8000 },
];

console.log("--=( Warung BABA CHAN )=--\n");
console.log("Daftar Menu :");

//   Tamapilan Menu
function pesan() {
  warung.forEach((data) => {
    const bagi = data.harga / 1000;
    console.log(`- (${data.kode}) ${data.Menu} - ${bagi}.000`);
  });
}
pesan();

function looping() {
  console.log("\n Opsi :");
  console.log("1. Pesan");
  console.log("2. Daftar Pesanan Saya");
  console.log("3. Keluar");

  rl.question("Pilih (1/2/3):", (pilihan) => {
    pilihan;
    if (pilihan === "1") {
      tambah();
    }

    if (pilihan === "2") {
      lihatPesanan();
    }

    if (pilihan === "3") {
      console.log("Terima kasih sudah berkunjung ke warung kami ..");
      rl.close();
    }
  });
}
looping();

//  Buat nambah pesanan
function tambah() {
  rl.question("Masukkan kode makanan:", (nambah) => {
    // ini buat ngubah yang dari kapital jadi huruf kecil
    // karna array di atas huruf kapital jadi jika mau masukkan orderan
    // harus huruf besar maka kita antisipasi jadi huruf kecil
    // maka di ubah pake toLowerCase()
    const item = warung.find(
      (Cari) => Cari.kode.toLowerCase() === nambah.toLowerCase()
    );
    //    buat push orderan
    if (item) {
      orderan.push(item);

      console.log("----------------------------");
      console.log("Pesanan berhasil ditambahkan");
      console.log("----------------------------");
    }

    looping();
  });
}
tambah();

// fungsi untuk lihat daftar pesanan dan total bayar nya
function lihatPesanan() {
  orderan.forEach((element, index) => {
    console.log("\n Daftar pesanan");
    console.log(`${index + 1}.${element.Menu} - ${element.harga}`);
  });

  if (orderan.length === 0) {
    console.log("\n==========================");
    console.log("Anda belum memesan apapun");
    console.log("==========================");
  }
  looping();
}