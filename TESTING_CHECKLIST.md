# Testing Checklist - Firebase Integration

## ✅ Pre-Testing Checklist

- [x] Firebase Authentication enabled
- [x] Firestore Database enabled
- [x] Phone Authentication provider enabled
- [ ] Firestore security rules configured (see below)

## 🔒 Security Rules Setup

Go to Firebase Console → Firestore Database → Rules tab and paste:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /estimate_requests/{document=**} {
      // Allow authenticated users to read/write
      allow read, write: if request.auth != null;
      // Also allow write for testing (remove in production)
      allow write: if true;
    }
  }
}
```

Click **Publish**

## 🧪 Testing Steps

### 1. Test Firebase Initialization
- [ ] Open: http://localhost:5173/estimate.html
- [ ] Open browser console (F12)
- [ ] Should see: `Firebase initialized successfully`
- [ ] If error: Check that Firebase SDKs are loading

### 2. Test OTP Sending
- [ ] Fill Step 1: Basic Info (City, Area, Floors, Foundation)
- [ ] Fill Step 2: Select Materials (at least Cement, Steel, Bricks)
- [ ] Go to Step 3: Contact Form
- [ ] Enter 10-digit phone number
- [ ] Click **Send OTP**
- [ ] Should see: "OTP sent successfully" alert
- [ ] Check phone for SMS code
- [ ] OTP input should be enabled

### 3. Test OTP Verification
- [ ] Enter the 6-digit OTP from SMS
- [ ] Click **Get My Estimate**
- [ ] Should see: "Verifying..." then "Saving..."
- [ ] Should see success alert
- [ ] Form should reset and go back to Step 1

### 4. Verify Data Saved in Firestore
- [ ] Go to Firebase Console
- [ ] Click **Firestore Database** → **Data** tab
- [ ] Should see `estimate_requests` collection
- [ ] Click on a document
- [ ] Verify all data is saved:
  - [ ] Contact info (name, mobile, email)
  - [ ] Project details (city, area, floors, foundation)
  - [ ] Selected materials
  - [ ] Selected brands
  - [ ] Timestamp
  - [ ] Status: "pending"

## 🐛 Common Issues & Solutions

### Issue: "Firebase Auth not initialized"
**Solution:**
- Check browser console for errors
- Verify Firebase SDK scripts load before firebase-config.js
- Check network tab for failed script loads

### Issue: "Permission denied" when saving
**Solution:**
- Go to Firestore Database → Rules
- Make sure rules allow write access
- Use test mode rules: `allow write: if true;`

### Issue: OTP not received
**Solution:**
- Verify phone number format (10 digits, no spaces)
- Check Firebase Console → Authentication → Sign-in method → Phone is enabled
- For testing, add test phone numbers in Firebase Console
- Check phone's SMS inbox and spam folder

### Issue: reCAPTCHA errors
**Solution:**
- Make sure `localhost` is in authorized domains
- Clear browser cache
- Try in incognito mode
- Check browser console for reCAPTCHA errors

### Issue: "Firestore not initialized"
**Solution:**
- Verify Firestore Database is enabled in Firebase Console
- Check firebase-config.js has correct project ID
- Reload the page

## ✅ Success Indicators

When everything works correctly, you should see:

1. **Console Logs:**
   - `Firebase initialized successfully`
   - `reCAPTCHA verified`
   - `✅ Estimate request saved successfully!`
   - `📄 Document ID: [some-id]`

2. **User Experience:**
   - OTP sent successfully
   - OTP verified
   - Form submitted
   - Success message shown
   - Form resets

3. **Firestore Database:**
   - New document in `estimate_requests` collection
   - All form data present
   - Timestamp recorded

## 📊 Data Structure Verification

Each saved document should contain:

```javascript
{
  name: "User Name",
  mobile: "9876543210",
  email: "user@example.com",
  phoneVerified: true,
  uid: "firebase-user-id",
  phoneNumber: "+919876543210",
  city: "Chennai",
  slabArea: "1500",
  floors: "2",
  foundation: "RCC",
  materials: { /* selected materials */ },
  materialDetails: { /* detailed material info */ },
  timestamp: Firestore.Timestamp,
  createdAt: "2025-01-04T...",
  status: "pending",
  source: "estimate_calculator",
  documentId: "auto-generated-id"
}
```

## 🎯 Next Steps After Testing

1. **Set Production Security Rules** (when ready)
2. **Add Admin Dashboard** to view requests
3. **Set up Email Notifications** for new requests
4. **Add Export Functionality** for data analysis
5. **Set up Backup** for Firestore data

---

**Need Help?** Check browser console (F12) for detailed error messages.

