# MyApp - React Native with Detox E2E Testing

A comprehensive React Native 0.79 application demonstrating navigation, API calls, and E2E testing with Detox.

## 🚀 Features

- **10 Sample Screens** with comprehensive UI components
- **React Navigation** for seamless navigation between screens
- **API Integration** with GET and POST examples using Axios
- **Detox E2E Testing** for iOS and Android
- **TypeScript Support** for better development experience

## 📱 Screens Overview

1. **HomeScreen** - Main landing page with navigation buttons
2. **LoginScreen** - User authentication form
3. **RegisterScreen** - User registration form
4. **ProfileScreen** - User profile management
5. **SettingsScreen** - App settings with toggles
6. **FormScreen** - Contact form with validation
7. **ListScreen** - Data list with search functionality
8. **DetailsScreen** - Individual item details view
9. **ApiGetScreen** - GET API calls demonstration
10. **ApiPostScreen** - POST API calls demonstration

## 🛠 Installation & Setup

### Prerequisites

- Node.js >= 18
- React Native CLI
- Xcode (for iOS)
- Android Studio (for Android)
- iOS Simulator or Android Emulator

### Install Dependencies

```bash
# Using npm
npm install

# Using yarn
yarn install

# iOS additional setup
cd ios && pod install && cd ..
```

### Install Detox CLI (if not already installed)

```bash
npm install -g detox-cli
```

## ▶️ Running the App

```bash
# Start Metro bundler
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

## 🧪 E2E Testing with Detox

### Prerequisites for Testing

#### iOS Setup
1. Install Xcode and Command Line Tools
2. Install iOS Simulator
3. Build the app for testing:
   ```bash
   npm run e2e:build:ios
   ```

#### Android Setup
1. Install Android Studio
2. Create an Android Virtual Device (AVD)
   - Recommended: Pixel 3a API 30 x86
   - Start the emulator before running tests
3. Build the app for testing:
   ```bash
   npm run e2e:build:android
   ```

### Running E2E Tests

```bash
# Run iOS E2E tests
npm run e2e:test:ios

# Run Android E2E tests
npm run e2e:test:android

# Build and test iOS (one command)
npm run e2e:build:ios && npm run e2e:test:ios

# Build and test Android (one command)
npm run e2e:build:android && npm run e2e:test:android
```

### Test Coverage

The E2E tests cover:

- **Navigation Flow**: Testing navigation between all screens
- **Form Interactions**: Input typing, button taps, form validation
- **API Calls**: Testing both GET and POST requests with loading states
- **Search Functionality**: Testing search and filtering features
- **User Journey**: Complete user flows from registration to data interaction

### Key Test Scenarios

1. **Home Screen Navigation**
   - Verify all navigation buttons work correctly
   - Test search input functionality

2. **Authentication Flow**
   - Complete login process
   - Registration with validation
   - Navigation after successful auth

3. **API Integration**
   - GET requests with data display
   - POST requests with form submission
   - Loading states and error handling

4. **Form Handling**
   - Input validation
   - Form submission
   - Clear functionality

5. **List and Search**
   - Data rendering
   - Search filtering
   - Item selection

## 📁 Project Structure

```
MyApp/
├── src/
│   ├── screens/
│   │   ├── HomeScreen.js
│   │   ├── LoginScreen.js
│   │   ├── RegisterScreen.js
│   │   ├── ProfileScreen.js
│   │   ├── SettingsScreen.js
│   │   ├── FormScreen.js
│   │   ├── ListScreen.js
│   │   ├── DetailsScreen.js
│   │   ├── ApiGetScreen.js
│   │   └── ApiPostScreen.js
│   └── navigation/
│       └── AppNavigator.js
├── e2e/
│   ├── firstTest.e2e.js
│   ├── init.js
│   └── jest.config.js
├── detox.config.js
├── package.json
└── README.md
```

## 🔧 Configuration

### Detox Configuration

The app is configured with:
- **iOS Simulator**: iPhone 15
- **Android Emulator**: Pixel 3a API 30 x86
- **Test Runner**: Jest
- **Timeout**: 120 seconds for setup

### Navigation Configuration

- **Stack Navigator** with header styling
- **Gesture Handling** enabled
- **Safe Area Context** for proper layout

## 🌐 API Integration

### GET API Example
- **Endpoint**: `https://jsonplaceholder.typicode.com/posts`
- **Endpoint**: `https://jsonplaceholder.typicode.com/users`
- **Features**: Data fetching, loading states, search filtering

### POST API Example
- **Endpoint**: `https://jsonplaceholder.typicode.com/posts`
- **Features**: Form submission, response handling, loading states

## 🎯 Testing Best Practices

### TestID Naming Convention
- **Screen IDs**: `{screen-name}-screen` (e.g., `home-screen`)
- **Component IDs**: `{screen-name}-{component-type}-{identifier}` (e.g., `login-email-input`)
- **Button IDs**: `{screen-name}-{action}-button` (e.g., `api-post-submit-button`)

### Test Structure
- Tests are organized by screen/functionality
- Each test suite has proper setup and teardown
- Async operations use proper waiting strategies
- Tests are independent and can run in any order

## 🚨 Troubleshooting

### Common Issues

1. **Metro bundler issues**
   ```bash
   npx react-native start --reset-cache
   ```

2. **iOS build issues**
   ```bash
   cd ios && pod install && cd ..
npm run ios
   ```

3. **Android build issues**
   ```bash
   cd android && ./gradlew clean && cd ..
   npm run android
   ```

4. **Detox test failures**
   - Ensure simulator/emulator is running
   - Check if the app is built for testing
   - Verify Detox configuration matches your setup

### Detox Specific Issues

1. **iOS Simulator not found**
   - Update device name in `detox.config.js`
   - Use `xcrun simctl list devices` to see available simulators

2. **Android Emulator issues**
   - Update AVD name in `detox.config.js`
   - Ensure emulator is running before tests
   - Check if Android SDK is properly configured

## 📚 Learning Resources

- [React Navigation Documentation](https://reactnavigation.org/)
- [Detox Testing Documentation](https://github.com/wix/Detox)
- [React Native Testing Guide](https://reactnative.dev/docs/testing-overview)
- [Jest Testing Framework](https://jestjs.io/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add tests for new functionality
4. Ensure all tests pass
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

---

## Quick Start Commands

```bash
# Install and setup
npm install
cd ios && pod install && cd ..

# Start development
npm start
npm run ios  # or npm run android

# Run E2E tests
npm run e2e:build:ios && npm run e2e:test:ios
```

Enjoy testing with Detox! 🎉