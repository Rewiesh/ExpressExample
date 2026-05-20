# Express.js Demo Project — Programming Fundamentals

## Vereisten
- [Node.js](https://nodejs.org) v18 of hoger
- npm (meegeleverd met Node.js)
- MySQL (alleen voor demo 07)

---

## Installatie

```bash
# 1. Packages installeren
npm install

# 2. .env bestand aanmaken
# Kopieer .env.example naar .env en pas de waarden aan
```

---

## De app starten

```bash
# Eenmalig starten
npm run start

# Met automatisch herstarten bij wijzigingen (ontwikkeling)
npm run dev

# Of direct met node
node server.js
```

---

## Demo bestanden

Elk bestand staat op zichzelf en kan direct worden uitgevoerd:

```bash
node demos/01-basic-app.js        # Eenvoudigste Express server
node demos/02-static-files.js     # Statische bestanden serveren
node demos/03-routing.js          # Routes, params, query
node demos/04-middleware.js       # Middleware concept
node demos/05-status-codes.js     # HTTP status codes
node demos/06-error-handling.js   # Foutafhandeling
node demos/07-database.js         # MySQL CRUD (vereist MySQL)
node demos/08-ejs-templates.js    # EJS template engine
node demos/09-file-uploads.js     # Bestanden uploaden (Multer)
node demos/10-validation.js       # Data validatie
node demos/11-auth.js             # Authentication & Authorization
```

---

## Projectstructuur

```
ExpressExample/
├── .env.example              ← veilig sjabloon (WEL in Git)
├── .gitignore
├── package.json
├── server.js                 ← startpunt (volledige app)
├── config/
│   └── db.js                 ← database connectie (MySQL)
├── middlewares/
│   ├── auth.js               ← authentication middleware
│   ├── error.js              ← error handling middleware
│   └── role.js               ← authorization middleware
├── routes/
│   └── users.js              ← voorbeeld router
├── views/
│   ├── admin-users.ejs       ← admin panel
│   ├── dashboard.ejs         ← beveiligd dashboard
│   ├── forbidden.ejs         ← 403 pagina
│   ├── login.ejs             ← login formulier
│   ├── profile.ejs           ← profiel template
│   ├── upload.ejs            ← upload formulier
│   └── user-form.ejs         ← gebruiker aanmaken
├── public/
│   ├── style.css             ← statisch CSS bestand
│   └── script.js             ← statisch JS bestand
├── uploads/                  ← geüploade bestanden
└── demos/
    ├── 01-basic-app.js       ← eenvoudigste server
    ├── 02-static-files.js    ← express.static()
    ├── 03-routing.js         ← GET, POST, PUT, DELETE
    ├── 04-middleware.js      ← eigen middleware
    ├── 05-status-codes.js    ← HTTP status codes
    ├── 06-error-handling.js  ← foutafhandeling
    ├── 07-database.js        ← MySQL CRUD
    ├── 08-ejs-templates.js   ← EJS views
    ├── 09-file-uploads.js    ← Multer uploads
    ├── 10-validation.js      ← input validatie
    └── 11-auth.js            ← JWT login + rollen
```

---

## Database setup (alleen voor demo 07)

```sql
CREATE DATABASE IF NOT EXISTS express_demo;
USE express_demo;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE
);

INSERT INTO users (name, email) VALUES
    ('Alice', 'alice@example.com'),
    ('Bob', 'bob@example.com');
```

---

## Onderwerpen per demo

| # | Onderwerp | Kernpunten |
|---|-----------|-----------|
| 01 | Basic App | `express()`, `app.get()`, `app.listen()` |
| 02 | Static Files | `express.static()`, public map |
| 03 | Routing | HTTP methoden, `:id` params, `?query` params |
| 04 | Middleware | `next()`, eigen middleware, `express.json()` |
| 05 | Status Codes | 200, 201, 400, 401, 403, 404, 500 |
| 06 | Error Handling | error middleware, `next(err)`, 4 parameters |
| 07 | Database | MySQL, CRUD, parameterized queries |
| 08 | EJS Templates | `res.render()`, `<%= %>`, loops |
| 09 | File Uploads | Multer, `enctype`, opslag configuratie |
| 10 | Validation | backend validatie, foutmeldingen terug naar form |
| 11 | Auth | bcrypt, JWT, cookies, rollen, authCheck |
