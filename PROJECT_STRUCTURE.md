# 📁 Project Structure

Detailed explanation of the Scanzo project structure and file organization.

## Overview

```
scanzo/
├── 📱 Mobile App (React Native + TypeScript)
├── 🔧 Backend API (Node.js + Express)
└── 💻 Admin Dashboard (React + Vite)
```

## Mobile App Structure

```
src/
├── components/              # Reusable UI Components
│   ├── Button.tsx          # Primary button component
│   ├── Input.tsx           # Text input with validation
│   ├── Card.tsx            # Container card component
│   ├── MenuItemCard.tsx    # Menu item display card
│   ├── CategoryCard.tsx    # Category display card
│   ├── OrderCard.tsx       # Order summary card
│   └── index.ts            # Component exports
│
├── screens/                # Application Screens
│   ├── auth/               # Authentication Screens
│   │   ├── LoginScreen.tsx
│   │   ├── RegisterScreen.tsx
│   │   └── ForgotPasswordScreen.tsx
│   ├── profile/            # Profile Screens
│   │   ├── EditProfileScreen.tsx
│   │   └── SettingsScreen.tsx
│   ├── SplashScreen.tsx    # Initial loading screen
│   ├── HomeScreen.tsx      # Main home screen
│   ├── MenuScreen.tsx      # Menu browsing
│   ├── MenuDetailScreen.tsx # Item details
│   ├── QRScannerScreen.tsx # QR code scanner
│   ├── CartScreen.tsx      # Shopping cart
│   ├── CheckoutScreen.tsx  # Checkout process
│   ├── OrderTrackingScreen.tsx # Real-time tracking
│   ├── OrdersScreen.tsx    # Order list
│   └── ProfileScreen.tsx   # User profile
│
├── navigation/             # Navigation Configuration
│   ├── RootNavigator.tsx   # Root stack navigator
│   └── MainNavigator.tsx   # Bottom tab navigator
│
├── store/                  # State Management (Zustand)
│   ├── authStore.ts        # Authentication state
│   ├── cartStore.ts        # Shopping cart state
│   └── themeStore.ts       # Theme preferences
│
├── services/               # External Services
│   ├── api.ts              # API client
│   └── mockData.ts         # Sample data
│
├── theme/                  # Design System
│   ├── colors.ts           # Color palette
│   ├── typography.ts       # Text styles
│   ├── spacing.ts          # Spacing system
│   └── index.ts            # Theme exports
│
├── types/                  # TypeScript Definitions
│   └── index.ts            # All type definitions
│
├── constants/              # App Constants
│   └── index.ts            # Configuration constants
│
├── hooks/                  # Custom React Hooks
│   └── (custom hooks)
│
├── utils/                  # Utility Functions
│   └── (helper functions)
│
└── assets/                 # Static Assets
    ├── images/
    ├── fonts/
    └── icons/
```

## Component Architecture

### Button Component
**Purpose:** Reusable button with multiple variants
**Props:**
- `title`: Button text
- `onPress`: Click handler
- `variant`: primary | secondary | outline | ghost
- `size`: small | medium | large
- `disabled`: boolean
- `loading`: boolean
- `fullWidth`: boolean

**Usage:**
```typescript
<Button 
  title="Add to Cart" 
  onPress={handleAddToCart}
  variant="primary"
  size="large"
  fullWidth
/>
```

### Input Component
**Purpose:** Text input with validation and error handling
**Props:**
- `label`: Input label
- `placeholder`: Placeholder text
- `value`: Input value
- `onChangeText`: Change handler
- `error`: Error message
- `secureTextEntry`: Password mode

**Usage:**
```typescript
<Input
  label="Email"
  placeholder="Enter your email"
  value={email}
  onChangeText={setEmail}
  error={errors.email}
  keyboardType="email-address"
/>
```

### Card Component
**Purpose:** Container with shadow and styling
**Props:**
- `children`: Card content
- `onPress`: Optional click handler
- `variant`: elevated | outlined | filled

**Usage:**
```typescript
<Card onPress={handlePress}>
  <Text>Card Content</Text>
</Card>
```

## State Management

### Auth Store
```typescript
interface AuthStore {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  login: (email, password) => Promise<void>;
  register: (data) => Promise<void>;
  logout: () => void;
  updateUser: (data) => void;
}
```

### Cart Store
```typescript
interface CartStore {
  items: CartItem[];
  restaurantId: string | null;
  tableNumber: string | null;
  subtotal: number;
  tax: number;
  total: number;
  
  addItem: (item, quantity) => void;
  removeItem: (itemId) => void;
  updateQuantity: (itemId, quantity) => void;
  clearCart: () => void;
}
```

### Theme Store
```typescript
interface ThemeStore {
  colorScheme: 'light' | 'dark';
  toggleTheme: () => void;
  setTheme: (scheme) => void;
}
```

## Backend Structure

