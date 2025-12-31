import http from "http";

let dataArry = [];
dataArry.push(
  { id: 1, nama_jurusan: "PPW" },
  { id: 2, nama_jurusan: "PPM" },
  { id: 3, nama_jurusan: "PSJ" }
);
const server = http.createServer((req, res) => {
  console.log(req.url);
  console.log(res.statusCode);

  res.setHeader("Content-type", "application/json");
  res.write(JSON.stringify(dataArry))
  res.end();
});

server.listen(3000, () => {
  console.log("Server Jalan");
});
