# Quick Test Guide

## ✅ Test Checklist

### 1. Open the Page
- [ ] Go to: http://localhost:5173/estimate.html
- [ ] Page loads without errors
- [ ] Open browser console (F12)

### 2. Check Firebase Initialization
- [ ] Look for: `Firebase initialized successfully` in console
- [ ] If error: Check that Firebase SDKs loaded

### 3. Test Form Flow
- [ ] **Step 1**: Fill city, area, floors, foundation → Click "Next"
- [ ] **Step 2**: Select materials (Cement, Steel, Bricks are mandatory) → Click "Next"
- [ ] **Step 3**: Contact form appears

### 4. Test OTP Flow
- [ ] Enter 10-digit phone number (e.g., 9876543210)
- [ ] Click "Send OTP"
- [ ] Should see: "OTP sent successfully" alert
- [ ] Check phone for SMS code
- [ ] OTP input should be enabled

### 5. Test OTP Verification & Save
- [ ] Enter 6-digit OTP from SMS
- [ ] Click "Get My Estimate"
- [ ] Should see: "Verifying..." → "Saving..."
- [ ] Should see success alert
- [ ] Console should show: `✅ Estimate request saved successfully!`
- [ ] Form should reset and go back to Step 1

### 6. Verify Data in Firestore
- [ ] Go to Firebase Console
- [ ] Firestore Database → Data tab
- [ ] Should see `estimate_requests` collection
- [ ] Click on document → Verify all data is saved

## 🐛 Common Issues

### "Firebase Auth not initialized"
- Check browser console for script loading errors
- Verify Firebase SDK scripts are before firebase-config.js

### "Permission denied"
- Go to Firestore Database → Rules
- Make sure rules allow write: `allow write: if true;`

### OTP not received
- Verify phone number is correct (10 digits)
- Check Firebase Console → Authentication → Phone is enabled
- Check phone SMS inbox

### Form doesn't reset
- Check console for errors
- Verify `showStep(1)` function exists

## ✅ Success Indicators

When working correctly:
1. ✅ Firebase initializes
2. ✅ OTP sends successfully
3. ✅ OTP verifies
4. ✅ Data saves to Firestore
5. ✅ Form resets
6. ✅ Data visible in Firebase Console

