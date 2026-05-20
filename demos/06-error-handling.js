// ============================================================
// DEMO 06 — Error Handling
// ============================================================
// Uitvoeren: node demos/06-error-handling.js
// Daarna open je browser op: http://localhost:3000
//
// Fouten mogen de app niet laten crashen zonder duidelijke response.
// Error middleware heeft 4 parameters: (err, req, res, next)
// Error middleware staat ALTIJD als LAATSTE.

import express from 'express';

const app = express();
const port = 3000;


// --- 1. Route die een fout gooit ---
app.get('/crash', (req, res) => {
    throw new Error('Oeps, er ging iets mis!');
});


// --- 2. Async route met try/catch en next(err) ---
app.get('/async-error', async (req, res, next) => {
    try {
        // Simuleer een async operatie die faalt
        await new Promise((_, reject) => {
            setTimeout(() => reject(new Error('Database verbinding mislukt')), 100);
        });
    } catch (err) {
        next(err); // BELANGRIJK: geef de fout door aan error middleware
    }
});


// --- 3. Route die controleert of iets bestaat ---
app.get('/users/:id', (req, res, next) => {
    const id = parseInt(req.params.id);
    const users = [{ id: 1, name: 'Alice' }];
    const user = users.find(u => u.id === id);

    if (!user) {
        // Maak een fout met een custom status code
        const err = new Error(`Gebruiker ${id} niet gevonden`);
        err.statusCode = 404;
        return next(err);
    }

    res.json(user);
});


// --- 4. Overzicht ---
app.get('/', (req, res) => {
    res.send(`
        <h1>Error Handling Demo</h1>
        <ul>
            <li><a href="/crash">GET /crash</a> — throw Error (synchrone fout)</li>
            <li><a href="/async-error">GET /async-error</a> — async fout met next(err)</li>
            <li><a href="/users/1">GET /users/1</a> — bestaande gebruiker (OK)</li>
            <li><a href="/users/99">GET /users/99</a> — niet gevonden (404 via next(err))</li>
        </ul>
        <p>Bekijk de terminal voor de error logs.</p>
    `);
});


// --- 5. Error middleware (ALTIJD LAATST) ---
function errorHandler(err, req, res, next) {
    // Log de fout naar de terminal
    console.error('FOUT:', err.message);

    // Gebruik een custom status code als die is ingesteld
    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        error: err.message,
        status: statusCode,
    });
}

app.use(errorHandler);


// --- Server starten ---
app.listen(port, () => {
    console.log(`\nError handling demo op http://localhost:${port}`);
    console.log('Bekijk de terminal voor error logs.');
    console.log('\nStop met: Ctrl + C\n');
});
