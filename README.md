# CareerAI — Intelligence Platform

A full-stack, production-ready AI Career Intelligence Platform built with React, Node.js, Express, MongoDB, and OpenAI.

---

## Features

- **Resume Analyzer** — Upload PDF, extract skills, get ATS score + AI suggestions
- **Skill Gap Analyzer** — Compare your skills to any job description
- **Job Tracker** — Full CRUD with status pipeline and timeline
- **Dashboard** — Radar, line, and pie charts with live data
- **AI Suggestions Engine** — GPT-4o-mini powered career coaching (mock fallback included)
- **JWT Auth** — Secure register/login with token persistence

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS, Recharts, React Router v6 |
| Backend | Node.js, Express 4, Multer, pdf-parse |
| Database | MongoDB (Mongoose) |
| Auth | JWT (jsonwebtoken + bcryptjs) |
| AI | OpenAI GPT-4o-mini (mock fallback if no key) |

---

## Quick Start

### Prerequisites
- Node.js >= 18
- MongoDB Atlas account (or local MongoDB)
- OpenAI API key (optional — works without it)

### 1. Clone and install

```bash
git clone <your-repo-url>
cd career-ai

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure environment variables

**Backend** (`backend/.env`):
```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/career-ai
JWT_SECRET=change_this_to_a_long_random_string
JWT_EXPIRES_IN=7d
OPENAI_API_KEY=sk-...        # Optional
CLIENT_URL=http://localhost:5173
```

**Frontend** (`frontend/.env`):
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Create uploads directory

```bash
mkdir backend/uploads
```

### 4. Run development servers

```bash
# Terminal 1 — Backend
cd backend
npm run dev

# Terminal 2 — Frontend
cd frontend
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Project Structure

```
career-ai/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Register, login, me
│   │   ├── resumeController.js   # Upload + analyze
│   │   ├── skillGapController.js # JD vs skills comparison
│   │   ├── jobController.js      # CRUD for applications
│   │   └── dashboardController.js# Aggregated stats + AI
│   ├── middleware/
│   │   └── authMiddleware.js     # JWT protect middleware
│   ├── models/
│   │   ├── User.js               # name, email, password(hashed)
│   │   ├── Resume.js             # skills, score, missingSkills
│   │   └── Job.js                # company, role, status, date
│   ├── routes/
│   │   ├── auth.js
│   │   ├── resume.js             # Multer file upload
│   │   ├── skillGap.js
│   │   ├── jobs.js
│   │   └── dashboard.js
│   ├── services/
│   │   ├── aiService.js          # OpenAI + mock fallback
│   │   └── resumeParser.js       # pdf-parse wrapper
│   ├── uploads/                  # Temp PDF storage (auto-cleaned)
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Layout.jsx         # Sidebar + routing wrapper
    │   │   └── UI.jsx             # Spinner, MetricCard, Modal, etc.
    │   ├── context/
    │   │   └── AuthContext.jsx    # JWT auth state + helpers
    │   ├── pages/
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   ├── DashboardPage.jsx  # Charts + metrics
    │   │   ├── ResumeUploadPage.jsx
    │   │   ├── SkillGapPage.jsx
    │   │   ├── JobTrackerPage.jsx
    │   │   └── SuggestionsPage.jsx
    │   ├── services/
    │   │   └── api.js             # Axios instance + all API calls
    │   ├── App.jsx                # Routes + auth guards
    │   ├── main.jsx
    │   └── index.css              # Tailwind + CSS variables
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── .env.example
```

---

## API Reference

### Auth
| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | `{name, email, password}` | Create account |
| POST | `/api/auth/login` | `{email, password}` | Sign in → JWT |
| GET | `/api/auth/me` | — | Get current user |

### Resume
| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/resume/upload` | `multipart: resume` | Upload + analyze PDF |
| GET | `/api/resume/latest` | — | Most recent resume |
| GET | `/api/resume/:userId` | — | All resumes for user |

### Skill Gap
| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/skill-gap/analyze` | `{jobDescription, skills?}` | Gap analysis |

### Jobs
| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/jobs` | `{company, role, status, date}` | Create |
| GET | `/api/jobs` | `?status=Interview` | List with filter |
| PUT | `/api/jobs/:id` | `{...fields}` | Update |
| DELETE | `/api/jobs/:id` | — | Delete |

### Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard` | Stats + AI suggestions |

---

## Deployment

### Backend — Render / Railway

1. Push to GitHub
2. Connect repo in Render → New Web Service
3. Build command: `npm install`
4. Start command: `node server.js`
5. Add environment variables from `.env.example`
6. Set `CLIENT_URL` to your Vercel frontend URL

### Frontend — Vercel

1. Import repo in Vercel
2. Framework preset: **Vite**
3. Root directory: `frontend`
4. Add environment variable: `VITE_API_URL=https://your-render-url.onrender.com/api`
5. Deploy

### MongoDB Atlas

1. Create free cluster at [cloud.mongodb.com](https://cloud.mongodb.com)
2. Create database user
3. Whitelist `0.0.0.0/0` for IP access (or Render/Railway static IP)
4. Copy connection string → `MONGO_URI` in backend env

---

## Environment Variables Reference

### Backend
| Variable | Required | Description |
|----------|----------|-------------|
| `MONGO_URI` | ✅ | MongoDB Atlas connection string |
| `JWT_SECRET` | ✅ | Long random string (min 32 chars) |
| `PORT` | ❌ | Default: 5000 |
| `JWT_EXPIRES_IN` | ❌ | Default: 7d |
| `OPENAI_API_KEY` | ❌ | If absent, mock AI is used |
| `CLIENT_URL` | ❌ | CORS origin, default: localhost:5173 |

### Frontend
| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_URL` | ✅ | Backend API base URL |

---

## License

MIT
