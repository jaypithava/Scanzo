# 📖 Restaurant QR Ordering System - Setup Guide

Complete step-by-step guide to get the Restaurant QR Ordering System running on your machine.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Environment Setup](#environment-setup)
3. [Mobile App Setup](#mobile-app-setup)
4. [Backend Setup](#backend-setup)
5. [Admin Dashboard Setup](#admin-dashboard-setup)
6. [Troubleshooting](#troubleshooting)

## Prerequisites

### Required Software

#### 1. Node.js and npm
```bash
# Check if installed
node --version  # Should be 18.0.0 or higher
npm --version   # Should be 9.0.0 or higher

# Install from https://nodejs.org/
```

#### 2. React Native CLI
```bash
npm install -g react-native-cli
```

#### 3. iOS Development (Mac only)
- **Xcode 14+** from App Store
- **CocoaPods:**
```bash
sudo gem install cocoapods
```

#### 4. Android Development
- **Android Studio** from https://developer.android.com/studio
- **JDK 11+:**
```bash
# Mac (using Homebrew)
brew install openjdk@11

# Windows - Download from Oracle
```

### Environment Variables

#### Android SDK
Add to `~/.bash_profile` or `~/.zshrc`:
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

## Environment Setup

### 1. Clone or Extract Project
```bash
cd /path/to/restaurant-qr-ordering
```

### 2. Install Dependencies
```bash
# Root directory (Mobile App)
npm install

# Backend
cd backend
npm install
cd ..

# Admin Dashboard
cd admin-dashboard
npm install
cd ..
```

## Mobile App Setup

### iOS Setup

#### 1. Install Pods
```bash
cd ios
pod install
cd ..
```

#### 2. Configure Signing
- Open `ios/RestaurantQROrdering.xcworkspace` in Xcode (or the iOS workspace file)
- Select project in navigator
- Go to "Signing & Capabilities"
- Select your Team
- Change Bundle Identifier if needed

#### 3. Run on Simulator
```bash
npm run ios
```

#### 4. Run on Device
- Connect iPhone via USB
- Trust computer on device
- Select device in Xcode
- Click Run (⌘R)

### Android Setup

#### 1. Configure SDK
- Open Android Studio
- Go to Preferences → Appearance & Behavior → System Settings → Android SDK
- Install:
  - Android 13.0 (API 33)
  - Android SDK Build-Tools
  - Android Emulator
  - Android SDK Platform-Tools

#### 2. Create Virtual Device
- Open AVD Manager in Android Studio
- Create Virtual Device
- Select Pixel 5 or similar
- Download system image (API 33)
- Finish setup

#### 3. Run on Emulator
```bash
# Start emulator first
# Then run:
npm run android
```

#### 4. Run on Device
- Enable Developer Options on device
- Enable USB Debugging
- Connect via USB
- Run: `npm run android`

### Common Mobile Issues

#### Metro Bundler Issues
```bash
# Clear cache
npm start -- --reset-cache

# Or
rm -rf node_modules
npm install
```

#### iOS Build Fails
```bash
cd ios
pod deintegrate
pod install
cd ..
```

#### Android Build Fails
```bash
cd android
./gradlew clean
cd ..
```

## Backend Setup

### 1. Navigate to Backend
```bash
cd backend
```

### 2. Create Environment File
```bash
cp .env.example .env
```

### 3. Edit .env File
```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/restaurant_qr
JWT_SECRET=change-this-to-a-random-secret-key
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000,http://localhost:19000
```

### 4. Install MongoDB (Optional)
```bash
# Mac
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Or use MongoDB Atlas (cloud)
# Get connection string from https://www.mongodb.com/cloud/atlas
```

### 5. Start Server
```bash
# Development mode (auto-restart)
npm run dev

# Production mode
npm start
```

### 6. Test API
```bash
# Health check
curl http://localhost:3000/health

# Should return: {"status":"ok","timestamp":"..."}
```

## Admin Dashboard Setup

### 1. Navigate to Dashboard
```bash
cd admin-dashboard
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure API URL
Edit `src/config.js` (if needed):
```javascript
export const API_URL = 'http://localhost:3000/api';
```

### 4. Start Development Server
```bash
npm run dev
```

### 5. Open in Browser
Navigate to: `http://localhost:3001`

### 6. Build for Production
```bash
npm run build

# Output will be in 'dist' folder
# Deploy to Netlify, Vercel, or any static host
```

## Connecting Everything

### 1. Update Mobile App API URL

Edit `src/constants/index.ts`:
```typescript
export const API_CONFIG = {
  BASE_URL: __DEV__ 
    ? 'http://localhost:3000/api'  // Development
    : 'https://your-api.com/api',   // Production
  TIMEOUT: 30000,
};
```

### 2. For iOS Simulator
Use `http://localhost:3000/api`

### 3. For Android Emulator
Use `http://10.0.2.2:3000/api`

### 4. For Physical Devices
Use your computer's IP address:
```bash
# Find your IP
# Mac/Linux
ifconfig | grep "inet "

# Windows
ipconfig

# Then use: http://192.168.1.XXX:3000/api
```

## Testing the Setup

### 1. Start All Services
```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Admin Dashboard
cd admin-dashboard && npm run dev

# Terminal 3 - Mobile App
npm start

# Terminal 4 - Run iOS/Android
npm run ios
# or
npm run android
```

### 2. Test Flow
1. Open mobile app
2. Login with demo credentials:
   - Email: `demo@example.com`
   - Password: `password123`
3. Scan QR code (use simulator button)
4. Browse menu
5. Add items to cart
6. Place order
7. Check admin dashboard for order

## Troubleshooting

### Port Already in Use
```bash
# Find process using port 3000
lsof -i :3000

# Kill process
kill -9 <PID>
```

### Cannot Connect to Backend
1. Check backend is running: `curl http://localhost:3000/health`
2. Check firewall settings
3. Verify API_URL in mobile app
4. For Android emulator, use `10.0.2.2` instead of `localhost`

### iOS Build Errors
```bash
# Clean build
cd ios
xcodebuild clean
rm -rf ~/Library/Developer/Xcode/DerivedData
pod deintegrate && pod install
cd ..
```

### Android Build Errors
```bash
# Clean Gradle
cd android
./gradlew clean
./gradlew --stop
cd ..

# Clear cache
rm -rf ~/.gradle/caches/
```

### Metro Bundler Issues
```bash
# Kill all Metro processes
killall -9 node

# Clear watchman
watchman watch-del-all

# Reset Metro
npm start -- --reset-cache
```

### Dependencies Issues
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install

# iOS
cd ios && rm -rf Pods Podfile.lock && pod install && cd ..

# Android
cd android && ./gradlew clean && cd ..
```

## Next Steps

1. **Customize Branding**
   - Update app name in `app.json`
   - Change colors in `src/theme/colors.ts`
   - Replace logo and icons

2. **Configure Backend**
   - Set up real database
   - Configure email service
   - Add payment gateway

3. **Deploy**
   - Backend to Heroku/AWS
   - Admin to Netlify/Vercel
   - Mobile to App Store/Play Store

## Support

If you encounter issues:
1. Check this guide thoroughly
2. Search existing issues
3. Contact support: [YOUR_SUPPORT_EMAIL]

---

**Happy Coding! 🚀**
