# 🚀 Getting Started with Scanzo

Welcome to Scanzo! This guide will help you get started quickly.

## 📋 What You Get

### 1. Mobile App (React Native + TypeScript)
- 15+ screens
- 10+ reusable components
- Complete authentication flow
- QR code scanning
- Menu browsing and ordering
- Real-time order tracking
- Dark mode support

### 2. Backend API (Node.js + Express)
- RESTful API
- JWT authentication
- Order management
- Menu management
- Mock data included

### 3. Admin Dashboard (React)
- Order management
- Menu management
- Table management
- Analytics dashboard
- Settings panel

## 🎯 Choose Your Path

### Path 1: Quick Demo (5 minutes)
**Goal:** See the app in action

1. Follow [QUICK_START.md](QUICK_START.md)
2. Login with demo credentials
3. Browse menu and place order
4. Check admin dashboard

**Best for:** First-time users, evaluating the product

### Path 2: Full Setup (30 minutes)
**Goal:** Complete development environment

1. Follow [SETUP_GUIDE.md](SETUP_GUIDE.md)
2. Set up all three components
3. Configure environment variables
4. Test all features

**Best for:** Developers ready to customize

### Path 3: Customization (1-2 hours)
**Goal:** Brand it for your restaurant

1. Complete Path 2
2. Follow [CUSTOMIZATION_GUIDE.md](CUSTOMIZATION_GUIDE.md)
3. Update branding, colors, content
4. Test customizations

**Best for:** Ready to make it yours

## 📚 Documentation Overview

### Essential Reading
1. **[README.md](README.md)** - Project overview and features
2. **[QUICK_START.md](QUICK_START.md)** - 5-minute setup
3. **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Complete setup instructions

### Customization
4. **[CUSTOMIZATION_GUIDE.md](CUSTOMIZATION_GUIDE.md)** - Branding and theming
5. **[FEATURES.md](FEATURES.md)** - Complete feature list

### Development
6. **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** - Code organization
7. **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)** - API reference
8. **[CONTRIBUTING.md](CONTRIBUTING.md)** - Contribution guidelines

### Reference
9. **[CHANGELOG.md](CHANGELOG.md)** - Version history
10. **[LICENSE.md](LICENSE.md)** - License terms

## 🎓 Learning Path

### Week 1: Understanding
- [ ] Run the demo
- [ ] Explore all features
- [ ] Read documentation
- [ ] Understand architecture

### Week 2: Customization
- [ ] Update branding
- [ ] Customize colors
- [ ] Add your menu
- [ ] Configure settings

### Week 3: Development
- [ ] Set up database
- [ ] Configure email
- [ ] Add custom features
- [ ] Test thoroughly

### Week 4: Deployment
- [ ] Deploy backend
- [ ] Deploy admin dashboard
- [ ] Build mobile apps
- [ ] Submit to stores

## 🛠️ Common Tasks

### Update App Name
```json
// app.json
{
  "name": "YourRestaurantName",
  "displayName": "Your Restaurant"
}
```

### Change Primary Color
```typescript
// src/theme/colors.ts
primary: '#FF6B35', // Change to your brand color
```

### Add Menu Items
```typescript
// src/services/mockData.ts
export const mockMenuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Your Dish',
    price: 14.99,
    // ... other properties
  },
];
```

### Configure API URL
```typescript
// src/constants/index.ts
export const API_CONFIG = {
  BASE_URL: 'https://your-api.com/api',
};
```

## 🎨 Customization Checklist

### Branding
- [ ] App name
- [ ] App icon
- [ ] Splash screen
- [ ] Logo
- [ ] Colors
- [ ] Fonts

### Content
- [ ] Restaurant information
- [ ] Menu categories
- [ ] Menu items
- [ ] Images
- [ ] Descriptions

### Configuration
- [ ] API URL
- [ ] Tax rate
- [ ] Delivery fee
- [ ] Operating hours
- [ ] Contact information

### Features
- [ ] Payment methods
- [ ] Order statuses
- [ ] Dietary filters
- [ ] Special features

## 🚀 Deployment Checklist

### Mobile App
- [ ] Update version number
- [ ] Configure signing
- [ ] Build release version
- [ ] Test on devices
- [ ] Submit to stores

### Backend
- [ ] Set up production database
- [ ] Configure environment variables
- [ ] Set up SSL certificate
- [ ] Deploy to server
- [ ] Test API endpoints

### Admin Dashboard
- [ ] Build production version
- [ ] Configure API URL
- [ ] Deploy to hosting
- [ ] Test all features

## 💡 Tips for Success

### 1. Start Small
Don't try to customize everything at once. Start with:
- App name and icon
- Primary color
- Basic menu items

### 2. Test Frequently
Test after each change:
- Run on iOS and Android
- Check light and dark modes
- Test all user flows

### 3. Use Mock Data
Start with mock data, then:
- Set up real database
- Connect to real API
- Add real content

### 4. Follow Best Practices
- Keep code clean
- Write comments
- Use TypeScript
- Follow conventions

### 5. Ask for Help
- Check documentation
- Search existing issues
- Join Discord community
- Contact support

## 🎯 Success Metrics

### Week 1
- ✅ App running locally
- ✅ All features working
- ✅ Understanding architecture

### Week 2
- ✅ Branding updated
- ✅ Menu customized
- ✅ Settings configured

### Week 3
- ✅ Database connected
- ✅ API working
- ✅ Custom features added

### Week 4
- ✅ Backend deployed
- ✅ Admin deployed
- ✅ Apps submitted

## 📞 Support

### Documentation
- 📚 Full docs at [docs.scanzo.com](https://docs.scanzo.com)
- 📖 API reference in [API_DOCUMENTATION.md](API_DOCUMENTATION.md)

### Community
- 💬 Discord: [discord.gg/scanzo](https://discord.gg/scanzo)
- 🐛 Issues: [github.com/scanzo/issues](https://github.com/scanzo/issues)

### Direct Support
- 📧 Email: support@scanzo.com
- 🎫 Support tickets: [support.scanzo.com](https://support.scanzo.com)

## 🎉 Ready to Start?

Choose your path:

1. **Quick Demo** → [QUICK_START.md](QUICK_START.md)
2. **Full Setup** → [SETUP_GUIDE.md](SETUP_GUIDE.md)
3. **Customization** → [CUSTOMIZATION_GUIDE.md](CUSTOMIZATION_GUIDE.md)

---

**Welcome to Scanzo! Let's build something amazing! 🚀**
