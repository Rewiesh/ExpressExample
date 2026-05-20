// ============================================================
// DEMO 04 — Middleware
// ============================================================
// Uitvoeren: node demos/04-middleware.js
// Daarna open je browser op: http://localhost:3000
//
// Middleware = functie die draait TUSSEN request en response.
// Middleware kan:
//   - code uitvoeren
//   - req of res aanpassen
//   - het verzoek stoppen
//   - next() aanroepen om door te gaan

import express from 'express';

const app = express();
const port = 3000;


// --- 1. Ingebouwde middleware: express.json() ---
// Leest JSON request bodies en maakt data beschikbaar op req.body
app.use(express.json());


// --- 2. Eigen middleware: Logger ---
// Logt elke request naar de console
function logger(req, res, next) {
    const nu = new Date().toLocaleTimeString('nl-NL');
    console.log(`[${nu}] ${req.method} ${req.path}`);
    next(); // BELANGRIJK: zonder next() stopt het verzoek hier
}

app.use(logger);


// --- 3. Eigen middleware: Request timer ---
// Meet hoe lang een request duurt
function timer(req, res, next) {
    req.startTijd = Date.now();

    // res.on('finish') wordt aangeroepen als de response is verzonden
    res.on('finish', () => {
        const duur = Date.now() - req.startTijd;
        console.log(`  → Response verzonden in ${duur}ms`);
    });

    next();
}

app.use(timer);


// --- 4. Middleware op een specifieke route ---
function checkApiKey(req, res, next) {
    const key = req.headers['x-api-key'];

    if (key !== 'geheim123') {
        return res.status(401).json({ error: 'Ongeldige API key' });
    }

    next();
}

// Alleen /geheim gebruikt deze middleware
app.get('/geheim', checkApiKey, (req, res) => {
    res.json({ bericht: 'Je hebt toegang tot de geheime route!' });
});


// --- 5. Gewone routes ---
app.get('/', (req, res) => {
    res.send(`
        <h1>Middleware Demo</h1>
        <p>Kijk in de terminal — elke request wordt gelogd door de middleware.</p>
        <ul>
            <li><a href="/hallo">GET /hallo</a> — gewone route</li>
            <li><a href="/geheim">GET /geheim</a> — beveiligd met API key (zal 401 geven)</li>
        </ul>
        <p>Test /geheim met curl:</p>
        <code>curl -H "x-api-key: geheim123" http://localhost:3000/geheim</code>
    `);
});

app.get('/hallo', (req, res) => {
    res.json({ bericht: 'Hallo wereld!' });
});


// --- Server starten ---
app.listen(port, () => {
    console.log(`\nMiddleware demo op http://localhost:${port}`);
    console.log('Elke request wordt gelogd door de logger middleware.');
    console.log('\nStop met: Ctrl + C\n');
});
