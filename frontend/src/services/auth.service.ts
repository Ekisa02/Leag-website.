import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  onAuthStateChanged,
  User as FirebaseUser,
} from 'firebase/auth';
import { auth, googleProvider } from './firebase';

export const authService = {
  signIn: async (email: string, password: string) => {
    const result = await signInWithEmailAndPassword(auth, email, password);
    return result.user;
  },

  signUp: async (email: string, password: string, displayName: string) => {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(result.user, { displayName });
    return result.user;
  },

  signInWithGoogle: async () => {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  },

  signOut: async () => {
    await signOut(auth);
  },

  onAuthStateChanged: (callback: (user: FirebaseUser | null) => void) => {
    return onAuthStateChanged(auth, callback);
  },

  getCurrentUser: () => auth.currentUser,
};

export const getAuthErrorMessage = (code: string): string => {
  const errors: Record<string, string> = {
    'auth/user-not-found': 'We could not find an account with that email. Please check your details or create an account.',
    'auth/wrong-password': 'That password is incorrect. Please try again or reset your password.',
    'auth/email-already-in-use': 'An account with this email already exists. Try signing in instead.',
    'auth/weak-password': 'Please choose a stronger password — at least 6 characters.',
    'auth/invalid-email': 'That email address does not look right. Please check and try again.',
    'auth/too-many-requests': 'Too many attempts. Please wait a moment before trying again.',
    'auth/network-request-failed': 'Connection issue. Please check your internet and try again.',
    'auth/popup-closed-by-user': 'The sign-in window was closed. Please try again.',
    'auth/cancelled-popup-request': 'Sign-in was cancelled. Please try again.',
    'auth/invalid-credential': 'We could not sign you in. Please check your details and try again.',
  };
  return errors[code] || 'Something went wrong. Please try again.';
};
