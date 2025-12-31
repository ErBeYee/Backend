async function hadist() {
  const ress = await fetch("https://api.myquran.com/v2/hadits/perawi/");
  const apiHadist = await ress.json();

  const td = document.getElementById("tbody");
  td.innerHTML = "";
  apiHadist.data.forEach((element, index) => {
    td.innerHTML += `
    <tr>
    <td>${index + 1}</td>
    <td>${element.name} </td>
    <td>${element.slug} </td>
    <td>${element.total} </td>
    <td>${
      index === 1 || index % 2
        ? '<span class="badge text-bg-primary">mahsyur</span>'
        : '<span class="badge text-dark" style="background-color: #6fc7e9;">mahsyur</span>'
    }</td>
    </tr>
    `;
  });
}

async function surat() {
  const res = await fetch("https://api.myquran.com/v2/quran/surat/semua");
  const apiSurat = await res.json();
  const ttalSrat = document.getElementById("srat");
  ttalSrat.innerHTML = `
    ${apiSurat.data.length}
`;
}

async function juz() {
  const res = await fetch("https://api.myquran.com/v2/quran/juz/semua");
  const juz = await res.json();
  const ttlJuz = document.getElementById("juz");
  ttlJuz.innerHTML = `
    ${juz.data.length}
`;
}

async function asmaulHusna() {
  const res = await fetch("https://api.myquran.com/v2/husna/semua");
  const asmaulHusna = await res.json();
  const ttl = document.getElementById("asmaulHusna");
  ttl.innerHTML = `
    ${asmaulHusna.data.length}
`;
}

async function jlmhadist() {
  const res = await fetch("https://api.myquran.com/v2/hadits/arbain/semua");
  const hadis = await res.json();
  const ttalHadist = document.getElementById("HadistAr");
  ttalHadist.innerHTML = `
    ${hadis.data.length}
`;
}
asmaulHusna();
jlmhadist();
surat();
juz();
hadist();
