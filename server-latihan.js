// Latihan Praktikum 2, 3, 4
// HTTP Server + routing + status code

const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Selamat Datang di Praktikum Pemrograman Dasar</h1>");

  } else if (req.url === "/profil") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Halaman Profil</h1><p>Ini halaman profil mahasiswa.</p>");

  } else if (req.url === "/mata-kuliah") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Mata Kuliah</h1><p>Node.js Dasar dan Pembuatan Server HTTP Sederhana</p>");

  } else if (req.url === "/kontak") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Kontak</h1><p>Email: mahasiswa@kampus.ac.id</p>");

  } else {
    // Latihan 4: status code untuk halaman yang tidak ditemukan
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end("<h1>404</h1><p>Halaman tidak ditemukan</p>");
  }
});

server.listen(3000, () => {
  console.log("Server berjalan di http://localhost:3000");
});