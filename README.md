# SafeStep v3.0 — Full-Stack Setup Guide

## Stack
| Layer     | Technology                                   |
|-----------|----------------------------------------------|
| Backend   | Node.js + Express                            |
| Database  | PostgreSQL                                   |
| Sessions  | express-session + connect-pg-simple (Postgres) |
| Auth      | bcryptjs password hashing, httpOnly cookies  |
| Frontend  | Vanilla JS, no frameworks                    |

---

## Project Structure

```
safestep/
├── server/
│   ├── index.js              ← Express app entry point
│   ├── db/
│   │   ├── pool.js           ← Shared pg connection pool
│   │   ├── schema.sql        ← All tables (run once)
│   │   └── init.js           ← npm run db:init
│   ├── middleware/
│   │   └── auth.js           ← requireAuth / requireAdmin guards
│   └── routes/
│       ├── auth.js           ← /api/auth/*
│       ├── progress.js       ← /api/progress/*
│       └── admin.js          ← /api/admin/*
├── public/
│   ├── index.html            ← Employee SPA
│   ├── admin.html            ← Admin dashboard
│   ├── script.js             ← Frontend logic (API-connected)
│   └── style.css             ← Unchanged styles
├── package.json
└── .env.example
```

---

## 1. Prerequisites

- **Node.js** ≥ 18
- **PostgreSQL** ≥ 14 (local install or hosted — Railway, Render, Supabase, etc.)

---

## 2. Database Setup

### Create the database (local)
```bash
psql -U postgres
CREATE DATABASE safestep;
CREATE USER safestep_user WITH PASSWORD 'yourpassword';
GRANT ALL PRIVILEGES ON DATABASE safestep TO safestep_user;
\q
```

### Apply the schema
```bash
psql postgres://safestep_user:yourpassword@localhost:5432/safestep \
     -f server/db/schema.sql
```

---

## 3. Environment Variables

```bash
cp .env.example .env
```

Edit `.env`:
```env
DATABASE_URL=postgres://safestep_user:yourpassword@localhost:5432/safestep
SESSION_SECRET=<run: node -e "console.log(require('crypto').randomBytes(48).toString('hex'))">
PORT=3000
NODE_ENV=development

ADMIN_EMAIL=admin@yourcompany.com
ADMIN_PASSWORD=ChooseAStrongPassword!
ADMIN_NAME=Administrator
```

---

## 4. Install & Run

```bash
npm install

# Create admin account (run once after schema is applied)
npm run db:init

# Development (auto-restart on file changes)
npm run dev

# Production
npm start
```

App is available at **http://localhost:3000**
Admin dashboard at **http://localhost:3000/admin**

---

## 5. API Reference

### Auth
| Method | Endpoint              | Body                                          | Description        |
|--------|-----------------------|-----------------------------------------------|--------------------|
| POST   | /api/auth/register    | full_name, employee_id, email, password, department? | Register        |
| POST   | /api/auth/login       | email, password                               | Login              |
| POST   | /api/auth/logout      | —                                             | Logout             |
| GET    | /api/auth/me          | —                                             | Session user + progress |

### Progress
| Method | Endpoint                              | Description                        |
|--------|---------------------------------------|------------------------------------|
| GET    | /api/progress                         | All module progress for current user |
| POST   | /api/progress/attempt                 | Submit quiz result                 |
| GET    | /api/progress/certificate/:moduleCode | Get certificate data               |

### Admin (requires admin role)
| Method | Endpoint                  | Description                   |
|--------|---------------------------|-------------------------------|
| GET    | /api/admin/stats          | Aggregate stats + recent activity |
| GET    | /api/admin/employees      | All employees with summary    |
| GET    | /api/admin/employees/:id  | Full detail for one employee  |
| PATCH  | /api/admin/employees/:id  | Update department             |
| DELETE | /api/admin/employees/:id  | Remove employee               |

---

## 6. Deploying to Production

### Environment
- Set `NODE_ENV=production` in your hosting env vars
- Set `SESSION_SECRET` to a long random string (never commit this)
- Cookies will automatically become `secure: true` in production

### Recommended Hosts
| Service  | PostgreSQL | Node.js | Free Tier |
|----------|-----------|---------|-----------|
| Railway  | ✅        | ✅      | ✅        |
| Render   | ✅        | ✅      | ✅        |
| Fly.io   | ✅        | ✅      | ✅        |

### Railway (fastest setup)
```bash
npm install -g @railway/cli
railway login
railway init
railway add postgresql
railway up
```
Set env vars in the Railway dashboard. Run the schema via the Railway Postgres console.

---

## 7. Adding New Modules

1. Insert into the `modules` table:
   ```sql
   INSERT INTO modules (code, title, description, duration_m, sort_order)
   VALUES ('MOD02', 'Μέσα Ατομικής Προστασίας', '...', 20, 2);
   ```
2. Add the module card HTML to `public/index.html`
3. Add module content and quiz data in `public/script.js`
4. Call `API.attempt('MOD02', pct, answers)` when the quiz finishes

---

## 8. Security Notes

- Passwords hashed with **bcrypt** (cost factor 12)
- Sessions stored in **PostgreSQL** — survive server restarts
- Session cookie is **httpOnly** (JS can't read it) and **SameSite: lax**
- All admin endpoints double-check `role === 'admin'` server-side
- SQL uses **parameterised queries** throughout — no SQL injection risk
- Rate limiting not included — add `express-rate-limit` for production
