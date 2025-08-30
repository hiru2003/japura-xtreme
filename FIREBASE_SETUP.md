# Firebase Setup Guide for Japura Xtreme 2.0

## 🔥 Firebase Configuration

### 1. Create Environment Variables

Create a `.env.local` file in your project root with your Firebase configuration:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

### 2. Firebase Project Setup

1. **Go to [Firebase Console](https://console.firebase.google.com/)**
2. **Create a new project** or select your existing project
3. **Enable Authentication:**
   - Go to Authentication > Sign-in method
   - Enable Email/Password authentication
   - Enable Email verification (recommended)

4. **Set up Firestore Database:**
   - Go to Firestore Database
   - Create database in production mode
   - Choose a location (recommend: asia-southeast1 for Sri Lanka)
   - Set up security rules (see below)

### 3. Firestore Security Rules

Update your Firestore security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Users can read/write their own registration
    match /registrations/{registrationId} {
      allow read, write: if request.auth != null && request.auth.uid == registrationId;
    }
    
    // Allow read access to leaderboard (if needed)
    match /leaderboard/{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

### 4. Firebase Authentication Setup

1. **Enable Email/Password Authentication**
2. **Configure Email Templates** (optional):
   - Go to Authentication > Templates
   - Customize email verification template
   - Customize password reset template

### 5. Current Configuration

Your current Firebase config in `lib/firebase.ts`:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyAa9rLA7ubN5Icwi_j4h-okeVwXYyaR1Bw",
  authDomain: "japuraxtreme2.firebaseapp.com",
  projectId: "japuraxtreme2",
  storageBucket: "japuraxtreme2.firebasestorage.app",
  messagingSenderId: "563888744620",
  appId: "1:563888744620:web:1b9e95f94f014096379709",
  measurementId: "G-FN0EPXX7B4"
}
```

## 🚀 Features Implemented

### Registration Form Features:
- ✅ **Firebase Authentication** - User account creation
- ✅ **Firestore Database** - Team registration storage
- ✅ **Password Validation** - Minimum 6 characters
- ✅ **Email Validation** - Proper email format checking
- ✅ **Error Handling** - Specific Firebase error messages
- ✅ **User Profile** - Separate user document creation
- ✅ **Team Management** - Up to 4 team members
- ✅ **Form Validation** - Required fields checking

### Database Structure:
```
/users/{userId}
  - email: string
  - teamName: string
  - role: "team_leader"
  - createdAt: timestamp
  - lastLogin: timestamp

/registrations/{userId}
  - teamName: string
  - university: string
  - members: array
  - contactEmail: string
  - contactPhone: string
  - track: string
  - experience: string
  - motivation: string
  - userId: string
  - registeredAt: timestamp
  - status: "pending"
  - emailVerified: boolean
```

## Firebase local development setup

# Installing firebase cli
[Official documentation](https://firebase.google.com/docs/emulator-suite)
[Install firebase cli (Windows)](https://firebase.tools/bin/win/instant/latest)
[Install firebase cli (Linux)](https://firebase.tools/bin/linux/latest)



## 🔧 Testing the Setup

1. **Start the development server:**
   ```bash
   pnpm dev
   ```

2. **Navigate to registration page:**
   ```
   http://localhost:3000/register
   ```

3. **Test registration:**
   - Fill out the form
   - Create a password
   - Submit the form
   - Check Firebase Console for new user and registration

## 🛡️ Security Notes

- ✅ Environment variables are properly configured
- ✅ Firebase Auth handles user authentication
- ✅ Firestore rules protect user data
- ✅ Password validation implemented
- ✅ Email verification enabled
- ✅ Error handling for common issues

## 📧 Email Verification

The registration form now:
- Creates a Firebase user account
- Sends email verification automatically
- Stores registration data in Firestore
- Creates a user profile document
- Handles duplicate email errors
- Validates password strength

## 🎯 Next Steps

1. **Test the registration flow**
2. **Set up email templates** in Firebase Console
3. **Configure additional authentication methods** if needed
4. **Set up admin dashboard** for managing registrations
5. **Implement login functionality**
6. **Add password reset functionality**
