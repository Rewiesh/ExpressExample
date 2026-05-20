// ============================================================
// DEMO 01 — Basic Express App
// ============================================================
// Uitvoeren: node demos/01-basic-app.js
// Daarna open je browser op: http://localhost:3000
//
// Dit is de eenvoudigste Express server die je kunt maken.

import express from 'express';

const app = express();
const port = 3000;


// --- 1. Eenvoudige GET route ---
app.get('/', (req, res) => {
    res.send('Hallo vanuit Express!');
});


// --- 2. JSON response ---
app.get('/json', (req, res) => {
    res.json({ bericht: 'Dit is JSON', tijdstip: new Date().toISOString() });
});


// --- 3. HTML response ---
app.get('/html', (req, res) => {
    res.send(`
        <html>
        <body>
            <h1>Express kan ook HTML sturen</h1>
            <p>Maar voor echte HTML-pagina's gebruik je een template engine (zie demo 08).</p>
        </body>
        </html>
    `);
});


// --- 4. Server starten ---
app.listen(port, () => {
    console.log(`\nServer draait op http://localhost:${port}`);
    console.log('Probeer deze routes:');
    console.log('  GET /      → tekst response');
    console.log('  GET /json  → JSON response');
    console.log('  GET /html  → HTML response');
    console.log('\nStop met: Ctrl + C\n');
});
