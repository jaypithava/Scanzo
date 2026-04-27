# 🎨 Customization Guide

Complete guide to customizing Scanzo for your restaurant brand.

## Table of Contents
1. [Branding](#branding)
2. [Colors & Theme](#colors--theme)
3. [Typography](#typography)
4. [App Configuration](#app-configuration)
5. [Menu & Content](#menu--content)
6. [Features](#features)
7. [Deployment](#deployment)

## Branding

### 1. App Name

**File:** `app.json`
```json
{
  "name": "YourRestaurantName",
  "displayName": "Your Restaurant"
}
```

**iOS:** `ios/Scanzo/Info.plist`
```xml
<key>CFBundleDisplayName</key>
<string>Your Restaurant</string>
```

**Android:** `android/app/src/main/res/values/strings.xml`
```xml
<string name="app_name">Your Restaurant</string>
```

### 2. App Icon

Replace icons in:
- **iOS:** `ios/Scanzo/Images.xcassets/AppIcon.appiconset/`
- **Android:** `android/app/src/main/res/mipmap-*/`

Sizes needed:
- iOS: 1024x1024 (App Store), 180x180, 120x120, 87x87, 80x80, 60x60, 58x58, 40x40, 29x29, 20x20
- Android: 512x512 (Play Store), 192x192, 144x144, 96x96, 72x72, 48x48

**Tool:** Use https://appicon.co/ to generate all sizes

### 3. Splash Screen

**File:** `src/screens/SplashScreen.tsx`
```typescript
<Text style={styles.logo}>🍽️</Text>  {/* Change emoji */}
<Text style={styles.title}>Your Restaurant</Text>
<Text style={styles.subtitle}>Your Tagline</Text>
```

### 4. Logo

Add your logo to `src/assets/images/logo.png`

Update header components:
```typescript
<Image 
  source={require('../assets/images/logo.png')} 
  style={{ width: 120, height: 40 }}
/>
```

## Colors & Theme

### Primary Brand Colors

**File:** `src/theme/colors.ts`

```typescript
export const Colors = {
  light: {
    // Change these to your brand colors
    primary: '#FF6B35',        // Main brand color
    primaryDark: '#E85A2A',    // Darker shade
    primaryLight: '#FF8C5F',   // Lighter shade
    
    secondary: '#4ECDC4',      // Accent color
    // ... rest of colors
  },
  dark: {
    // Same colors for dark mode
    primary: '#FF6B35',
    // ...
  },
};
```

### Color Usage Examples

```typescript
// Buttons
backgroundColor: colors.primary

// Text
color: colors.text

// Borders
borderColor: colors.border

// Success states
color: colors.success

// Error states
color: colors.error
```

### Recommended Color Combinations

**Food & Restaurant:**
- Red/Orange: `#FF6B35`, `#E74C3C`, `#F39C12`
- Green/Fresh: `#27AE60`, `#2ECC71`, `#16A085`
- Brown/Warm: `#8B4513`, `#A0522D`, `#D2691E`

**Premium/Fine Dining:**
- Gold: `#FFD700`, `#DAA520`, `#B8860B`
- Navy: `#1A237E`, `#283593`, `#3949AB`
- Burgundy: `#800020`, `#8B0000`, `#A52A2A`

**Fast Food/Casual:**
- Bright Red: `#FF0000`, `#DC143C`, `#B22222`
- Yellow: `#FFEB3B`, `#FFC107`, `#FF9800`
- Blue: `#2196F3`, `#03A9F4`, `#00BCD4`

## Typography

### Font Family

**File:** `src/theme/typography.ts`

```typescript
export const Typography = {
  fontFamily: {
    regular: 'YourFont-Regular',
    medium: 'YourFont-Medium',
    semiBold: 'YourFont-SemiBold',
    bold: 'YourFont-Bold',
  },
  // ...
};
```

### Adding Custom Fonts

1. **Add font files** to `src/assets/fonts/`
2. **Link fonts:**

**iOS:** Add to `ios/Scanzo/Info.plist`
```xml
<key>UIAppFonts</key>
<array>
  <string>YourFont-Regular.ttf</string>
  <string>YourFont-Bold.ttf</string>
</array>
```

**Android:** Place in `android/app/src/main/assets/fonts/`

3. **Update react-native.config.js:**
```javascript
module.exports = {
  project: {
    ios: {},
    android: {},
  },
  assets: ['./src/assets/fonts/'],
};
```

4. **Run:** `npx react-native-asset`

### Font Size Adjustments

```typescript
fontSize: {
  xs: 12,    // Small text
  sm: 14,    // Body text
  base: 16,  // Default
  lg: 18,    // Subheadings
  xl: 20,    // Headings
  '2xl': 24, // Large headings
  '3xl': 30, // Hero text
}
```

## App Configuration

### Restaurant Information

**File:** `src/services/mockData.ts`

```typescript
export const mockRestaurant: Restaurant = {
  id: '1',
  name: 'Your Restaurant Name',
  description: 'Your restaurant description',
  image: 'https://your-image-url.com/restaurant.jpg',
  rating: 4.8,
  reviewCount: 1250,
  cuisine: ['Italian', 'Mediterranean'],
  address: 'Your Address',
  phone: 'Your Phone',
  openingHours: 'Mon-Sun: 11:00 AM - 11:00 PM',
  deliveryTime: '30-45 min',
  minimumOrder: 15,
};
```

### API Configuration

**File:** `src/constants/index.ts`

```typescript
export const API_CONFIG = {
  BASE_URL: __DEV__ 
    ? 'http://localhost:3000/api'           // Development
    : 'https://api.yourrestaurant.com/api', // Production
  TIMEOUT: 30000,
};

export const APP_CONFIG = {
  APP_NAME: 'Your Restaurant',
  APP_VERSION: '1.0.0',
  SUPPORT_EMAIL: 'support@yourrestaurant.com',
  SUPPORT_PHONE: '+1-234-567-8900',
  TERMS_URL: 'https://yourrestaurant.com/terms',
  PRIVACY_URL: 'https://yourrestaurant.com/privacy',
};
```

### Order Configuration

```typescript
export const ORDER_CONFIG = {
  TAX_RATE: 0.08,              // 8% tax
  DELIVERY_FEE: 5.99,          // Delivery fee
  FREE_DELIVERY_THRESHOLD: 30, // Free delivery over $30
  MIN_ORDER_AMOUNT: 10,        // Minimum order $10
};
```

## Menu & Content

### Categories

**File:** `src/services/mockData.ts`

```typescript
export const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Your Category',
    icon: '🍕',  // Change emoji
    image: 'https://your-image.com/category.jpg',
    itemCount: 12,
  },
  // Add more categories
];
```

### Menu Items

```typescript
export const mockMenuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Your Dish Name',
    description: 'Delicious description',
    price: 14.99,
    image: 'https://your-image.com/dish.jpg',
    categoryId: '1',
    categoryName: 'Category',
    isVegetarian: true,
    isVegan: false,
    isGlutenFree: false,
    isSpicy: false,
    calories: 850,
    preparationTime: 20,
    rating: 4.7,
    reviewCount: 342,
    isAvailable: true,
    tags: ['Popular', 'Chef Special'],
  },
  // Add more items
];
```

### Image Guidelines

**Recommended sizes:**
- Menu items: 800x600px
- Categories: 400x300px
- Restaurant: 1200x800px

**Format:** JPG or WebP
**Optimization:** Use https://tinypng.com/

**Free stock photos:**
- https://unsplash.com/
- https://pexels.com/
- https://pixabay.com/

## Features

### Enable/Disable Features

**File:** `src/constants/index.ts`

```typescript
export const FEATURES = {
  QR_SCANNING: true,
  DELIVERY: true,
  PICKUP: true,
  DINE_IN: true,
  RESERVATIONS: false,
  LOYALTY_PROGRAM: false,
  REVIEWS: true,
  FAVORITES: true,
  PAYMENT_GATEWAY: false,
};
```

### Payment Methods

**File:** `src/screens/CheckoutScreen.tsx`

```typescript
const paymentMethods = [
  { id: 'card', name: 'Credit Card', icon: '💳' },
  { id: 'cash', name: 'Cash', icon: '💵' },
  { id: 'paypal', name: 'PayPal', icon: '🅿️' },
  // Add more payment methods
];
```

### Order Statuses

**File:** `src/types/index.ts`

```typescript
export enum OrderStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  PREPARING = 'preparing',
  READY = 'ready',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
  // Add custom statuses
}
```

## Admin Dashboard Customization

### Branding

**File:** `admin-dashboard/src/components/Sidebar.jsx`

```jsx
<h1 className="sidebar-logo">🍽️ Your Restaurant</h1>
```

### Colors

**File:** `admin-dashboard/src/App.css`

```css
.btn-primary {
  background-color: #FF6B35; /* Your brand color */
}

.sidebar-item.active {
  background: #FF6B35; /* Your brand color */
}
```

### Menu Items

```jsx
const menuItems = [
  { path: '/dashboard', icon: '📊', label: 'Dashboard' },
  { path: '/orders', icon: '📦', label: 'Orders' },
  // Add/remove menu items
];
```

## Backend Customization

### Environment Variables

**File:** `backend/.env`

```env
# Your configuration
PORT=3000
NODE_ENV=production
MONGODB_URI=your-mongodb-connection-string
JWT_SECRET=your-secret-key
JWT_EXPIRE=7d

# Email (if using)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-password

# Payment Gateway (if using)
STRIPE_SECRET_KEY=your-stripe-key
PAYPAL_CLIENT_ID=your-paypal-id
```

### Database Schema

**File:** `backend/src/models/`

Customize models to match your needs:
- Add custom fields
- Change validation rules
- Add relationships

## Deployment

### Mobile App

#### iOS
1. Update Bundle Identifier
2. Configure signing
3. Update version in `ios/Scanzo/Info.plist`
4. Archive and upload to App Store

#### Android
1. Update package name in `android/app/build.gradle`
2. Generate signing key
3. Update version code and name
4. Build release APK/AAB
5. Upload to Play Store

### Backend

**Heroku:**
```bash
heroku create your-app-name
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=your-mongodb-uri
git push heroku main
```

**AWS/DigitalOcean:**
- Set up server
- Install Node.js
- Clone repository
- Set environment variables
- Use PM2 for process management

### Admin Dashboard

**Netlify:**
```bash
npm run build
netlify deploy --prod --dir=dist
```

**Vercel:**
```bash
npm run build
vercel --prod
```

## Testing Your Customizations

### 1. Visual Testing
- Test on multiple devices
- Check light and dark modes
- Verify all screens
- Test navigation flow

### 2. Functional Testing
- Place test orders
- Test payment flow
- Verify order tracking
- Check admin dashboard

### 3. Performance Testing
- Check app load time
- Test with slow network
- Monitor memory usage
- Check API response times

## Common Customization Scenarios

### Scenario 1: Fast Food Chain
```typescript
// Bright colors
primary: '#FF0000'
secondary: '#FFEB3B'

// Quick service
preparationTime: 10
deliveryTime: '15-20 min'

// Simple menu
categories: ['Burgers', 'Fries', 'Drinks', 'Desserts']
```

### Scenario 2: Fine Dining
```typescript
// Elegant colors
primary: '#1A237E'
secondary: '#FFD700'

// Premium service
preparationTime: 45
minimumOrder: 50

// Detailed menu
showCalories: true
showWinePairing: true
```

### Scenario 3: Cafe
```typescript
// Warm colors
primary: '#8B4513'
secondary: '#F5DEB3'

// Casual service
preparationTime: 15
deliveryTime: '20-30 min'

// Coffee-focused
categories: ['Coffee', 'Pastries', 'Sandwiches', 'Salads']
```

## Support

Need help with customization?
- 📧 Email: support@scanzo.com
- 📚 Docs: docs.scanzo.com
- 💬 Discord: discord.gg/scanzo

---

**Make it yours! 🎨**
