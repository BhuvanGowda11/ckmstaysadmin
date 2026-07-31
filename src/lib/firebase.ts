import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { getAnalytics, isSupported } from 'firebase/analytics';

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCifjx3b5gG4YwvmInYSNpALodxg1FBkVg",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "malnad-stay.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "malnad-stay",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "malnad-stay.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "644943329448",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:644943329448:web:b07c86e59f5dfab928ea9d",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-2VS9Z9BHD9"
};

export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

export const app = isFirebaseConfigured
  ? (!getApps().length ? initializeApp(firebaseConfig) : getApp())
  : (!getApps().length ? initializeApp({ apiKey: "demo-key", projectId: "demo-project" }) : getApp());

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export const analyticsPromise = isSupported().then(supported => supported ? getAnalytics(app) : null).catch(() => null);

// Helper to sanitize objects for Firestore (removes undefined values that cause setDoc errors)
export function sanitizeForFirestore<T>(obj: T): T {
  if (obj === null || obj === undefined) {
    return obj;
  }
  if (Array.isArray(obj)) {
    return obj.map(item => sanitizeForFirestore(item)) as unknown as T;
  }
  if (typeof obj === 'object') {
    const cleaned: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(obj)) {
      if (value !== undefined) {
        cleaned[key] = sanitizeForFirestore(value);
      }
    }
    return cleaned as T;
  }
  return obj;
}

// Automatically ensure a Firebase Auth user session exists
export async function ensureAnonymousAuth() {
  if (!isFirebaseConfigured) return;
  try {
    if (!auth.currentUser) {
      const userCred = await signInAnonymously(auth);
      console.log("Firebase Anonymous Auth initialized:", userCred.user.uid);
    }
  } catch (err) {
    console.warn("Firebase Anonymous Auth warning:", err);
  }
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
  };
}

export let isPermissionBlocked = false;

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errMessage = error instanceof Error ? error.message : String(error);
  const errInfo: FirestoreErrorInfo = {
    error: errMessage,
    authInfo: {
      userId: auth.currentUser?.uid || null,
      email: auth.currentUser?.email || null,
      emailVerified: auth.currentUser?.emailVerified || null,
    },
    operationType,
    path
  };

  if (errMessage.includes('permission') || errMessage.includes('Missing or insufficient')) {
    isPermissionBlocked = true;
  }
  return errInfo;
}

// Helper function to test connection
export async function testFirebaseConnection() {
  if (!isFirebaseConfigured) return false;
  try {
    await getDocFromServer(doc(db, 'system', 'connection_test'));
    return true;
  } catch (error) {
    return false;
  }
}

// Firebase Storage file upload helper
export async function uploadImageToStorage(file: File, folderPath: string = 'images'): Promise<string> {
  if (!isFirebaseConfigured) {
    throw new Error('Firebase Storage is not configured.');
  }
  const filename = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
  const storageRef = ref(storage, `${folderPath}/${filename}`);
  const snapshot = await uploadBytes(storageRef, file);
  const downloadUrl = await getDownloadURL(snapshot.ref);
  return downloadUrl;
}

