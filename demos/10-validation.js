// ============================================================
// DEMO 10 — Data Validatie
// ============================================================
// Uitvoeren: node demos/10-validation.js
// Daarna open je browser op: http://localhost:3000
//
// Validatie moet op 2 plekken:
//   1. Frontend (betere gebruikerservaring)
//   2. Backend (beveiliging en correcte data)
//
// Zelfs als een EJS formulier 'required' of 'minlength' gebruikt,
// MOET de backend opnieuw valideren voordat data wordt opgeslagen.

import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// EJS instellen
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));


// --- Nep-database ---
const users = [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
];


// --- Formulier tonen ---
app.get('/', (req, res) => {
    res.redirect('/users/new');
});

app.get('/users/new', (req, res) => {
    res.render('user-form', { errors: [], values: {} });
});


// --- Formulier verwerken met validatie ---
app.post('/users/new', (req, res) => {
    const name = req.body.name?.trim();
    const email = req.body.email?.trim().toLowerCase();
    const errors = [];

    // Backend validatie
    if (!name || name.length < 2) {
        errors.push('Naam moet minstens 2 tekens bevatten.');
    }

    if (!email || !email.includes('@')) {
        errors.push('Voer een geldig emailadres in.');
    }

    // Controleer of email al bestaat
    if (email && users.some(u => u.email === email)) {
        errors.push('Dit emailadres is al in gebruik.');
    }

    // Als er fouten zijn, toon het formulier opnieuw
    if (errors.length > 0) {
        return res.status(400).render('user-form', {
            errors,
            values: { name, email },
        });
    }

    // Alles OK — opslaan
    const newUser = { id: users.length + 1, name, email };
    users.push(newUser);

    res.redirect('/users');
});


// --- Alle gebruikers tonen ---
app.get('/users', (req, res) => {
    res.send(`
        <h1>Gebruikers</h1>
        <ul>
            ${users.map(u => `<li>${u.name} — ${u.email}</li>`).join('')}
        </ul>
        <p><a href="/users/new">Nieuwe gebruiker toevoegen</a></p>
    `);
});


// --- Server starten ---
app.listen(port, () => {
    console.log(`\nValidatie demo op http://localhost:${port}`);
    console.log('Probeer het formulier in te vullen met ongeldige data.');
    console.log('\nStop met: Ctrl + C\n');
});
