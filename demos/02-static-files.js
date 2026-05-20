// ============================================================
// DEMO 02 — Statische Bestanden Serveren
// ============================================================
// Uitvoeren: node demos/02-static-files.js
// Daarna open je browser op: http://localhost:3000
//
// express.static() serveert bestanden rechtstreeks uit een map.
// Denk aan: afbeeldingen, CSS, frontend JavaScript.

import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;


// --- 1. Statische map instellen ---
// Alle bestanden in ../public/ worden beschikbaar via de root URL.
// Voorbeeld: public/style.css → http://localhost:3000/style.css
app.use(express.static(path.join(__dirname, '..', 'public')));


// --- 2. Homepagina die de statische bestanden gebruikt ---
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <title>Static Files Demo</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <h1>Statische Bestanden Demo</h1>
            <p>Deze pagina laadt <code>/style.css</code> uit de <code>public/</code> map.</p>
            <p>Bekijk ook:</p>
            <ul>
                <li><a href="/style.css">/style.css</a> — CSS bestand</li>
                <li><a href="/script.js">/script.js</a> — JavaScript bestand</li>
            </ul>
            <script src="/script.js"></script>
        </body>
        </html>
    `);
});


// --- 3. Server starten ---
app.listen(port, () => {
    console.log(`\nServer draait op http://localhost:${port}`);
    console.log('Statische bestanden worden geserveerd vanuit: public/');
    console.log('\nProbeer:');
    console.log('  http://localhost:3000/style.css');
    console.log('  http://localhost:3000/script.js');
    console.log('\nStop met: Ctrl + C\n');
});
