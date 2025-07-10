import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import React, { createContext, useEffect, useState } from "react";
import { auth } from "./../Firebase.init";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Start with null instead of an empty array

  const [loading, setLoading] = useState(true);

  // Google Login and Register
  const googleProvider = new GoogleAuthProvider();
  const handleGoogleLogin = () => {
    return signInWithPopup(auth, googleProvider);
  };

  // Email/Password Registration
  const handleloginwitheamil = async (email, password, name, photoURL = "") => {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await updateProfile(userCredential.user, {
      displayName: name,
      photoURL,
    });

    setUser({ ...userCredential.user, displayName: name, photoURL });

    return userCredential;
  };

  // Email/Password Login
  const handleEmailLogin = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };
  // 🔴 Logout Function
  const logout = () => {
    setLoading(true);
    return signOut(auth);
  };

  // Track auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false); // stop loading when user data is fetched
    });

    return () => unsubscribe();
  }, []);

  const ContextInfo = {
    handleGoogleLogin,
    handleloginwitheamil,
    handleEmailLogin,
    loading,
    setLoading,
    user,
    setUser,
    logout,
  };

  return (
    <AuthContext.Provider value={ContextInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
