// ============================================================
// server.js — Startpunt van de Express.js applicatie
// ============================================================
// Uitvoeren:
//   node server.js          (eenmalig)
//   npm run start           (via package.json script)
//   npm run dev             (met nodemon: herstart bij wijzigingen)

import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// __dirname equivalent voor ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

// ========================
//  Middleware
// ========================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Statische bestanden serveren vanuit 'public/'
app.use(express.static(path.join(__dirname, 'public')));

// Uploads beschikbaar maken
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ========================
//  View engine (EJS)
// ========================
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ========================
//  Routes
// ========================
import userRouter from './routes/users.js';
app.use('/api/users', userRouter);

// Hoofdpagina
app.get('/', (req, res) => {
    res.send(`
        <html>
        <head><meta charset="utf-8"><title>Express Demo</title></head>
        <body>
            <h1>Express.js Demo Server</h1>
            <p>Server draait op poort ${port}</p>
            <h2>Beschikbare routes:</h2>
            <ul>
                <li><a href="/api/users">GET /api/users</a> — alle gebruikers</li>
                <li><a href="/api/users/1">GET /api/users/1</a> — gebruiker op ID</li>
                <li><a href="/info">GET /info</a> — server info</li>
                <li><a href="/ejs-demo">GET /ejs-demo</a> — EJS template demo</li>
            </ul>
            <h2>Demo bestanden:</h2>
            <p>Bekijk de <code>demos/</code> map. Elk bestand kan apart worden uitgevoerd.</p>
        </body>
        </html>
    `);
});

// Info route
app.get('/info', (req, res) => {
    res.json({
        naam: 'Express.js Demo Server',
        nodeVersie: process.version,
        expressVersie: '4.x',
        uptime: process.uptime().toFixed(2) + 's',
        omgeving: process.env.NODE_ENV || 'development',
    });
});

// EJS demo route
app.get('/ejs-demo', (req, res) => {
    res.render('profile', {
        name: 'Student',
        friends: ['Alice', 'Bob', 'Charlie'],
    });
});

// ========================
//  Error handling (altijd LAATST)
// ========================
import { errorHandler } from './middlewares/error.js';
app.use(errorHandler);

// ========================
//  Server starten
// ========================
app.listen(port, () => {
    console.log(`\nExpress server draait op http://localhost:${port}`);
    console.log(`Omgeving: ${process.env.NODE_ENV || 'development'}`);
    console.log('\nTip: bekijk de demos/ map voor uitleg per onderwerp.');
    console.log('Stop de server met: Ctrl + C\n');
});
