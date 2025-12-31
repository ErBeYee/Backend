const { stdin } = require("process");
const readline = require("readline");

const red = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

red.question("\nMasukkan Umur : ", (umur) => {
  if (umur <= 10) {
    console.log("Anda anak");
  } else if (umur <= 15) {
    console.log("Anda remaja");
  } else if (umur <= 20) {
    console.log("Anda Dewasa");
  } else {
    console.log("umur tidak valid");
  }
  red.close()
});
