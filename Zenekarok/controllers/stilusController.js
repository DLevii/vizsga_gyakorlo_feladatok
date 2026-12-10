const db = require('../config/db');

// GET /api/stilus - A zenei stílusok nevének lekérdezése
const osszesStilus = async (req, res) => {
    try {
        const [eredmeny] = await db.query('SELECT stilus_neve FROM stilusok');
        res.status(200).json(eredmeny);
    } catch (error) {
        res.status(500).json({ uzenet: 'Adatbázis hiba.' });
    }
};

module.exports = { osszesStilus };
