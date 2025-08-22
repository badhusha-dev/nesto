
# Nesto Delivery Partner Mobile App

A React Native mobile application for delivery partners using Expo and React Navigation.

## Features

### Authentication
- Login with username/password
- Registration for new delivery partners
- JWT token storage with AsyncStorage
- Demo credentials: `delivery / delivery123`

### Main Screens
- **Dashboard**: Overview of earnings, available orders, and quick stats
- **Available Deliveries**: List of orders nearby with accept functionality
- **Active Delivery**: Current delivery progress with customer details and map placeholder
- **Delivery History**: Past completed deliveries with earnings breakdown
- **Profile**: Update personal details and app settings

### Navigation
- Bottom Tab Navigation (Dashboard, Available, Active, History, Profile)
- Stack Navigation for authentication screens
- React Navigation v6

### State Management
- **AuthContext**: Login, logout, profile management
- **DeliveryContext**: Delivery operations, earnings, history

## Tech Stack
- React Native with Expo
- React Navigation v6
- NativeWind (Tailwind for React Native)
- AsyncStorage for local data persistence
- Context API for state management

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on device/simulator:
```bash
npm run android  # Android
npm run ios      # iOS
```

## Demo Login
- Username: `delivery`
- Password: `delivery123`
- Role: `delivery`

## Mock Data
The app includes comprehensive mock data for:
- Available delivery orders
- Delivery history with earnings
- User profile information
- Earnings statistics

## Key Components
- Responsive UI with Tailwind styling
- Delivery stage tracking (going to restaurant → at restaurant → picked up → delivered)
- Customer contact functionality
- Earnings calculation with tips
- Rating system for completed deliveries

Perfect for delivery partners to manage their daily operations efficiently!
