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
import axios from "axios";
import LoadingSpiner from "../Shared/LoadingSpiner";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  const googleProvider = new GoogleAuthProvider();
  const handleGoogleLogin = () => {
    return signInWithPopup(auth, googleProvider);
  };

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
    setUser(null);
    localStorage.removeItem("token");
    setLoading(false);
    return signOut(auth);
  };

  // Track auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user?.email) {
        try {
          // Make sure the API URL ends with a '/'
          const response = await axios.post(
            `${import.meta.env.VITE_API_URL}jwt`,
            {
              email: user.email,
            }
          );
          localStorage.setItem("token", response.data.token);
        } catch (error) {
          console.error("Error getting JWT:", error);
        }
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <LoadingSpiner />;
  }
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
