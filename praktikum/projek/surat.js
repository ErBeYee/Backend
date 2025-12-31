async function surat() {
  const ress = await fetch("https://api.myquran.com/v2/quran/surat/semua");
  const apiSurat = await ress.json();

  const td = document.getElementById("tbody");
  td.innerHTML = "";
  apiSurat.data.slice(0,10).forEach((element, index) => {
    td.innerHTML += `
    <tr>
    <td>${index + 1}</td>
    <td>${element.name_id} </td>
    <td>${element.name_long} </td>
    <td>${element.translation_id} </td>
    <td><span class="badge text-dark" style="background-color: #ebc94d">${element.number_of_verses}</span></td>
    </tr>
    `;
  });
}
surat()