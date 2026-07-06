# 🎯 Complete Setup Guide

## Step 1: Load Sample Data

Open terminal in project root and run:

```bash
npm run seed
```

**Expected Output:**
```
✅ Connected to MongoDB
🗑️  Clearing existing data...
🚗 Adding sample cars...
✅ Added 15 cars
👥 Adding sample users...
✅ Added 5 users
📋 Adding sample bookings...
✅ Added 3 bookings

🎉 Database seeded successfully!

📊 Summary:
   Cars: 15
   Users: 5
   Bookings: 3

🔐 Sample Login Credentials:
   Email: demo@test.com
   Password: demo123
```

## Step 2: Start Backend Server

```bash
npm run start
```

**Expected Output:**
```
🚀 Server is running on http://127.0.0.1:4000
🌍 Environment: development
📱 API endpoints available:
   - POST /api/createuser (User Registration)
   - POST /api/login (User Login)
   - GET /api/users (Get All Users)
   - GET /api/cars (Get All Cars)
   - POST /api/favorites (Add Favorite)
   - POST /api/reviews (Add Review)
```

## Step 3: Start Frontend (New Terminal)

```bash
npm run dev
```

**Expected Output:**
```
  VITE v6.0.5  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

## Step 4: Open Browser

Navigate to: **http://localhost:5173**

## Step 5: Login

Use these credentials:
- **Email**: `demo@test.com`
- **Password**: `demo123`

## Step 6: Test Features

### ✅ Test Dark Mode
1. Look for Moon/Sun icon in top-right corner
2. Click to toggle between light and dark themes
3. Refresh page - theme should persist

### ✅ Test Favorites
1. Browse the car listings
2. Click the heart icon on any car
3. Heart should fill with red color
4. Click "Favorites" button in header
5. See only your favorite cars
6. Click heart again to remove from favorites

### ✅ Test Car Browsing
1. Scroll through 15 different cars
2. See different locations (Mumbai, Delhi, etc.)
3. See price range from ₹2,923 to ₹20,875 per day
4. See ratings (4.3★ to 5.0★)

### ✅ Test Logout
1. Click "Logout" button
2. Should redirect to login page
3. Login again with same credentials

## 🎨 What You Should See

### Light Mode:
- White/light gray background
- Blue/green accent colors
- Dark text on light background

### Dark Mode:
- Dark gray/black background
- Adjusted blue/green accents
- Light text on dark background

### Car Cards:
- Car emoji 🚗
- Heart icon (empty or filled)
- Car name and details
- Location, seats, rating
- Price in ₹ (Indian Rupees)
- "Rent Now" button

### Header:
- "🚗 Car Rental" logo
- Theme toggle (Moon/Sun)
- Favorites filter button
- Welcome message
- Logout button

## 🔍 Verify Database

Open MongoDB Compass and connect to:
```
mongodb://localhost:27017/CarRental_new
```

You should see collections:
- ✅ cars (15 documents)
- ✅ users (5 documents)
- ✅ bookings (3 documents)
- ✅ favorites (will populate as you add favorites)
- ✅ reviews (will populate as you add reviews)

## 🐛 Troubleshooting

### Issue: "Cannot connect to MongoDB"
**Solution**: Make sure MongoDB is running
```bash
# Check if MongoDB is running
# Windows: Open Services and look for MongoDB
# Or start MongoDB Compass
```

### Issue: "Port 4000 already in use"
**Solution**: Kill the process or change port in .env file
```bash
# Windows
netstat -ano | findstr :4000
taskkill /PID <PID> /F
```

### Issue: "Module not found"
**Solution**: Install dependencies
```bash
npm install
```

### Issue: "Seed script fails"
**Solution**: Check MongoDB connection
1. Ensure MongoDB is running
2. Check .env file has correct MONGODB_URI
3. Try connecting with MongoDB Compass first

## 📱 Test on Mobile

1. Find your computer's IP address
2. Update FRONTEND_URL in .env
3. Access from mobile: `http://YOUR_IP:5173`

## ✨ All Features Working?

- ✅ Login/Signup
- ✅ Dark/Light mode toggle
- ✅ View 15 cars
- ✅ Add/remove favorites
- ✅ Filter favorites
- ✅ Responsive design
- ✅ Smooth animations
- ✅ Theme persistence
- ✅ Logout

## 🎉 Success!

Your enhanced car rental system is now fully functional with:
- 🌓 Dark/Light mode
- ❤️ Favorites system
- 🚗 15 sample cars
- 👥 5 sample users
- 📊 MongoDB integration
- 🎨 Modern UI

Enjoy! 🚗✨
