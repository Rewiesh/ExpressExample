// ============================================================
// Error Middleware
// ============================================================
// Dit vangt fouten op die in routes worden gegooid.
// Heeft 4 parameters: (err, req, res, next)

export function errorHandler(err, req, res, next) {
    console.error('FOUT:', err.message);
    res.status(500).json({ error: err.message });
}
