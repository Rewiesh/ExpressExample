// ============================================================
// DEMO 07 — Database Integratie (MySQL)
// ============================================================
// Uitvoeren: node demos/07-database.js
// Daarna open je browser op: http://localhost:3000
//
// VEREISTEN:
//   - MySQL server draait
//   - Database 'express_demo' bestaat
//   - Tabel 'users' bestaat (zie SQL hieronder)
//   - .env bestand met database credentials
//
// SQL om de tabel aan te maken:
//   CREATE DATABASE IF NOT EXISTS express_demo;
//   USE express_demo;
//   CREATE TABLE users (
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       name VARCHAR(100) NOT NULL,
//       email VARCHAR(100) NOT NULL UNIQUE
//   );
//   INSERT INTO users (name, email) VALUES
//       ('Alice', 'alice@example.com'),
//       ('Bob', 'bob@example.com');

import 'dotenv/config';
import express from 'express';
import mysql from 'mysql2/promise';

const app = express();
const port = 3000;

app.use(express.json());


// --- Database connectie ---
const db = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'express_demo',
    port: process.env.DB_PORT || 3306,
});


// --- CRUD Routes ---

// READ — Alle gebruikers ophalen
app.get('/users', async (req, res, next) => {
    try {
        const [rows] = await db.query('SELECT id, name, email FROM users');
        res.json(rows);
    } catch (err) {
        next(err);
    }
});

// READ — Eén gebruiker ophalen
app.get('/users/:id', async (req, res, next) => {
    try {
        const [rows] = await db.query(
            'SELECT id, name, email FROM users WHERE id = ?',
            [req.params.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ error: 'Niet gevonden' });
        }

        res.json(rows[0]);
    } catch (err) {
        next(err);
    }
});

// CREATE — Nieuwe gebruiker
app.post('/users', async (req, res, next) => {
    try {
        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).json({ error: 'Naam en email zijn verplicht.' });
        }

        const [result] = await db.query(
            'INSERT INTO users (name, email) VALUES (?, ?)',
            [name, email]
        );

        res.status(201).json({ message: 'Aangemaakt', id: result.insertId });
    } catch (err) {
        next(err);
    }
});

// UPDATE — Gebruiker bijwerken
app.put('/users/:id', async (req, res, next) => {
    try {
        const { name, email } = req.body;

        await db.query(
            'UPDATE users SET name = ?, email = ? WHERE id = ?',
            [name, email, req.params.id]
        );

        res.json({ message: 'Bijgewerkt' });
    } catch (err) {
        next(err);
    }
});

// DELETE — Gebruiker verwijderen
app.delete('/users/:id', async (req, res, next) => {
    try {
        await db.query('DELETE FROM users WHERE id = ?', [req.params.id]);
        res.json({ message: 'Verwijderd' });
    } catch (err) {
        next(err);
    }
});


// --- Overzicht ---
app.get('/', (req, res) => {
    res.send(`
        <h1>Database Demo (MySQL)</h1>
        <p><strong>Let op:</strong> Deze demo vereist een draaiende MySQL server.</p>
        <ul>
            <li><a href="/users">GET /users</a> — alle gebruikers</li>
            <li><a href="/users/1">GET /users/1</a> — gebruiker op ID</li>
            <li>POST /users — nieuwe gebruiker (Postman)</li>
            <li>PUT /users/1 — gebruiker bijwerken (Postman)</li>
            <li>DELETE /users/1 — gebruiker verwijderen (Postman)</li>
        </ul>
    `);
});


// --- Error middleware ---
app.use((err, req, res, next) => {
    console.error('DB FOUT:', err.message);
    res.status(500).json({ error: err.message });
});


// --- Server starten ---
app.listen(port, () => {
    console.log(`\nDatabase demo op http://localhost:${port}`);
    console.log('Zorg dat MySQL draait en de .env correct is ingesteld.');
    console.log('\nStop met: Ctrl + C\n');
});
