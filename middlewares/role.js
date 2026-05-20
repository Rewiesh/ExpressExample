// ============================================================
// Authorization Middleware — Role Check
// ============================================================
// Controleert of de ingelogde gebruiker de juiste rol heeft.

export function roleCheck(role) {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ error: 'Niet ingelogd.' });
        }

        if (req.user.role !== role) {
            return res.status(403).json({ error: 'Geen toegang. Vereiste rol: ' + role });
        }

        next();
    };
}
