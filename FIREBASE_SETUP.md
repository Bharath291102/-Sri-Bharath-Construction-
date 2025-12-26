# Firebase Phone Authentication Setup Guide

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project" or select an existing project
3. Follow the setup wizard

## Step 2: Enable Phone Authentication

1. In Firebase Console, go to **Authentication** > **Sign-in method**
2. Click on **Phone** provider
3. Enable it and save
4. Add your domain to authorized domains if needed (for localhost testing)

## Step 3: Get Firebase Configuration

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll down to **Your apps** section
3. Click on **Web** icon (`</>`) to add a web app
4. Register your app with a nickname
5. Copy the Firebase configuration object

## Step 4: Update firebase-config.js

Open `firebase-config.js` and replace the placeholder values with your Firebase config:

```javascript
const firebaseConfig = {
    apiKey: "AIzaSy...",  // Your API Key
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef"
};
```

## Step 5: Enable reCAPTCHA (Automatic)

Firebase will automatically handle reCAPTCHA verification. The invisible reCAPTCHA will appear when users click "Send OTP".

## Step 6: Test

1. Open `estimate.html` in your browser
2. Fill in the form
3. Enter a phone number (10 digits)
4. Click "Send OTP"
5. Check your phone for the SMS code
6. Enter the OTP and submit

## Important Notes

- **Phone Number Format**: The code automatically adds +91 (India country code). Modify if needed for other countries.
- **Testing**: For testing, you can add test phone numbers in Firebase Console > Authentication > Sign-in method > Phone > Phone numbers for testing
- **Quota**: Firebase provides free tier for phone authentication. Check pricing for production use.
- **Security**: Never commit your Firebase config with real credentials to public repositories.

## Troubleshooting

- **"Firebase Auth not initialized"**: Check that Firebase SDK scripts are loaded before firebase-config.js
- **"reCAPTCHA not verified"**: Ensure your domain is authorized in Firebase Console
- **OTP not received**: Check phone number format and Firebase quota limits
- **Network errors**: Check browser console for detailed error messages

