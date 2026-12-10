const express = require('express');
require('dotenv').config();
const db = require('./config/db');
const zenekarRoutes = require('./routes/zenekarRoutes');
const stilusRoutes = require('./routes/stilusRoutes');

const app = express();
app.use(express.json());

app.use('/api', zenekarRoutes);
app.use('/api', stilusRoutes);

const PORT = process.env.PORT || 3000;

// Ellenőrizzük az adatbázis-kapcsolatot a szerver indításakor.
db.getConnection()
    .then((connection) => {
        console.log('Sikeres adatbázis-kapcsolat!');
        connection.release();
        app.listen(PORT, () => {
            console.log(`A szerver fut: http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Nem sikerült csatlakozni az adatbázishoz:', error.message);
        process.exit(1);
    });
