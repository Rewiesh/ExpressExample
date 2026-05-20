// ============================================================
// DEMO 03 — Routing
// ============================================================
// Uitvoeren: node demos/03-routing.js
// Daarna open je browser op: http://localhost:3000
//
// Routing = welke code draait voor welk verzoek.
// Een route is gebaseerd op: HTTP methode + pad.

import express from 'express';

const app = express();
const port = 3000;

// JSON body parsing inschakelen (nodig voor POST/PUT)
app.use(express.json());


// ========================
//  Nep-database
// ========================
const users = [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' },
    { id: 3, name: 'Charlie', email: 'charlie@example.com' },
];


// --- 1. GET — Alle gebruikers ophalen ---
app.get('/users', (req, res) => {
    res.json(users);
});


// --- 2. GET met route parameter (:id) ---
// URL: /users/1, /users/2, etc.
app.get('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({ error: 'Niet gevonden' });
    }

    res.json(user);
});


// --- 3. GET met query parameters ---
// URL: /search?name=ali
app.get('/search', (req, res) => {
    const { name } = req.query;

    if (!name) {
        return res.json({ tip: 'Gebruik ?name=... om te zoeken' });
    }

    const results = users.filter(u =>
        u.name.toLowerCase().includes(name.toLowerCase())
    );
    res.json(results);
});


// --- 4. POST — Nieuwe gebruiker aanmaken ---
// Test met: curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d '{"name":"Dave","email":"dave@example.com"}'
app.post('/users', (req, res) => {
    const { name, email } = req.body;
    const newUser = { id: users.length + 1, name, email };
    users.push(newUser);
    res.status(201).json({ message: 'Aangemaakt', user: newUser });
});


// --- 5. PUT — Gebruiker bijwerken ---
app.put('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({ error: 'Niet gevonden' });
    }

    const { name, email } = req.body;
    if (name) user.name = name;
    if (email) user.email = email;

    res.json({ message: 'Bijgewerkt', user });
});


// --- 6. DELETE — Gebruiker verwijderen ---
app.delete('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Niet gevonden' });
    }

    users.splice(index, 1);
    res.json({ message: `Gebruiker ${id} verwijderd` });
});


// --- 7. Homepagina met overzicht ---
app.get('/', (req, res) => {
    res.send(`
        <h1>Routing Demo</h1>
        <ul>
            <li><a href="/users">GET /users</a> — alle gebruikers</li>
            <li><a href="/users/1">GET /users/1</a> — route parameter</li>
            <li><a href="/users/99">GET /users/99</a> — niet gevonden (404)</li>
            <li><a href="/search?name=ali">GET /search?name=ali</a> — query parameter</li>
        </ul>
        <p>POST, PUT, DELETE kun je testen met Postman of curl.</p>
    `);
});


// --- Server starten ---
app.listen(port, () => {
    console.log(`\nRouting demo op http://localhost:${port}`);
    console.log('Routes:');
    console.log('  GET    /users        → alle gebruikers');
    console.log('  GET    /users/:id    → gebruiker op ID (route param)');
    console.log('  GET    /search?name= → zoeken (query param)');
    console.log('  POST   /users        → nieuwe gebruiker');
    console.log('  PUT    /users/:id    → gebruiker bijwerken');
    console.log('  DELETE /users/:id    → gebruiker verwijderen');
    console.log('\nStop met: Ctrl + C\n');
});
