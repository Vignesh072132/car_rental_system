# 📊 Sample Data Guide

## 🚀 Quick Start - Load Sample Data

### Run the seed script:
```bash
npm run seed
```

This will populate your MongoDB database with sample data!

## 📦 What Gets Added

### 🚗 **15 Sample Cars**
- **Luxury**: BMW 5 Series, Mercedes-Benz AMG GT, Audi A6, Porsche 911
- **Sports**: Chevrolet Camaro, Ford Mustang
- **Electric**: Tesla Model 3
- **SUVs**: Toyota Fortuner, Hyundai Creta, Kia Seltos
- **Sedans**: Honda City, Skoda Slavia, Volkswagen Virtus
- **Compact**: Maruti Suzuki Swift, Nissan Magnite

**Locations**: Mumbai, Delhi, Bangalore, Chennai, Pune, Hyderabad, Kolkata, Ahmedabad, Jaipur, Lucknow, Chandigarh

**Price Range**: ₹2,923 - ₹20,875 per day (₹35-250 USD converted)

### 👥 **5 Sample Users**

| Name | Email | Password | Phone | Location |
|------|-------|----------|-------|----------|
| Demo User | demo@test.com | demo123 | +91-9999999999 | Test City |
| John Doe | john.doe@example.com | password123 | +91-9876543210 | Mumbai |
| Jane Smith | jane.smith@example.com | password123 | +91-9876543211 | Delhi |
| Raj Kumar | raj.kumar@example.com | password123 | +91-9876543212 | Bangalore |
| Priya Sharma | priya.sharma@example.com | password123 | +91-9876543213 | Chennai |

### 📋 **3 Sample Bookings**
- John Doe - BMW 5 Series - ₹10,020
- Jane Smith - Mercedes-Benz AMG GT - ₹16,700
- Raj Kumar - Honda City - ₹4,175

## 🔐 Test Login Credentials

### Quick Test Account:
```
Email: demo@test.com
Password: demo123
```

### Other Accounts:
```
Email: john.doe@example.com
Password: password123
```

## 📊 Database Collections After Seeding

```
CarRental_new/
├── cars (15 documents)
├── users (5 documents)
├── bookings (3 documents)
├── favorites (empty - add your own!)
└── reviews (empty - add your own!)
```

## 🎯 How to Use

1. **Seed the database**:
   ```bash
   npm run seed
   ```

2. **Start backend**:
   ```bash
   npm run start
   ```

3. **Start frontend**:
   ```bash
   npm run dev
   ```

4. **Login with**:
   - Email: `demo@test.com`
   - Password: `demo123`

5. **Explore**:
   - Browse 15 different cars
   - Add cars to favorites ❤️
   - Toggle dark mode 🌓
   - Filter by favorites
   - Try different locations

## 🔄 Re-seed Database

To clear and reload sample data:
```bash
npm run seed
```

**Warning**: This will delete all existing data!

## 📝 Sample Car Details

### Premium Cars (₹10,000+ per day)
- **BMW 5 Series** - Mumbai - ₹10,020/day - 5 seats - 4.8★
- **Mercedes-Benz AMG GT** - Delhi - ₹16,700/day - 4 seats - 4.9★
- **Porsche 911** - Delhi - ₹20,875/day - 4 seats - 5.0★
- **Chevrolet Camaro** - Mumbai - ₹15,030/day - 4 seats - 4.9★
- **Tesla Model 3** - Bangalore - ₹12,525/day - 5 seats - 4.8★

### Mid-Range Cars (₹5,000-10,000 per day)
- **Audi A6** - Bangalore - ₹9,185/day - 5 seats - 4.7★
- **Toyota Fortuner** - Chennai - ₹6,680/day - 7 seats - 4.6★
- **Skoda Slavia** - Ahmedabad - ₹5,845/day - 5 seats - 4.6★
- **Volkswagen Virtus** - Chandigarh - ₹6,262/day - 5 seats - 4.6★

### Budget Cars (Under ₹5,000 per day)
- **Honda City** - Pune - ₹4,175/day - 5 seats - 4.5★
- **Hyundai Creta** - Hyderabad - ₹5,010/day - 5 seats - 4.4★
- **Maruti Suzuki Swift** - Kolkata - ₹2,923/day - 5 seats - 4.3★
- **Kia Seltos** - Jaipur - ₹5,428/day - 5 seats - 4.5★
- **Nissan Magnite** - Lucknow - ₹3,758/day - 5 seats - 4.3★

## 🎨 Features to Test

1. **Dark Mode**: Toggle theme with Moon/Sun icon
2. **Favorites**: Click hearts on car cards
3. **Filter**: Show only favorite cars
4. **Locations**: Cars in 11 different cities
5. **Price Range**: From budget to luxury
6. **Ratings**: All cars have ratings

## 💡 Tips

- All passwords are hashed with bcrypt
- Prices are in USD, displayed as INR (₹)
- Each car has realistic mileage data
- Bookings include license and Aadhar numbers
- Users have complete profile information

Enjoy testing your car rental system! 🚗✨
