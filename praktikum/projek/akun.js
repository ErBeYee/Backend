const key = "login";
if (!localStorage.getItem(key)) {
  localStorage.setItem(key, JSON.stringify([]));
}
const data = JSON.parse(localStorage.getItem(key));

if (data.length === 0) {
  data.push({
    username: "admin@gmail.com",
    pass: "admin123",
    role: "admin",
  });
  data.push({
    username: "staff@gmail.com",
    pass: "staff123",
    role: "staff",
  });

  localStorage.setItem(key, JSON.stringify(data));
}

function login() {
  const user = document.getElementById("email").value;
  const pw = document.getElementById("pw").value;

  if (user === "staff@gmail.com" && pw === "staff123") {
    window.location.href = "index2.html";
  }
  
  if (user === "admin@gmail.com" && pw === "admin123") {
    window.location.href = "index.html";
  }
}

// if (user === "" || pw === "") {
//   alert("Mohon isi data");
// }

// if (!ambil || !ambill) {
//   alert("Maaf user tidak ada");
//   return;
// }
// window.location.href = "./index.html";
