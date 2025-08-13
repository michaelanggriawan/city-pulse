# City Pulse - Local Events Explorer

A React Native Expo app for discovering and managing local events with support for multiple languages and biometric authentication.

## 🚀 Features

### Core Features
- **Event Search**: Search for events by keyword and city using Ticketmaster Discovery API
- **Event Details**: Comprehensive event information with venue details, pricing, and location coordinates
- **Favorites System**: Save and manage favorite events with local storage
- **User Authentication**: Login/Signup with mock authentication system
- **Biometric Login**: Fingerprint/Face ID authentication support
- **Multi-language Support**: English and Arabic with RTL layout support
- **Location Display**: Event venue location information with coordinates

### Technical Features
- **Local Storage**: AsyncStorage for user data and favorites persistence
- **Modular Architecture**: Clean, well-structured code with custom hooks
- **TypeScript**: Full type safety throughout the application
- **Responsive Design**: Optimized for different screen sizes
- **Error Handling**: Comprehensive error handling and fallback mechanisms

## 📱 Screenshots

The app includes the following screens:
- **Splash Screen**: App introduction with loading animation
- **Authentication**: Login and Signup screens with biometric support
- **Home Screen**: Event search and discovery
- **Event Details**: Comprehensive event information with map
- **Favorites**: Saved events management
- **Profile**: User settings and preferences

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS) or Android Emulator (for Android)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd city-pulse
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on device/simulator**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your phone

### API Configuration

To use real event data, you'll need a Ticketmaster API key:

1. Visit [Ticketmaster Developer Portal](https://developer-acct.ticketmaster.com/)
2. Create an account and get your API key
3. Update the API key in `src/constants/index.ts`:
   ```typescript
   export const API_CONFIG = {
     BASE_URL: 'https://app.ticketmaster.com/discovery/v2',
     API_KEY: 'YOUR_ACTUAL_API_KEY_HERE',
     // ...
   };
   ```

**Note**: The app includes mock data for development and testing when no API key is provided.

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx
│   ├── Input.tsx
│   └── EventCard.tsx
├── constants/           # App constants and configuration
│   └── index.ts
├── hooks/              # Custom React hooks
│   ├── useAuth.ts
│   ├── useEvents.ts
│   └── useLanguage.ts
├── navigation/         # Navigation configuration
│   ├── AppNavigator.tsx
│   └── types.ts
├── screens/           # App screens
│   ├── SplashScreen.tsx
│   ├── LoginScreen.tsx
│   ├── SignUpScreen.tsx
│   ├── HomeScreen.tsx
│   ├── EventDetailsScreen.tsx
│   ├── FavoritesScreen.tsx
│   └── ProfileScreen.tsx
├── services/          # API services
│   └── api.ts
├── types/             # TypeScript type definitions
│   └── index.ts
└── utils/             # Utility functions
    ├── localization.ts
    └── storage.ts
```

## 🔧 Assumptions Made

1. **Mock Authentication**: Using mock data for user authentication (demo@example.com / password)
2. **API Fallback**: App works with mock data when API is unavailable
3. **Biometric Support**: Assumes device supports biometric authentication
4. **RTL Layout**: Arabic language support with RTL layout (actual Arabic text not implemented)
5. **Offline Support**: Basic offline functionality with cached data

## 🎯 Demo Credentials

- **Email**: demo@example.com
- **Password**: password

## 📦 Dependencies

### Core Dependencies
- `expo`: React Native development platform
- `@react-navigation/native`: Navigation library
- `@react-navigation/stack`: Stack navigation
- `@react-navigation/bottom-tabs`: Tab navigation
- `@react-native-async-storage/async-storage`: Local storage
- `expo-local-authentication`: Biometric authentication
- `react-native-maps`: Map integration
- `i18n-js`: Internationalization

### Development Dependencies
- `typescript`: Type safety
- `@types/react`: React type definitions

## 🚀 Running the App

### Development Mode
```bash
npm start
```

### Production Build
```bash
expo build:android  # For Android
expo build:ios      # For iOS
```

### EAS Build (Recommended)
```bash
npm install -g @expo/eas-cli
eas build --platform all
```

## 🔍 Testing

The app includes comprehensive error handling and fallback mechanisms:

1. **API Errors**: Falls back to mock data
2. **Network Issues**: Graceful error messages
3. **Biometric Failures**: Falls back to password authentication
4. **Storage Errors**: Handles AsyncStorage failures

## 🌟 Bonus Features Implemented

- ✅ **Location Display**: Event venue location information with coordinates
- ✅ **Biometric Login**: Fingerprint/Face ID authentication
- ✅ **Login & Signup**: Complete authentication flow
- ✅ **RTL Support**: Arabic language layout support
- ✅ **Offline Support**: Works with cached data
- ✅ **Error Handling**: Comprehensive error management

---

**Note**: This app is designed to work with the Ticketmaster Discovery API but includes mock data for development and demonstration purposes.
