// ============================================================
// DEMO 11 — Authentication & Authorization
// ============================================================
// Uitvoeren: node demos/11-auth.js
// Daarna open je browser op: http://localhost:3000
//
// Authentication = Wie ben je? (inloggen)
// Authorization  = Wat mag je doen? (rechten/rollen)
//
// Deze demo gebruikt:
//   - bcrypt voor wachtwoord hashing
//   - JWT (JSON Web Token) in een httpOnly cookie
//   - Role-based access control

import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import cookieParser from 'cookie-parser';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;
const JWT_SECRET = 'demo-geheime-sleutel';

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

// EJS instellen
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));


// ========================
//  Nep-database met gehashte wachtwoorden
// ========================
const users = [];

// Voeg test-gebruikers toe bij opstarten
async function seedUsers() {
    const adminHash = await bcrypt.hash('admin123', 10);
    const studentHash = await bcrypt.hash('student123', 10);

    users.push(
        { id: 1, name: 'Admin', email: 'admin@example.com', password_hash: adminHash, role: 'admin' },
        { id: 2, name: 'Student', email: 'student@example.com', password_hash: studentHash, role: 'student' },
    );
}


// ========================
//  Middleware: Authentication
// ========================
function authCheck(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        return res.redirect('/login');
    }

    try {
        req.user = jwt.verify(token, JWT_SECRET);
        res.locals.user = req.user;
        next();
    } catch {
        res.clearCookie('token');
        return res.redirect('/login');
    }
}


// ========================
//  Middleware: Authorization (role check)
// ========================
function roleCheck(role) {
    return (req, res, next) => {
        if (!req.user) {
            return res.redirect('/login');
        }

        if (req.user.role !== role) {
            return res.status(403).render('forbidden', { user: req.user });
        }

        next();
    };
}


// ========================
//  Routes
// ========================

// Homepagina
app.get('/', (req, res) => {
    res.send(`
        <h1>Authentication & Authorization Demo</h1>
        <h2>Test accounts:</h2>
        <ul>
            <li><strong>Admin:</strong> admin@example.com / admin123</li>
            <li><strong>Student:</strong> student@example.com / student123</li>
        </ul>
        <p><a href="/login">Inloggen</a></p>
        <p><a href="/dashboard">Dashboard (beveiligd)</a></p>
        <p><a href="/admin/users">Admin panel (alleen admin)</a></p>
    `);
});

// Login pagina
app.get('/login', (req, res) => {
    res.render('login', { error: null });
});

// Login verwerken
app.post('/login', async (req, res) => {
    const email = req.body.email?.trim().toLowerCase();
    const password = req.body.password;

    // Zoek gebruiker
    const user = users.find(u => u.email === email);

    if (!user) {
        return res.status(401).render('login', { error: 'Ongeldig email of wachtwoord.' });
    }

    // Controleer wachtwoord
    const matches = await bcrypt.compare(password, user.password_hash);

    if (!matches) {
        return res.status(401).render('login', { error: 'Ongeldig email of wachtwoord.' });
    }

    // Maak JWT token
    const token = jwt.sign(
        { id: user.id, name: user.name, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: '1h' }
    );

    // Zet token in een httpOnly cookie
    res.cookie('token', token, {
        httpOnly: true,
        sameSite: 'lax',
        maxAge: 1000 * 60 * 60, // 1 uur
    });

    res.redirect('/dashboard');
});

// Uitloggen
app.post('/logout', (req, res) => {
    res.clearCookie('token');
    res.redirect('/login');
});

// Dashboard (alleen als je bent ingelogd)
app.get('/dashboard', authCheck, (req, res) => {
    res.render('dashboard', { user: req.user });
});

// Admin panel (alleen als je admin bent)
app.get('/admin/users', authCheck, roleCheck('admin'), (req, res) => {
    const userList = users.map(u => ({ name: u.name, email: u.email, role: u.role }));
    res.render('admin-users', { user: req.user, users: userList });
});


// ========================
//  Server starten
// ========================
seedUsers().then(() => {
    app.listen(port, () => {
        console.log(`\nAuth demo op http://localhost:${port}`);
        console.log('\nTest accounts:');
        console.log('  Admin:   admin@example.com   / admin123');
        console.log('  Student: student@example.com / student123');
        console.log('\nStop met: Ctrl + C\n');
    });
});
