const data = [
  {
    id: 1,
    nama: "adit",
    gender: "l",
  },
  {
    id: 2,
    nama: "maryam",
    gender: "p",
  },
  {
    id: 3,
    nama: "Samsul",
    gender: "l",
  },
  {
    id: 4,
    nama: "Siti",
    gender: "p",
  },
];

// function tampilkanData() {
//   console.log(`Total : ${data.length}`);

//   const cwok = data.filter((lk) => lk.gender === "l");

//   console.log(`Laki laki : ${cwok.length}`);

//   cwok.map((cwik) => cwik.nama === console.log(`- ${cwik.nama}`));

//   const cwek = data.filter((pr) => pr.gender === "p");

//   console.log(`Perempuan : ${cwek.length}`);

//   cwek.map((cwe) => cwe.nama === console.log(`- ${cwe.nama}`));
// }

let cwo = [];
let cwe = [];

data.map((dta) => {
  if (dta.gender === "l") {
    cwo.push(dta);
  } else if (dta.gender === "p") {
    cwe.push(dta);
  }
});
console.log(`Total : ${data.length}`);

console.log(`Laki : ${cwo.length}`);
cwo.forEach((dta) => console.log(`- ${dta.nama}`));

console.log(`Perempuan : ${cwe.length}`);
cwe.forEach((dta) => console.log(`- ${dta.nama}`));

module.exports = {
  cwo,
  cwe,
};
