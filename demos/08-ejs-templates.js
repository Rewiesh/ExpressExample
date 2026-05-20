// ============================================================
// DEMO 08 — EJS Templates (Frontend Integratie)
// ============================================================
// Uitvoeren: node demos/08-ejs-templates.js
// Daarna open je browser op: http://localhost:3000
//
// EJS = Embedded JavaScript Templates
// Hiermee kan de server HTML pagina's genereren met data.
// Handig als je geen apart frontend framework wilt gebruiken.
//
// EJS syntax:
//   <%= variabele %>     → waarde tonen (escaped)
//   <%- html %>          → raw HTML tonen (niet escaped)
//   <% code %>           → JavaScript uitvoeren (geen output)

import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;


// --- EJS instellen ---
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));


// --- Nep-data ---
const studenten = [
    { id: 1, name: 'Alice', punt: 88 },
    { id: 2, name: 'Bob', punt: 72 },
    { id: 3, name: 'Charlie', punt: 95 },
    { id: 4, name: 'Diana', punt: 61 },
];


// --- Routes ---
app.get('/', (req, res) => {
    res.send(`
        <h1>EJS Templates Demo</h1>
        <ul>
            <li><a href="/profiel">GET /profiel</a> — EJS template met data</li>
        </ul>
    `);
});

// res.render() rendert een EJS template met data
app.get('/profiel', (req, res) => {
    res.render('profile', {
        name: 'Student',
        friends: ['Alice', 'Bob', 'Charlie'],
    });
});


// --- Server starten ---
app.listen(port, () => {
    console.log(`\nEJS templates demo op http://localhost:${port}`);
    console.log('Templates staan in: views/');
    console.log('\nStop met: Ctrl + C\n');
});
