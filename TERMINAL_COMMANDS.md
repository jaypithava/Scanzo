# 💻 Terminal Commands Cheat Sheet

Quick reference for all commands you need.

## 🚀 Starting Services

### Backend (Terminal 1)
```bash
cd backend
npm run dev
```
✅ Runs on: http://localhost:3000

### Admin Dashboard (Terminal 2)
```bash
cd admin-dashboard
npm run dev
```
✅ Runs on: http://localhost:3001

### Mobile App - iOS (Terminal 3 & 4)
```bash
# Terminal 3
npm start

# Terminal 4
npm run ios
```

### Mobile App - Android (Terminal 3 & 4)
```bash
# Terminal 3
npm start

# Terminal 4
npm run android
```

---

## 🧪 Testing Commands

### Test Backend
```bash
# Health check
curl http://localhost:3000/health

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@scanzo.com","password":"password123"}'

# Get menu
curl http://localhost:3000/api/restaurants/1/menu
```

### Open Admin Dashboard
```bash
# Mac
open http://localhost:3001

# Or just open browser and go to:
# http://localhost:3001
```

---

## 🔧 Installation Commands

### First Time Setup
```bash
# Root (Mobile App)
npm install

# Backend
cd backend
npm install
cd ..

# Admin Dashboard
cd admin-dashboard
npm install
cd ..

# iOS (Mac only)
cd ios
pod install
cd ..
```

---

## 🐛 Troubleshooting Commands

### Check What's Running on Ports
```bash
# Check port 3000 (backend)
lsof -i :3000

# Check port 3001 (admin)
lsof -i :3001

# Check port 8081 (metro bundler)
lsof -i :8081
```

### Kill Process on Port
```bash
# Find PID
lsof -i :3000

# Kill it
kill -9 <PID>

# Or kill all node processes
killall -9 node
```

### Clean Install
```bash
# Mobile App
rm -rf node_modules package-lock.json
npm install

# Backend
cd backend
rm -rf node_modules package-lock.json
npm install
cd ..

# Admin
cd admin-dashboard
rm -rf node_modules package-lock.json
npm install
cd ..
```

### Reset iOS
```bash
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..
```

### Reset Android
```bash
cd android
./gradlew clean
cd ..
```

### Reset Metro Bundler
```bash
# Kill metro
killall -9 node

# Clear cache
npm start -- --reset-cache
```

---

## 📦 Build Commands

### iOS
```bash
# Debug build
npm run ios

# Release build
npm run ios --configuration Release
```

### Android
```bash
# Debug build
npm run android

# Release build
cd android
./gradlew assembleRelease
cd ..
```

---

## 🧹 Cleanup Commands

### Clean Everything
```bash
# Remove all node_modules
rm -rf node_modules
rm -rf backend/node_modules
rm -rf admin-dashboard/node_modules

# Remove iOS build
rm -rf ios/build
rm -rf ios/Pods

# Remove Android build
rm -rf android/build
rm -rf android/app/build

# Remove Metro cache
rm -rf $TMPDIR/metro-*
rm -rf $TMPDIR/haste-*
```

### Fresh Start
```bash
# Clean everything
npm run clean  # if script exists

# Or manually:
rm -rf node_modules package-lock.json
rm -rf ios/Pods ios/Podfile.lock
rm -rf android/build android/app/build

# Reinstall
npm install
cd ios && pod install && cd ..
```

---

## 📊 Useful Commands

### Check Versions
```bash
node --version
npm --version
npx react-native --version
```

### View Logs
```bash
# iOS logs
npx react-native log-ios

# Android logs
npx react-native log-android
```

### Run Tests
```bash
npm test
```

### Lint Code
```bash
npm run lint
```

### Type Check
```bash
npm run type-check
```

---

## 🎯 Quick Workflows

### Start Everything (3 Terminals)
```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd admin-dashboard && npm run dev

# Terminal 3
npm start

# Terminal 4
npm run ios
```

### Stop Everything
```bash
# Press Ctrl+C in each terminal
# Or:
killall -9 node
```

### Restart Backend
```bash
# In backend terminal, press Ctrl+C
# Then:
npm run dev
```

### Restart Metro
```bash
# In metro terminal, press Ctrl+C
# Then:
npm start -- --reset-cache
```

---

## 🔍 Debug Commands

### Check React Native Setup
```bash
npx react-native doctor
```

### Check iOS Setup
```bash
xcodebuild -version
pod --version
```

### Check Android Setup
```bash
java -version
echo $ANDROID_HOME
```

### View Environment
```bash
# Show all environment variables
env

# Show specific variable
echo $ANDROID_HOME
echo $PATH
```

---

## 📱 Device Commands

### List iOS Simulators
```bash
xcrun simctl list devices
```

### List Android Emulators
```bash
emulator -list-avds
```

### Start Android Emulator
```bash
emulator -avd <emulator_name>
```

---

## 🎨 Development Commands

### Watch Mode
```bash
# Backend with auto-restart
cd backend
npm run dev

# Admin with hot reload
cd admin-dashboard
npm run dev
```

### Build for Production
```bash
# Admin dashboard
cd admin-dashboard
npm run build

# Mobile app
npm run ios --configuration Release
npm run android --variant=release
```

---

## 💾 Git Commands (If using Git)

```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Create .gitignore
echo "node_modules/" >> .gitignore
echo ".env" >> .gitignore
```

---

## 🆘 Emergency Commands

### Everything is Broken
```bash
# Nuclear option - clean everything
rm -rf node_modules package-lock.json
rm -rf backend/node_modules backend/package-lock.json
rm -rf admin-dashboard/node_modules admin-dashboard/package-lock.json
rm -rf ios/Pods ios/Podfile.lock ios/build
rm -rf android/build android/app/build
rm -rf $TMPDIR/metro-* $TMPDIR/haste-*

# Reinstall everything
npm install
cd backend && npm install && cd ..
cd admin-dashboard && npm install && cd ..
cd ios && pod install && cd ..
```

### Port is Stuck
```bash
# Kill everything on common ports
lsof -ti:3000 | xargs kill -9
lsof -ti:3001 | xargs kill -9
lsof -ti:8081 | xargs kill -9
```

---

## ✅ Copy-Paste Ready Commands

### Quick Start (Copy All)
```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Admin
cd admin-dashboard && npm run dev

# Terminal 3 - Metro
npm start

# Terminal 4 - iOS
npm run ios
```

### Quick Test (Copy All)
```bash
curl http://localhost:3000/health
open http://localhost:3001
```

---

**Save this file for quick reference!** 📌