```
backend/
├── src/
│   ├── routes/             # API Routes
│   │   ├── auth.js         # Authentication endpoints
│   │   ├── restaurants.js  # Restaurant endpoints
│   │   ├── menu.js         # Menu endpoints
│   │   ├── orders.js       # Order endpoints
│   │   └── users.js        # User endpoints
│   │
│   ├── middleware/         # Express Middleware
│   │   ├── auth.js         # JWT verification
│   │   ├── validation.js   # Input validation
│   │   └── errorHandler.js # Error handling
│   │
│   ├── models/             # Database Models
│   │   ├── User.js
│   │   ├── Restaurant.js
│   │   ├── MenuItem.js
│   │   └── Order.js
│   │
│   ├── controllers/        # Business Logic
│   │   ├── authController.js
│   │   ├── orderController.js
│   │   └── menuController.js
│   │
│   ├── utils/              # Utility Functions
│   │   ├── jwt.js
│   │   ├── email.js
│   │   └── validation.js
│   │
│   └── server.js           # Express app setup
│
├── tests/                  # Test Files
│   ├── auth.test.js
│   ├── orders.test.js
│   └── menu.test.js
│
├── .env.example            # Environment template
├── .gitignore
└── package.json
```

## Admin Dashboard Structure

```
admin-dashboard/
├── src/
│   ├── components/         # Reusable Components
│   │   ├── Sidebar.jsx     # Navigation sidebar
│   │   ├── Header.jsx      # Page header
│   │   ├── StatCard.jsx    # Statistics card
│   │   └── Table.jsx       # Data table
│   │
│   ├── pages/              # Dashboard Pages
│   │   ├── Dashboard.jsx   # Main dashboard
│   │   ├── Orders.jsx      # Order management
│   │   ├── Menu.jsx        # Menu management
│   │   ├── Tables.jsx      # Table management
│   │   ├── Analytics.jsx   # Analytics & reports
│   │   └── Settings.jsx    # Settings page
│   │
│   ├── services/           # API Services
│   │   └── api.js          # API client
│   │
│   ├── utils/              # Utilities
│   │   ├── formatters.js   # Data formatting
│   │   └── validators.js   # Validation
│   │
│   ├── App.jsx             # Main app component
│   ├── App.css             # Global styles
│   ├── main.jsx            # Entry point
│   └── index.css           # Base styles
│
├── public/                 # Static Assets
├── index.html              # HTML template
├── vite.config.js          # Vite configuration
└── package.json
```

## File Naming Conventions

### React Native (TypeScript)
- **Components:** PascalCase with `.tsx` extension
  - `Button.tsx`, `MenuItemCard.tsx`
- **Screens:** PascalCase with `Screen` suffix
  - `HomeScreen.tsx`, `LoginScreen.tsx`
- **Stores:** camelCase with `Store` suffix
  - `authStore.ts`, `cartStore.ts`
- **Types:** PascalCase for interfaces
  - `User`, `MenuItem`, `Order`
- **Constants:** UPPER_SNAKE_CASE
  - `API_CONFIG`, `STORAGE_KEYS`

### Backend (JavaScript)
- **Routes:** camelCase with `.js` extension
  - `auth.js`, `orders.js`
- **Models:** PascalCase
  - `User.js`, `Order.js`
- **Controllers:** camelCase with `Controller` suffix
  - `authController.js`

### Admin Dashboard (React)
- **Components:** PascalCase with `.jsx` extension
  - `Sidebar.jsx`, `StatCard.jsx`
- **Pages:** PascalCase
  - `Dashboard.jsx`, `Orders.jsx`

## Import/Export Patterns

### Named Exports (Preferred)
```typescript
// Export
export const Button = () => { ... };
export const Input = () => { ... };

// Import
import { Button, Input } from './components';
```

### Default Exports (Screens)
```typescript
// Export
const HomeScreen = () => { ... };
export default HomeScreen;

// Import
import HomeScreen from './screens/HomeScreen';
```

### Index Files
```typescript
// components/index.ts
export { Button } from './Button';
export { Input } from './Input';
export { Card } from './Card';

// Usage
import { Button, Input, Card } from './components';
```

## Code Organization Best Practices

### 1. Single Responsibility
Each file should have one primary purpose.

### 2. DRY (Don't Repeat Yourself)
Extract reusable logic into utilities or hooks.

### 3. Consistent Structure
Follow the established patterns throughout the project.

### 4. Type Safety
Use TypeScript interfaces for all data structures.

### 5. Comments
Add JSDoc comments for complex functions.

```typescript
/**
 * Calculates the total price including tax and delivery
 * @param subtotal - Cart subtotal
 * @param taxRate - Tax rate (0-1)
 * @param deliveryFee - Delivery fee
 * @returns Total price
 */
function calculateTotal(
  subtotal: number,
  taxRate: number,
  deliveryFee: number
): number {
  return subtotal + (subtotal * taxRate) + deliveryFee;
}
```

## Adding New Features

### 1. New Screen
1. Create screen file in `src/screens/`
2. Add to navigation in `RootNavigator.tsx`
3. Add types to `src/types/index.ts`
4. Create any needed components

### 2. New Component
1. Create component file in `src/components/`
2. Export from `src/components/index.ts`
3. Add props interface
4. Add JSDoc comments

### 3. New API Endpoint
1. Add route in `backend/src/routes/`
2. Add to `server.js`
3. Update API service in mobile app
4. Add TypeScript types

### 4. New Store
1. Create store file in `src/store/`
2. Define interface
3. Implement with Zustand
4. Use in components with hooks

---

**This structure ensures scalability, maintainability, and developer productivity.**
