import React, { createContext, useContext, useState, useCallback } from "react";

const AuthModalContext = createContext(null);

export function AuthModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [authMode, setAuthMode] = useState("signin"); // 'signin' | 'signup' | 'reset'
  const [role, setRole] = useState("user"); // 'user' | 'admin'

  const openAuthModal = useCallback((mode = "signin", initialRole = "user") => {
    setAuthMode(mode);
    setRole(initialRole);
    setIsOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  const value = {
    isOpen,
    authMode,
    role,
    openAuthModal,
    closeAuthModal,
    setAuthMode,
    setRole,
  };

  return (
    <AuthModalContext.Provider value={value}>
      {children}
    </AuthModalContext.Provider>
  );
}

export function useAuthModal() {
  const ctx = useContext(AuthModalContext);
  if (!ctx) {
    throw new Error("useAuthModal must be used inside an <AuthModalProvider>");
  }
  return ctx;
}