# GCDP - Global Curriculum Design Platform

## 🎯 Project Status: **MVP Ready**

This folder contains the complete **Global Curriculum Design Platform (GCDP)** - a Progressive Web App with Android wrapper for managing and sharing educational curricula.

---

## 📁 What's Inside

```
gcdp/
├── frontend/           # React + TypeScript PWA
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── screens/        # Page screens
│   │   ├── contexts/       # Auth state (Zustand)
│   │   ├── services/       # API client (Axios)
│   │   └── styles/         # Tailwind CSS
│   ├── public/             # Assets & manifest
│   └── package.json
│
├── backend/            # Node.js + Express API
│   ├── src/
│   │   ├── routes/         # API endpoints
│   │   ├── middleware/     # Auth & errors
│   │   ├── config/         # Database & env
│   │   └── utils/          # Helpers & logger
│   └── package.json
│
├── android-app/        # Android WebView wrapper
│   └── app/src/main/
│       ├── java/com/gcdp/app/
│       ├── res/              # Resources & themes
│       └── AndroidManifest.xml
│
├── docker-compose.yml  # Full stack orchestration
├── README.md           # Full documentation
├── QUICKSTART.md       # 5-minute setup guide
└── setup.sh            # Automated setup script
```

---

## 🚀 Quick Start (3 Steps)

### 1. Copy Environment File
```bash
cd gcdp
cp .env.example .env
```

### 2. Run Setup Script
```bash
chmod +x setup.sh
./setup.sh
```

### 3. Start Development
```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend  
cd frontend && npm run dev
```

**Open:** http://localhost:5173

**Login:** `admin@gcdp.local` / `admin123`

---

## 📋 MVP Features

✅ User registration & authentication (JWT)  
✅ Role-based access (Superadmin, Researcher, User)  
✅ Curriculum CRUD with categories  
✅ Search & filter functionality  
✅ Comment system with admin approval  
✅ Threaded discussions  
✅ Admin dashboard  
✅ Progressive Web App (installable)  
✅ Android APK wrapper  
✅ Responsive mobile-first design  
✅ Docker deployment ready  

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS |
| State | Zustand, TanStack Query |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL 15 |
| Cache | Redis 7 |
| Auth | JWT (bcrypt passwords) |
| Mobile | Android (Kotlin WebView) |
| Deploy | Docker, Docker Compose |

---

## 📱 Android APK Build

### Using Android Studio
1. Open `android-app/` in Android Studio
2. Build → Build APK
3. Output: `app/build/outputs/apk/release/app-release.apk`

### Command Line
```bash
cd android-app
./gradlew assembleRelease
```

Install: `adb install app/build/outputs/apk/release/app-release.apk`

---

## 🔧 Development

### Backend Commands
```bash
cd backend
npm run dev      # Dev server (nodemon)
npm run build    # Compile TypeScript
npm run start    # Production server
```

### Frontend Commands
```bash
cd frontend
npm run dev      # Vite dev server
npm run build    # Production build
npm run preview  # Preview build
```

### Docker Commands
```bash
docker-compose up -d           # Start all services
docker-compose down            # Stop all
docker-compose logs -f         # View logs
docker-compose restart         # Restart services
```

---

## 📊 Database Schema

**Tables:**
- `users` - User accounts with roles
- `curriculum_categories` - Hierarchical categories
- `curricula` - Curriculum content (JSONB)
- `comments` - Threaded discussions
- `user_access` - Access control
- `activity_logs` - Audit trail

Schema location: `backend/src/config/init.sql`

---

## 🔐 Security Notes

### Development
- Cleartext HTTP enabled for Android
- Default credentials in `.env`
- No rate limiting enforcement

### Production Checklist
- [ ] Change JWT_SECRET to strong random value
- [ ] Enable HTTPS/SSL
- [ ] Remove cleartext traffic allowance
- [ ] Update Android app URL to production
- [ ] Enable rate limiting
- [ ] Set up backup strategy
- [ ] Configure monitoring/alerting

---

## 📞 Support & Documentation

- **Full README:** `README.md`
- **Quick Start:** `QUICKSTART.md`
- **API Docs:** See backend routes in `backend/src/routes/`
- **Database Schema:** `backend/src/config/init.sql`

---

## 👥 Project Team

**Initiator:** Dr. Ibrahim Ishaq  
**Development Team:**  
- 📱 Mobile App Builder  
- 🏗️ Backend Architect  
- 🎨 UI Designer  

**Philosophy:** Designing Competence for Global Learning

---

## 🎯 Next Steps

1. **Test the MVP** - Browse curricula, add comments, test admin features
2. **Customize Branding** - Add logo, update colors in `tailwind.config.js`
3. **Deploy** - Use Docker Compose on VPS or cloud provider
4. **Build APK** - Follow Android build instructions above
5. **Gather Feedback** - Share with stakeholders (NERDC, NUC, etc.)

---

<div align="center">

**🌍 GCDP - Ready for Development!**

*Designing Competence for Global Learning*

</div>
