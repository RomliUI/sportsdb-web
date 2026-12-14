require('dotenv').config();
const path = require('path');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Melayani file statis frontend dari folder public
app.use(express.static(path.join(__dirname, 'public')));

// Fallback jika rute halaman langsung tidak ditemukan
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});