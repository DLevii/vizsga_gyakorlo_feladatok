const db = require('../config/db');

// GET /api/zenekar - Az összes zenekar lekérdezése
const osszesZenekar = async (req, res) => {
    try {
        const [eredmeny] = await db.query('SELECT * FROM zenekarok');
        res.status(200).json(eredmeny);
    } catch (error) {
        res.status(500).json({ uzenet: 'Adatbázis hiba.' });
    }
};

// POST /api/ujzenekar - Új zenekar hozzáadása
const ujZenekar = async (req, res) => {
    const {
        nev,
        stilus_id,
        orszag,
        varos,
        aktiv_evek,
        tagok,
        legsikeresebb_album,
        kep_url
    } = req.body;

    if (
        nev === undefined || nev === null || nev === '' ||
        stilus_id === undefined || stilus_id === null || stilus_id === '' ||
        orszag === undefined || orszag === null || orszag === '' ||
        varos === undefined || varos === null || varos === '' ||
        aktiv_evek === undefined || aktiv_evek === null || aktiv_evek === '' ||
        tagok === undefined || tagok === null || tagok === '' ||
        legsikeresebb_album === undefined || legsikeresebb_album === null || legsikeresebb_album === '' ||
        kep_url === undefined || kep_url === null || kep_url === ''
    ) {
        return res.status(400).json('Hiányos adatok.');
    }

    try {
        // Az SQL-ben az id mező nem AUTO_INCREMENT, ezért a következő azonosítót itt adjuk meg.
        const [maxId] = await db.query('SELECT COALESCE(MAX(id), 0) + 1 AS ujId FROM zenekarok');
        const ujId = maxId[0].ujId;

        await db.query(
            `INSERT INTO zenekarok
            (id, nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [ujId, nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url]
        );

        res.status(201).json({ id: ujId });
    } catch (error) {
        if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(400).json({ uzenet: 'A megadott zenei stílus nem létezik.' });
        }
        res.status(500).json({ uzenet: 'Adatbázis hiba.' });
    }
};

module.exports = { osszesZenekar, ujZenekar };
