## Booknest

Fullstack skolprojekt med **Node/Express + TypeScript**, där frontend serveras som statiska filer och backenden exponerar ett REST-API.

### Tech
- **Backend**: Express, TypeScript (`tsx watch`), MySQL (`mysql2`), MongoDB/Mongoose (reviews)
- **Frontend**: TypeScript som kompileras till `public/dist/*.js` och används av HTML-sidor i `public/html/`

### Förutsättningar
- Node.js + npm
- MySQL (för `/api/books`, auth, m.m.)
- (Valfritt) MongoDB (för reviews). Servern startar även utan MongoDB, men review-funktioner funkar inte.

> Tips (enklast för demo): kör databaser med Docker Compose.

## Kom igång

### 1) Installera dependencies
```bash
npm install
```

### 1.5) Starta databaser (rekommenderat)
Om du har Docker installerat kan du starta MySQL + MongoDB med ett kommando:
```bash
npm run db:up
```

### 2) Skapa `.env`
Kopiera `.env.example` till `.env` och fyll i värden:
```bash
cp .env.example .env
```

Minst dessa behöver vara satta för att API ska fungera:
- `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
- `DB_PORT` (om du kör Docker Compose enligt denna README)
- `JWT_SECRET`

### 3) Bygg frontend-skripten (krävs för att UI ska fungera)
HTML-sidorna refererar till `/dist/main.js` och `/dist/welcome.js`. Bygg dem så de hamnar i `public/dist/`:
```bash
npm run build:frontend
```

### 4) Starta dev-servern
```bash
npm run dev
```

Öppna sedan `http://localhost:3000`.

## Vanliga fel

### `GET /dist/main.js 404`
Du har inte byggt frontend-skripten. Kör:
```bash
npm run build:frontend
```

### MySQL `Access denied for user 'root'@'localhost' (using password: NO)`
Du saknar `DB_PASSWORD` (eller DB_USER/DB_NAME) i `.env`, eller så kör du fel användare/lösen.

### MongoDB saknas
Servern kan logga t.ex. “MongoDB connection string is missing…”. Det är ok om du inte använder reviews, annars sätt `MONGO_URI` i `.env`.

### Docker: nollställ databasen
Om du vill börja om från tom DB (tar bort volymer):
```bash
docker compose down -v
docker compose up -d
```

