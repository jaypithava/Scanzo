# ⚡ Quick Start Guide

Get the Restaurant QR Ordering System running in 5 minutes!

## Prerequisites Check

```bash
# Check Node.js (need 18+)
node --version

# Check npm
npm --version

# Check React Native CLI
npx react-native --version
```

## 1-Minute Setup

### Step 1: Install Dependencies (2 min)
```bash
# Mobile app
npm install

# iOS only
cd ios && pod install && cd ..

# Backend
cd backend && npm install && cd ..

# Admin
cd admin-dashboard && npm install && cd ..
```

### Step 2: Start Backend (30 sec)
```bash
cd backend
cp .env.example .env
npm run dev
```

Keep this terminal open. Backend runs on `http://localhost:3000`

### Step 3: Start Admin Dashboard (30 sec)
```bash
# New terminal
cd admin-dashboard
npm run dev
```

Keep this terminal open. Dashboard runs on `http://localhost:3001`

### Step 4: Start Mobile App (2 min)
```bash
# New terminal (in root directory)
npm start

# Then in another terminal:
# For iOS
npm run ios

# For Android
npm run android
```

## Test It Out!

### Mobile App
1. App opens automatically
2. Login with:
   - Email: `demo@example.com`
   - Password: `password123`
3. Click "Scan QR Code"
4. Click "Simulate Scan" button
5. Browse menu and add items to cart!

### Admin Dashboard
1. Open `http://localhost:3001` in browser
2. See dashboard with orders and stats
3. Click through different sections

## Common Issues

### "Port 3000 already in use"
```bash
# Kill the process
lsof -i :3000
kill -9 <PID>
```

### "Cannot find module"
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### iOS build fails
```bash
cd ios
pod deintegrate
pod install
cd ..
```

### Android build fails
```bash
cd android
./gradlew clean
cd ..
```

### Metro bundler issues
```bash
npm start -- --reset-cache
```

## Next Steps

1. **Customize** - See [CUSTOMIZATION_GUIDE.md](CUSTOMIZATION_GUIDE.md)
2. **Deploy** - See [README.md](README.md#deployment)
3. **Learn More** - See [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)

## Need Help?

- 📧 Email: [YOUR_SUPPORT_EMAIL]
- 💬 Discord: [YOUR_DISCORD_INVITE]
- 📚 Full Setup Guide: [SETUP_GUIDE.md](SETUP_GUIDE.md)

---

**You're all set! Happy coding! 🚀**
