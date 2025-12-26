# Firestore Database Setup Guide

## Step 1: Enable Firestore Database

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **shribharathconstruction**
3. Go to **Firestore Database** in the left menu
4. Click **Create Database**
5. Choose **Start in test mode** (for development) or **Production mode** (for production)
6. Select a location (choose closest to your users, e.g., `asia-south1` for India)
7. Click **Enable**

## Step 2: Set Up Security Rules

Go to **Firestore Database** > **Rules** tab and update the rules:

### For Development (Test Mode):
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /estimate_requests/{document=**} {
      allow read, write: if true;
    }
  }
}
```

### For Production (Recommended):
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /estimate_requests/{document=**} {
      // Only allow authenticated users to write
      allow write: if request.auth != null;
      // Only allow reading own documents or admin access
      allow read: if request.auth != null && 
                     (request.auth.uid == resource.data.uid || 
                      request.auth.token.admin == true);
    }
  }
}
```

## Step 3: Data Structure

The estimate requests will be stored in the `estimate_requests` collection with the following structure:

```javascript
{
  // Contact Information
  name: "John Doe",
  mobile: "9876543210",
  email: "john@example.com",
  phoneVerified: true,
  uid: "firebase-user-id",
  phoneNumber: "+919876543210",
  
  // Project Details
  city: "Chennai",
  slabArea: "1500",
  floors: "2",
  foundation: "RCC",
  
  // Selected Materials
  materials: {
    cement: {
      selected: true,
      brand: "UltraTech Cement",
      materialName: "Cement"
    },
    steel: {
      selected: true,
      brand: "Tata TMT",
      materialName: "Steel"
    }
    // ... more materials
  },
  
  materialDetails: {
    cement: {
      name: "Cement",
      brand: "UltraTech Cement",
      isMandatory: true
    }
    // ... more details
  },
  
  // Metadata
  timestamp: Firestore.Timestamp,
  createdAt: "2025-01-04T12:00:00.000Z",
  status: "pending",
  source: "estimate_calculator"
}
```

## Step 4: View Data in Firebase Console

1. Go to **Firestore Database** > **Data** tab
2. You'll see the `estimate_requests` collection
3. Click on any document to view the full data
4. You can filter, sort, and export the data

## Step 5: Enable Phone Authentication

1. Go to **Authentication** > **Sign-in method**
2. Enable **Phone** provider
3. Add authorized domains if needed

## Step 6: Test the Integration

1. Fill out the estimate form
2. Enter phone number and verify OTP
3. Submit the form
4. Check Firestore Database to see the saved data

## Querying Data

You can query the data in Firebase Console or use Firebase Admin SDK:

```javascript
// Get all pending requests
db.collection('estimate_requests')
  .where('status', '==', 'pending')
  .orderBy('timestamp', 'desc')
  .get();

// Get requests by city
db.collection('estimate_requests')
  .where('city', '==', 'Chennai')
  .get();
```

## Exporting Data

1. Go to **Firestore Database** > **Data** tab
2. Click the **Export** button
3. Choose export format (JSON, CSV)
4. Download the file

## Important Notes

- **Quota**: Firestore has free tier limits. Check pricing for production use.
- **Security**: Always set proper security rules before going to production.
- **Indexes**: Firestore may require composite indexes for complex queries.
- **Backup**: Regularly export your data for backup purposes.

