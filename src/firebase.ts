import { initializeApp, getApps, getApp } from 'firebase/app'
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged, User } from 'firebase/auth'
import { getFirestore, doc, setDoc, onSnapshot } from 'firebase/firestore'
import { getAnalytics, isSupported } from 'firebase/analytics'
import { PortfolioData } from './types/portfolio'
import { defaultPortfolioData } from './data/defaultPortfolioData'

// ── Firebase Configuration ──────────────────────────────────────────────────
export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyBJpyHGjx7eWUKWtZB3-WyD-12-KBJPwFk',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'project-test-9bd48.firebaseapp.com',
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL || 'https://project-test-9bd48-default-rtdb.firebaseio.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'project-test-9bd48',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'project-test-9bd48.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '211338110281',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:211338110281:web:a0513b801ebfab5afc6698',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-SS6RR7E081',
}

export const isFirebaseConfigured =
  Boolean(firebaseConfig.apiKey) &&
  firebaseConfig.apiKey !== 'YOUR_API_KEY' &&
  Boolean(firebaseConfig.projectId) &&
  firebaseConfig.projectId !== 'YOUR_PROJECT_ID'

export const COLLECTION_NAME = 'Yazan'
export const DOCUMENT_NAME = 'content'
export const LOCAL_STORAGE_KEY = 'yazan_portfolio_cms_data'

// ── Initialize App ──────────────────────────────────────────────────────────
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp()
export const auth = getAuth(app)
export const db = getFirestore(app)

// ── Analytics (Safe Initialization) ─────────────────────────────────────────
export let analytics: ReturnType<typeof getAnalytics> | null = null
if (typeof window !== 'undefined' && isFirebaseConfigured) {
  isSupported().then((supported) => {
    if (supported && firebaseConfig.measurementId) {
      try {
        analytics = getAnalytics(app)
      } catch (err) {
        console.warn('Firebase Analytics init warning:', err)
      }
    }
  }).catch(() => {})
}

// ── Local Storage Fallback Helpers ──────────────────────────────────────────
export function getLocalPortfolioData(): PortfolioData {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      return {
        ...defaultPortfolioData,
        ...parsed,
        hero: {
          ...defaultPortfolioData.hero,
          ...(parsed.hero || {}),
          avatar: parsed.hero?.avatar !== undefined ? parsed.hero.avatar : (defaultPortfolioData.hero.avatar || null),
        },
      }
    }
  } catch (err) {
    console.warn('Failed to load local portfolio storage fallback:', err)
  }
  return defaultPortfolioData
}

export function saveLocalPortfolioData(data: PortfolioData): void {
  try {
    const dataWithTimestamp = {
      ...data,
      lastUpdated: new Date().toISOString(),
    }
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(dataWithTimestamp))
  } catch (err) {
    console.error('Error saving local portfolio storage:', err)
  }
}

// ── Firestore Realtime Sync & Save ─────────────────────────────────────────
export function subscribeToPortfolioContent(
  onData: (data: PortfolioData, isLiveFromFirestore: boolean) => void,
  onError?: (error: Error) => void
): () => void {
  // Deliver immediate local storage fallback
  const initialLocal = getLocalPortfolioData()
  onData(initialLocal, false)

  if (!isFirebaseConfigured) {
    return () => {}
  }

  const contentDocRef = doc(db, COLLECTION_NAME, DOCUMENT_NAME)

  const unsubscribe = onSnapshot(
    contentDocRef,
    (snapshot) => {
      if (snapshot.exists()) {
        const firestoreData = snapshot.data() as PortfolioData
        const merged: PortfolioData = {
          ...defaultPortfolioData,
          ...firestoreData,
          hero: {
            ...defaultPortfolioData.hero,
            ...(firestoreData.hero || {}),
            avatar: firestoreData.hero?.avatar !== undefined ? firestoreData.hero.avatar : (initialLocal.hero?.avatar || null),
          },
        }
        saveLocalPortfolioData(merged)
        onData(merged, true)
      } else {
        // Seed initial data if doc doesn't exist yet
        savePortfolioDataToFirestore(initialLocal).catch(() => {})
        onData(initialLocal, false)
      }
    },
    (err) => {
      console.warn('Firestore snapshot listener: operating in local fallback mode', err)
      if (onError) onError(err)
      onData(getLocalPortfolioData(), false)
    }
  )

  return unsubscribe
}

export async function savePortfolioDataToFirestore(data: PortfolioData): Promise<boolean> {
  const updatedData: PortfolioData = {
    ...data,
    lastUpdated: new Date().toISOString(),
  }
  // Save locally first for instant UI response
  saveLocalPortfolioData(updatedData)

  if (!isFirebaseConfigured) {
    return false
  }

  try {
    const contentDocRef = doc(db, COLLECTION_NAME, DOCUMENT_NAME)
    await setDoc(contentDocRef, updatedData, { merge: true })
    return true
  } catch (err) {
    console.warn('Could not write to Firestore (operating in offline fallback mode):', err)
    return false
  }
}

// ── File to Base64 Data URL Helpers ─────────────────────────────────────────
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = (error) => reject(error)
  })
}

/**
 * Resizes and compresses image files using Canvas to ensure Base64 string remains lightweight (< 100KB)
 * preventing Firestore 1MB document size limit failures.
 */
export function fileToBase64Compressed(
  file: File,
  maxWidth = 600,
  maxHeight = 600,
  quality = 0.82
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = (event) => {
      const img = new Image()
      img.src = event.target?.result as string
      img.onload = () => {
        const canvas = document.createElement('canvas')
        let width = img.width
        let height = img.height

        if (width > maxWidth || height > maxHeight) {
          if (width > height) {
            height = Math.round((height * maxWidth) / width)
            width = maxWidth
          } else {
            width = Math.round((width * maxHeight) / height)
            height = maxHeight
          }
        }

        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          resolve(event.target?.result as string)
          return
        }
        ctx.drawImage(img, 0, 0, width, height)
        const compressedBase64 = canvas.toDataURL('image/jpeg', quality)
        resolve(compressedBase64)
      }
      img.onerror = (err) => reject(err)
    }
    reader.onerror = (err) => reject(err)
  })
}

// ── Auth Exports ────────────────────────────────────────────────────────────
export { signInWithEmailAndPassword, signOut, onAuthStateChanged }
export type { User }
