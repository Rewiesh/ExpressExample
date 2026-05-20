// ============================================================
// DEMO 09 — File Uploads (Multer)
// ============================================================
// Uitvoeren: node demos/09-file-uploads.js
// Daarna open je browser op: http://localhost:3000
//
// Multer is een package voor het verwerken van file uploads.
// Belangrijk:
//   - Formulier moet enctype="multipart/form-data" hebben
//   - Valideer bestandstype en grootte
//   - Gebruik unieke bestandsnamen
//   - Sla het pad op in de database, niet het bestand zelf

import express from 'express';
import multer from 'multer';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;


// --- EJS instellen ---
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));


// --- Uploads map beschikbaar maken ---
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));


// --- Multer configuratie ---
const storage = multer.diskStorage({
    destination: path.join(__dirname, '..', 'uploads'),
    filename: (req, file, cb) => {
        // Unieke bestandsnaam: timestamp + originele naam
        cb(null, Date.now() + '-' + file.originalname);
    },
});

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // Max 5 MB
});


// --- Routes ---

// Upload formulier tonen
app.get('/', (req, res) => {
    res.render('upload', { message: null, url: null });
});

// Upload verwerken
app.post('/upload', upload.single('file'), (req, res) => {
    if (!req.file) {
        return res.render('upload', { message: 'Geen bestand gekozen.', url: null });
    }

    res.render('upload', {
        message: 'Upload geslaagd!',
        url: `/uploads/${req.file.filename}`,
    });
});

// Geüpload bestand bekijken
app.get('/uploads/:id', (req, res) => {
    const filePath = path.resolve(__dirname, '..', 'uploads', req.params.id);
    res.sendFile(filePath, (err) => {
        if (err) {
            res.status(404).send('Bestand niet gevonden');
        }
    });
});


// --- Server starten ---
app.listen(port, () => {
    console.log(`\nFile uploads demo op http://localhost:${port}`);
    console.log('Uploads worden opgeslagen in: uploads/');
    console.log('\nStop met: Ctrl + C\n');
});
