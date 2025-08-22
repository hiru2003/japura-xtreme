import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app"
import { getAuth, Auth } from "firebase/auth"
import { getFirestore, Firestore } from "firebase/firestore"
import { getAnalytics, isSupported, Analytics } from "firebase/analytics"

const firebaseConfig = {
  apiKey: "AIzaSyAa9rLA7ubN5Icwi_j4h-okeVwXYyaR1Bw",
  authDomain: "japuraxtreme2.firebaseapp.com",
  projectId: "japuraxtreme2",
  storageBucket: "japuraxtreme2.firebasestorage.app",
  messagingSenderId: "563888744620",
  appId: "1:563888744620:web:1b9e95f94f014096379709",
  measurementId: "G-FN0EPXX7B4"
}

// Initialize Firebase with error handling
let app: FirebaseApp | null = null
let auth: Auth | null = null
let db: Firestore | null = null
let analytics: Analytics | null = null

try {
  // Validate configuration
  const requiredFields = ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId'] as const
  for (const field of requiredFields) {
    if (!firebaseConfig[field]) {
      throw new Error(`Firebase configuration missing required field: ${field}`)
    }
  }

  // Initialize app
  const existingApps = getApps()
  if (existingApps.length === 0) {
    app = initializeApp(firebaseConfig)
  } else {
    app = getApp()
  }

  // Initialize services
  if (app) {
    auth = getAuth(app)
    db = getFirestore(app)

    // Initialize Analytics (client-side only)
    if (typeof window !== 'undefined') {
      isSupported().then(yes => {
        if (yes && app) {
          analytics = getAnalytics(app)
        }
      }).catch(() => {
        // Analytics initialization failed silently
      })
    }
  }

} catch (error) {
  console.error('Firebase initialization failed:', error)
  // Don't throw error to prevent module loading failure
  // Services will be null and components can handle this
}

export { auth, db, analytics }
export default app