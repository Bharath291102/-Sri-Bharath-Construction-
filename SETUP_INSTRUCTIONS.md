# Complete Firebase Setup Instructions

Follow these steps to complete the Firebase setup for OTP and Firestore.

## ✅ Step 1: Enable Firestore Database

1. **Go to Firebase Console**
   - Visit: https://console.firebase.google.com/
   - Sign in with your Google account
   - Select project: **shribharathconstruction**

2. **Create Firestore Database**
   - Click **Firestore Database** in the left sidebar
   - Click **Create Database** button
   - Select **Start in test mode** (for now, you can change later)
   - Choose location: **asia-south1** (Mumbai) or closest to India
   - Click **Enable**

3. **Set Security Rules** (Important!)
   - Go to **Firestore Database** > **Rules** tab
   - Replace the rules with this:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /estimate_requests/{document=**} {
      // Allow read/write for authenticated users
      allow read, write: if request.auth != null;
      // Also allow write for unauthenticated (for testing)
      allow write: if true;
    }
  }
}
```

   - Click **Publish**

## ✅ Step 2: Enable Phone Authentication

1. **Go to Authentication**
   - Click **Authentication** in the left sidebar
   - Click **Get Started** if you haven't enabled it yet

2. **Enable Phone Provider**
   - Click **Sign-in method** tab
   - Find **Phone** in the list
   - Click on it
   - Toggle **Enable** to ON
   - Click **Save**

3. **Add Authorized Domains** (for localhost testing)
   - Scroll down to **Authorized domains**
   - Make sure `localhost` is listed (it should be by default)
   - If deploying, add your domain

## ✅ Step 3: Verify Firebase Config

Your `firebase-config.js` already has the correct configuration:
- ✅ API Key: AIzaSyCle8BrLkOTCXS8n8Zq0BCk0GO8dDGhplk
- ✅ Project ID: shribharathconstruction
- ✅ All other config values are set

## ✅ Step 4: Test the Setup

1. **Open your website**
   - Go to: http://localhost:5173/estimate.html

2. **Test OTP Flow**
   - Fill in Step 1 (Basic Info)
   - Fill in Step 2 (Select Materials)
   - In Step 3, enter your phone number
   - Click **Send OTP**
   - Check your phone for SMS code
   - Enter the OTP
   - Click **Get My Estimate**

3. **Verify Data Saved**
   - Go to Firebase Console
   - Click **Firestore Database** > **Data** tab
   - You should see `estimate_requests` collection
   - Click on a document to see the saved data

## 🔧 Troubleshooting

### Issue: "Firebase Auth not initialized"
- **Solution**: Check browser console (F12) for errors
- Make sure Firebase SDK scripts are loading before firebase-config.js

### Issue: "Permission denied" when saving
- **Solution**: Check Firestore security rules
- Make sure rules allow write access

### Issue: OTP not received
- **Solution**: 
  - Check phone number format (should be 10 digits)
  - Verify Phone Authentication is enabled
  - Check Firebase Console > Authentication > Sign-in method > Phone
  - For testing, add test phone numbers in Firebase Console

### Issue: reCAPTCHA not working
- **Solution**: 
  - Make sure your domain is authorized
  - Check browser console for reCAPTCHA errors
  - Try clearing browser cache

## 📊 Viewing Saved Data

1. **In Firebase Console**
   - Go to **Firestore Database** > **Data**
   - Click on `estimate_requests` collection
   - View individual documents

2. **Export Data**
   - Click **Export** button in Firestore
   - Choose format (JSON/CSV)
   - Download the file

## 🎯 What Gets Saved

Each estimate request saves:
- ✅ Contact info (name, mobile, email)
- ✅ Phone verification status
- ✅ Project details (city, area, floors, foundation)
- ✅ All selected materials
- ✅ Selected brands for each material
- ✅ Timestamp and status

## 🚀 Next Steps

After setup is complete:
1. Test the full flow
2. Check Firestore for saved data
3. Set up proper security rules for production
4. Consider adding Firebase Admin SDK for backend processing

---

**Need Help?** Check the browser console (F12) for any error messages and share them for troubleshooting.

