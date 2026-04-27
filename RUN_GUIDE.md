# 🚀 How to Run Scanzo

Quick guide to get everything running on your Mac.

## ✅ Prerequisites Installed
- ✅ Node.js v24.10.0
- ✅ npm installed

## 🎯 Quick Start (Choose One Path)

### Option 1: Test Backend Only (Fastest - 2 minutes)

```bash
# 1. Go to backend folder
cd backend

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env

# 4. Start server
npm run dev
```

**Test it:** Open browser to `http://localhost:3000/health`
You should see: `{"status":"ok","timestamp":"..."}`

---

### Option 2: Test Admin Dashboard (Fast - 3 minutes)

```bash
# 1. Go to admin folder
cd admin-dashboard

# 2. Install dependencies
npm install

# 3. Start dashboard
npm run dev
```

**Test it:** Open browser to `http://localhost:3001`
You should see the admin dashboard!

---

### Option 3: Test Mobile App (Requires Xcode - 10 minutes)

#### For iOS Simulator:

```bash
# 1. Install iOS dependencies
cd ios
pod install
cd ..

# 2. Start Metro bundler
npm start

# 3. In a NEW terminal, run iOS
npm run ios
```

#### For Android Emulator:

```bash
# 1. Make sure Android Studio is installed
# 2. Start an Android emulator
# 3. Run:
npm run android
```

---

## 🎬 Recommended Testing Order

### Step 1: Backend (2 min)
```bash
# Terminal 1
cd backend
npm install
npm run dev
```
✅ Should see: "🚀 Scanzo Backend running on port 3000"

### Step 2: Admin Dashboard (3 min)
```bash
# Terminal 2 (new terminal)
cd admin-dashboard
npm install
npm run dev
```
✅ Open: http://localhost:3001
✅ Should see: Dashboard with stats and orders

### Step 3: Mobile App (10 min)
```bash
# Terminal 3 (new terminal)
npm start

# Terminal 4 (new terminal)
npm run ios
```
✅ iOS Simulator should open with the app

---

## 🧪 Test the Complete Flow

1. **Backend Running** ✅
   - Visit: http://localhost:3000/health
   - Should return: `{"status":"ok"}`

2. **Admin Dashboard Running** ✅
   - Visit: http://localhost:3001
   - Click through: Dashboard → Orders → Menu → Tables

3. **Mobile App Running** ✅
   - Login with:
     - Email: `demo@scanzo.com`
     - Password: `password123`
   - Click "Scan QR Code"
   - Click "Simulate Scan"
   - Browse menu
   - Add items to cart
   - Go to cart
   - Checkout

---

## 🐛 Common Issues & Fixes

### Issue: "Port 3000 already in use"
```bash
# Find and kill the process
lsof -i :3000
kill -9 <PID>
```

### Issue: "Cannot find module"
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### Issue: iOS build fails
```bash
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..
```

### Issue: Metro bundler issues
```bash
# Reset cache
npm start -- --reset-cache
```

---

## 📱 What to Test

### Backend API
- ✅ Health check: http://localhost:3000/health
- ✅ Login: POST http://localhost:3000/api/auth/login
- ✅ Menu: GET http://localhost:3000/api/restaurants/1/menu

### Admin Dashboard
- ✅ Dashboard page with stats
- ✅ Orders page with order list
- ✅ Menu page with menu items
- ✅ Tables page with table list
- ✅ Analytics page
- ✅ Settings page

### Mobile App
- ✅ Splash screen
- ✅ Login screen
- ✅ Home screen with categories
- ✅ Menu screen with items
- ✅ QR scanner
- ✅ Menu detail page
- ✅ Cart screen
- ✅ Checkout screen
- ✅ Order tracking
- ✅ Profile screen
- ✅ Dark mode toggle

---

## 🎯 Quick Demo Script

**5-Minute Demo:**

1. **Start Backend** (Terminal 1)
   ```bash
   cd backend && npm install && npm run dev
   ```

2. **Start Admin** (Terminal 2)
   ```bash
   cd admin-dashboard && npm install && npm run dev
   ```

3. **Open Admin Dashboard**
   - Browser: http://localhost:3001
   - See dashboard with orders

4. **Start Mobile App** (Terminal 3 & 4)
   ```bash
   npm start
   # New terminal:
   npm run ios
   ```

5. **Test Mobile App**
   - Login: demo@scanzo.com / password123
   - Scan QR → Simulate Scan
   - Browse menu → Add to cart
   - View cart → Checkout

---

## 📊 Expected Results

### Backend Console:
```
🚀 Scanzo Backend running on port 3000
📝 Environment: development
🔗 API: http://localhost:3000/api
```

### Admin Dashboard Console:
```
VITE v6.0.7  ready in 500 ms

➜  Local:   http://localhost:3001/
➜  Network: use --host to expose
```

### Mobile App:
- iOS Simulator opens
- App loads with splash screen
- Login screen appears
- Can navigate through all screens

---

## 🆘 Need Help?

### Check Logs
- Backend: Check Terminal 1
- Admin: Check Terminal 2
- Mobile: Check Terminal 3 & 4

### Common Commands
```bash
# Check what's running on a port
lsof -i :3000

# Kill a process
kill -9 <PID>

# Clean everything
rm -rf node_modules package-lock.json
npm install

# Reset iOS
cd ios && rm -rf Pods && pod install && cd ..

# Reset Android
cd android && ./gradlew clean && cd ..
```

---

## ✅ Success Checklist

- [ ] Backend running on port 3000
- [ ] Admin dashboard accessible at localhost:3001
- [ ] Mobile app opens in simulator
- [ ] Can login to mobile app
- [ ] Can browse menu
- [ ] Can add items to cart
- [ ] Can view orders in admin dashboard

---

**You're all set! Start with the backend, then admin, then mobile app.** 🚀
