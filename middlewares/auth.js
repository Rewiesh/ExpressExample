// ============================================================
// Authentication Middleware
// ============================================================
// Controleert of de gebruiker een geldig JWT token heeft.

import jwt from 'jsonwebtoken';

export function authCheck(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ error: 'Niet ingelogd.' });
    }

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret');
        res.locals.user = req.user;
        next();
    } catch {
        res.clearCookie('token');
        return res.status(401).json({ error: 'Ongeldig token.' });
    }
}
