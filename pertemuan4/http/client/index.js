import http from "https";

// menentukan jenis requst apa yang akan di eksekusi
// bisa GET,PUT,DELETE,POST

const request = http.request(
  "https://jsonplaceholder.typicode.com/users",
  (res) => {
    //     res.on("data", (data) => {
    //       console.log(data.toString());
    //     });
    //     res.on("error", (err) => {
    //       console.log(err.message);
    //     });

    // digunakan untuk mengakhiri proses membaca data

    // ini vers 2 dalam membaca data
    // data yang di dapat melalui  event "data " itu sbenarnya masih dalam bentuk potongan / chunk
    // oleh karena itu perlu digabungkkan secara manual agar menajdi data utuh
    let data = "";
    res.on("data", (chunk) => {
      data += chunk;
    });

    // jika data sudah diterima maka event "end" akan dijalankan
    res.on("end", () => {
      console.log(JSON.parse(data));
    });
  }
);
request.on("error", (err) => {
  console.log(err.message);
});
request.end();
