const express = require('express');
const dotenv = require('dotenv');
const db = require('./db');
const path = require('path');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

// Setup EJS dan folder statis
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

// Fungsi untuk mengambil 9 kutipan acak dari database
async function getRandomQuotes() {
    // ORDER BY RAND() digunakan untuk mengacak hasil, LIMIT 9 untuk membatasi jumlahnya
    const [rows] = await db.query('SELECT id, text, author, created_at FROM quotes ORDER BY RAND() LIMIT 9');
    return rows;
}

// Endpoint 1: Mengembalikan data JSON 9 kutipan secara acak
app.get('/api/quotes/', async (req, res) => {
    try {
        const quotes = await getRandomQuotes();
        res.json(quotes);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Terjadi kesalahan pada server' });
    }
});

// Endpoint 2: Menampilkan halaman web menarik dari quotes
app.get('/quotes', async (req, res) => {
    try {
        const quotes = await getRandomQuotes();
        res.render('quotes', { quotes });
    } catch (error) {
        console.error(error);
        res.status(500).send('Terjadi kesalahan pada server');
    }
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});