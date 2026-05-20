// ============================================================
// Router — /api/users
// ============================================================
// Dit bestand toont hoe je routes kunt opsplitsen met express.Router().

import express from 'express';

const router = express.Router();

// Nep-database (in-memory)
const users = [
    { id: 1, name: 'Alice', email: 'alice@example.com', role: 'admin' },
    { id: 2, name: 'Bob', email: 'bob@example.com', role: 'student' },
    { id: 3, name: 'Charlie', email: 'charlie@example.com', role: 'student' },
];

// GET /api/users — alle gebruikers
router.get('/', (req, res) => {
    const { role } = req.query;

    if (role) {
        const filtered = users.filter(u => u.role === role);
        return res.json(filtered);
    }

    res.json(users);
});

// GET /api/users/:id — gebruiker op ID
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({ error: `Gebruiker met id ${id} niet gevonden.` });
    }

    res.json(user);
});

// POST /api/users — nieuwe gebruiker aanmaken
router.post('/', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: 'Naam en email zijn verplicht.' });
    }

    const newUser = {
        id: users.length + 1,
        name,
        email,
        role: 'student',
    };

    users.push(newUser);
    res.status(201).json({ message: 'Gebruiker aangemaakt', user: newUser });
});

// PUT /api/users/:id — gebruiker bijwerken
router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({ error: `Gebruiker met id ${id} niet gevonden.` });
    }

    const { name, email } = req.body;
    if (name) user.name = name;
    if (email) user.email = email;

    res.json({ message: `Gebruiker ${id} bijgewerkt`, user });
});

// DELETE /api/users/:id — gebruiker verwijderen
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({ error: `Gebruiker met id ${id} niet gevonden.` });
    }

    users.splice(index, 1);
    res.json({ message: `Gebruiker ${id} verwijderd` });
});

export default router;
