import http from "http";

let data = [];
data.push({ nama: "adil" });
const server = http.createServer((req, res) => {
  console.log(req.url); //untuk cek url client
  console.log(res.statusCode); //untuk buat cek status code

  //kirim data ke client
  res.setHeader("Content-type", "application/json");

  if (req.url === "/json") {
    res.write(JSON.stringify(data));
    res.end();
  }
});

server.listen(3000, () => {
  console.log("Server berjalan............");
});

// kalau ada perubahan di server maka server harus dijalankan ulang
