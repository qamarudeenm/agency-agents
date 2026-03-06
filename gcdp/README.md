# 🌍 Global Curriculum Design Platform (GCDP)

> **Designing Competence for Global Learning**

A comprehensive platform for accessing, sharing, and discussing curricula from educational and professional bodies worldwide.

---

## 📋 Project Overview

**Initiator:** Dr. Ibrahim Ishaq, PhD & M.Ed. (Curriculum Development); B.A.(Ed) (Arabic)

**Purpose:** Create a centralized compendium where researchers, scholars, and educators can access curricula from diverse educational systems including:

- **National Bodies:** NERDC, Federal Ministry of Education
- **Higher Education:** NUC, NCCE, NBTE, NABTEB
- **Faith-Based:** NBAIS (Arabic & Islamic Studies)
- **Professional:** TRCN, PSIN, ASCON, OHCSF

---

## 🏗️ Architecture

### Tech Stack

| Component | Technology |
|-----------|------------|
| **Frontend** | React 18 + TypeScript + Vite |
| **UI Framework** | Tailwind CSS |
| **State Management** | Zustand + TanStack Query |
| **Backend** | Node.js + Express + TypeScript |
| **Database** | PostgreSQL 15 |
| **Cache** | Redis 7 |
| **Mobile** | Android (WebView wrapper) |
| **Deployment** | Docker + Docker Compose |

### System Diagram

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│   PWA/Web   │────▶│  Nginx       │────▶│  API Server │
│   Android   │     │  Reverse Proxy│     │  (Node.js)  │
└─────────────┘     └──────────────┘     └─────────────┘
                                              │
                    ┌─────────────────────────┼─────────────────────────┐
                    ▼                         ▼                         ▼
            ┌───────────────┐         ┌───────────────┐         ┌───────────────┐
            │  PostgreSQL   │         │    Redis      │         │  File Storage │
            │  (Database)   │         │    (Cache)    │         │  (Optional)   │
            └───────────────┘         └───────────────┘         └───────────────┘
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ 
- **Docker** and **Docker Compose**
- **npm** or **yarn**

### Option 1: Docker (Recommended)

```bash
# Navigate to project
cd gcdp

# Copy environment file
cp .env.example .env

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

**Access the application:**
- **Frontend (PWA):** http://localhost:5173
- **Backend API:** http://localhost:3000
- **API Health:** http://localhost:3000/health

### Option 2: Local Development

```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend && npm install

# Install backend dependencies
cd ../backend && npm install

# Start PostgreSQL and Redis (using Docker)
docker-compose up -d postgres redis

# Start backend (in one terminal)
cd backend
npm run dev

