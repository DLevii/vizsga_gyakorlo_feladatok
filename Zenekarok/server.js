require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(express.json());

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// 6. feladat - Összes zenekar lekérdezése
app.get('/api/zenekar', async (req, res) => {
    try {
        const [sorok] = await db.query('SELECT * FROM zenekarok');
        res.status(200).json(sorok);
    } catch (hiba) {
        res.status(500).json({ hiba: hiba.message });
    }
});

// 7. feladat - Új zenekar rögzítése
app.post('/api/ujzenekar', async (req, res) => {
    const { nev, stilus_id, orszag, varos, aktiv_evek, tagok,
        legsikeresebb_album, kep_url } = req.body || {};

    if (!nev || !stilus_id || !orszag || !varos || !aktiv_evek ||
        !tagok || !legsikeresebb_album || !kep_url) {
        return res.status(400).json('Hiányos adatok.');
    }

    try {
        const [eredmeny] = await db.query(
            `INSERT INTO zenekarok
            (nev, stilus_id, orszag, varos, aktiv_evek, tagok,
            legsikeresebb_album, kep_url)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [nev, stilus_id, orszag, varos, aktiv_evek, tagok,
                legsikeresebb_album, kep_url]
        );
        res.status(201).json({ id: eredmeny.insertId });
    } catch (hiba) {
        res.status(500).json({ hiba: hiba.message });
    }
});

// 8. feladat - Zenei stílusok lekérdezése
app.get('/api/stilus', async (req, res) => {
    try {
        const [sorok] = await db.query('SELECT id, stilus_neve FROM stilusok');
        res.status(200).json(sorok);
    } catch (hiba) {
        res.status(500).json({ hiba: hiba.message });
    }
});

app.listen(PORT, () => {
    console.log(`A szerver fut: http://localhost:${PORT}`);
});
