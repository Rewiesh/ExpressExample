// ============================================================
// DEMO 05 — HTTP Status Codes
// ============================================================
// Uitvoeren: node demos/05-status-codes.js
// Daarna open je browser op: http://localhost:3000
//
// Status codes vertellen de client wat er is gebeurd.
// Groepen:
//   1xx — informatie
//   2xx — succes
//   3xx — redirect
//   4xx — fout van de client
//   5xx — fout van de server

import express from 'express';

const app = express();
const port = 3000;

app.use(express.json());


// --- 200 OK — Succesvol ---
app.get('/ok', (req, res) => {
    res.status(200).json({ status: 200, bericht: 'OK — Alles goed!' });
});


// --- 201 Created — Iets nieuws aangemaakt ---
app.post('/created', (req, res) => {
    res.status(201).json({ status: 201, bericht: 'Aangemaakt!' });
});


// --- 204 No Content — Gelukt, maar geen response body ---
app.delete('/no-content', (req, res) => {
    res.status(204).send();
});


// --- 301 Redirect — Permanent verplaatst ---
app.get('/oude-pagina', (req, res) => {
    res.redirect(301, '/nieuwe-pagina');
});

app.get('/nieuwe-pagina', (req, res) => {
    res.json({ bericht: 'Je bent doorgestuurd naar de nieuwe pagina!' });
});


// --- 400 Bad Request — Ongeldige data van client ---
app.post('/validate', (req, res) => {
    const { name } = req.body;

    if (!name) {
        return res.status(400).json({ status: 400, error: 'Naam is verplicht.' });
    }

    res.json({ bericht: `Hallo, ${name}!` });
});


// --- 401 Unauthorized — Niet ingelogd ---
app.get('/unauthorized', (req, res) => {
    res.status(401).json({ status: 401, error: 'Je bent niet ingelogd.' });
});


// --- 403 Forbidden — Geen toestemming ---
app.get('/forbidden', (req, res) => {
    res.status(403).json({ status: 403, error: 'Je hebt geen toegang.' });
});


// --- 404 Not Found — Niet gevonden ---
app.get('/not-found', (req, res) => {
    res.status(404).json({ status: 404, error: 'Deze resource bestaat niet.' });
});


// --- 500 Internal Server Error — Serverfout ---
app.get('/server-error', (req, res) => {
    res.status(500).json({ status: 500, error: 'Er ging iets mis op de server.' });
});


// --- Overzicht ---
app.get('/', (req, res) => {
    res.send(`
        <h1>Status Codes Demo</h1>
        <h2>2xx — Succes</h2>
        <ul>
            <li><a href="/ok">GET /ok</a> → 200 OK</li>
            <li>POST /created → 201 Created (test met Postman)</li>
            <li>DELETE /no-content → 204 No Content (test met Postman)</li>
        </ul>
        <h2>3xx — Redirect</h2>
        <ul>
            <li><a href="/oude-pagina">GET /oude-pagina</a> → 301 → /nieuwe-pagina</li>
        </ul>
        <h2>4xx — Client Error</h2>
        <ul>
            <li>POST /validate (zonder body) → 400 Bad Request</li>
            <li><a href="/unauthorized">GET /unauthorized</a> → 401</li>
            <li><a href="/forbidden">GET /forbidden</a> → 403</li>
            <li><a href="/not-found">GET /not-found</a> → 404</li>
        </ul>
        <h2>5xx — Server Error</h2>
        <ul>
            <li><a href="/server-error">GET /server-error</a> → 500</li>
        </ul>
    `);
});


// --- Server starten ---
app.listen(port, () => {
    console.log(`\nStatus codes demo op http://localhost:${port}`);
    console.log('\nStop met: Ctrl + C\n');
});
