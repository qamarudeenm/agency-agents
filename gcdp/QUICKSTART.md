# GCDP - Quick Start Guide

## 🚀 Get Running in 5 Minutes

### Step 1: Start Docker Services

```bash
cd gcdp

# Copy environment file
cp .env.example .env

# Start database and cache
docker-compose up -d postgres redis
```

### Step 2: Install Dependencies

```bash
# Root
npm install

# Backend
cd backend && npm install

# Frontend
cd ../frontend && npm install
```

### Step 3: Run Development Servers

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### Step 4: Open Your Browser

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3000/health

### Step 5: Login

Use the default superadmin account:
- **Email:** `admin@gcdp.local`
- **Password:** `admin123`

---

## 📱 Install as PWA (Android)

1. Open Chrome on Android
2. Go to http://[your-computer-ip]:5173
3. Tap menu (⋮) → "Add to Home screen"
4. App will install and be available from home screen

---

## 🤖 Build Android APK

### Option A: Android Studio (Recommended)

1. Open `android-app/` in Android Studio
2. Wait for Gradle sync
3. Build → Build Bundle(s) / APK(s) → Build APK(s)
4. APK location: `app/build/outputs/apk/release/app-release.apk`

### Option B: Command Line

```bash
cd android-app

# Linux/Mac
./gradlew assembleRelease

# Windows
gradlew.bat assembleRelease
```

APK output: `app/build/outputs/apk/release/app-release.apk`

**Install on device:**
```bash
adb install app/build/outputs/apk/release/app-release.apk
```

---

## 🐛 Troubleshooting

### Port already in use
```bash
# Check what's using the port
lsof -i :5173
lsof -i :3000

# Kill the process
kill -9 <PID>
```

### Database connection failed
```bash
# Check if PostgreSQL is running
docker-compose ps

# View database logs
docker-compose logs postgres

# Restart database
docker-compose restart postgres
```

### Frontend can't connect to backend
- Ensure backend is running on port 3000
- Check `VITE_API_URL` in frontend `.env` file
- For local development: `VITE_API_URL=http://localhost:3000/api/v1`

---

## 📋 Next Steps

1. **Create Categories:** Superadmin can add curriculum categories
2. **Add Curricula:** Create your first curriculum
3. **Invite Users:** Share registration link
4. **Customize:** Update branding, colors, logo

---

## 📞 Need Help?

Check the main [README.md](./README.md) for full documentation.
