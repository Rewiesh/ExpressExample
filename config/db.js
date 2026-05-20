// ============================================================
// Database configuratie — MySQL2
// ============================================================
// Gebruik: import { db } from './config/db.js';
//
// Vereisten:
//   - MySQL server draait
//   - Database en tabel bestaan
//   - .env bevat de juiste credentials

import mysql from 'mysql2/promise';

export const db = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'express_demo',
    port: process.env.DB_PORT || 3306,
});
