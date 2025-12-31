import fs from "fs";

// susunan menulis file secara synchronus
fs.writeFileSync("test.txt", "belajar nulis file dengan node"); // membuat file

console.log(fs.readFileSync("test.txt", "utf-8"));