# Start frontend (in another terminal)
cd frontend
npm run dev
```

---

## 📱 Features

### MVP (Phase 1)

- ✅ User registration and authentication (JWT)
- ✅ Role-based access control (Superadmin, Researcher, General User)
- ✅ Curriculum browsing by category
- ✅ Search functionality
- ✅ Comment system with admin approval
- ✅ Threaded discussions
- ✅ Admin dashboard
- ✅ Progressive Web App (PWA)
- ✅ Android APK wrapper
- ✅ Responsive design (mobile-first)
- ✅ Docker deployment

### User Roles

| Role | Permissions |
|------|-------------|
| **Superadmin** | Full access - create/edit curricula, approve comments, manage users |
| **Researcher** | Create curricula, comment, browse all |
| **General User** | Browse published curricula, submit comments (pending approval) |

---

## 📁 Project Structure

```
gcdp/
├── frontend/              # React PWA
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── screens/      # Page components
│   │   ├── contexts/     # State management
│   │   ├── services/     # API client
│   │   └── styles/       # CSS/Tailwind
│   ├── Dockerfile
│   └── package.json
│
├── backend/              # Node.js API
│   ├── src/
│   │   ├── routes/       # API routes
│   │   ├── middleware/   # Auth, error handling
│   │   ├── config/       # Database, env
│   │   └── utils/        # Helpers
│   ├── Dockerfile
│   └── package.json
│
├── android-app/          # Android wrapper
│   └── app/
│       └── src/main/
│           ├── java/com/gcdp/app/
│           ├── res/
│           └── AndroidManifest.xml
│
├── docker-compose.yml    # Docker orchestration
└── README.md
```

---

## 🔑 Default Credentials

**Superadmin Account:**
- **Email:** `admin@gcdp.local`
- **Password:** `admin123`

⚠️ **Change these in production!**

---

## 📡 API Endpoints

### Authentication
```
POST   /api/v1/auth/register     - Register new user
POST   /api/v1/auth/login        - Login
POST   /api/v1/auth/logout       - Logout
GET    /api/v1/users/me          - Get current user
```

### Curricula
```
GET    /api/v1/curricula              - List all curricula
GET    /api/v1/curricula/:slug        - Get single curriculum
POST   /api/v1/curricula              - Create curriculum (auth required)
PUT    /api/v1/curricula/:id          - Update curriculum
```

### Comments
```
GET    /api/v1/comments/curriculum/:id     - Get comments
POST   /api/v1/comments/curriculum/:id     - Add comment
POST   /api/v1/comments/:id/reply          - Reply to comment
POST   /api/v1/comments/:id/approve        - Approve comment (admin)
```

### Admin
```
GET    /api/v1/admin/stats            - Dashboard stats
GET    /api/v1/admin/users            - All users
GET    /api/v1/admin/comments/pending - Pending comments
PUT    /api/v1/admin/users/:id/role   - Change user role
```

---

## 🛠️ Development Commands

### Backend
```bash
cd backend
npm run dev      # Development server
npm run build    # Build for production
npm run start    # Start production server
```

### Frontend
```bash
cd frontend
npm run dev      # Development server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Android APK
```bash
cd android-app

# Open in Android Studio
studio .

# Or build via command line
./gradlew assembleRelease

# APK output: app/build/outputs/apk/release/app-release.apk
```

---

## 📦 Deployment

### Production Docker

1. Update `.env` with production values
2. Change JWT secret to a strong random value
3. Enable SSL in nginx
4. Update database credentials

```bash
# Build and start
docker-compose -f docker-compose.prod.yml up -d --build

# View logs
docker-compose logs -f
```

### Environment Variables

```bash
# Database
DB_PASSWORD=your_secure_password

# JWT
JWT_SECRET=your_very_long_and_secure_jwt_secret_here

# API
PORT=3000
API_URL=https://api.yourdomain.com

# Frontend
VITE_API_URL=https://api.yourdomain.com/api/v1
```

---

## 🎨 Design System

### Colors

```css
Primary (Blue):   #0c4a6e (700), #0284c7 (500), #e0f2fe (100)
Accent (Green):   #16a34a (500), #15803d (600), #f0fdf4 (50)
Neutral:          #0f172a (900) - #f8fafc (50)
```

### Typography

- **Primary:** Inter (UI text)
- **Heading:** Merriweather (titles, academic feel)

---

## 📊 Database Schema

### Core Tables

- **users** - User accounts with roles
- **curriculum_categories** - Hierarchical categories
- **curricula** - Main curriculum content
- **comments** - Threaded discussions with approval
- **user_access** - Access control grants
- **activity_logs** - Audit trail

See `backend/src/config/init.sql` for full schema.

---

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

---

## 📝 License

MIT License - Educational and commercial use welcome.

---

## 👥 Credits

**Initiator:** Dr. Ibrahim Ishaq  
**Development:** The Agency AI Team (Mobile App Builder, Backend Architect, UI Designer)  
**Tagline:** Designing Competence for Global Learning

---

## 🚧 Roadmap

### Phase 2 (Post-MVP)
- [ ] Advanced search with filters
- [ ] Curriculum versioning and diff view
- [ ] Export curricula to PDF/Word
- [ ] Email notifications for replies
- [ ] Multi-language support
- [ ] Analytics dashboard
- [ ] Bulk import/export
- [ ] API rate limiting enhancement

---

## 📞 Support

For questions or issues, please contact the development team.

---

<div align="center">

**🌍 GCDP - Global Curriculum Design Platform**

*Designing Competence for Global Learning*

</div>
