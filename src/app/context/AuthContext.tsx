"use client";

import type { ApiSignInResponse } from "@/app/lib/api";
import { useState, createContext, useEffect, useContext } from "react";
import type { ReactNode } from "react";
import { setSession, clearSession, getSession } from "@/app/lib/session";

// Define the shape of the context value
export type AuthContextType = {
  session: ApiSignInResponse | null;
  login: (session: ApiSignInResponse) => void;
  logout: () => void;
  isReady: boolean;
};

// Create the context with a default value of null / creates the shared auth channel
const AuthContext = createContext<AuthContextType | null>(null);

// Create a provider component to wrap your application and provide the context value
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  //store the session changing state
  const [session, setAuthSession] = useState<ApiSignInResponse | null>(null);

  //states for Check if have we finished checking broswer storage
  const [isReady, setIsReady] = useState(false);

  //restore the saved session from local storage
  useEffect(() => {
    //read the saved session using getSession()
    const savedSession = getSession();

    //update React session state
    setAuthSession(savedSession);
    setIsReady(true);
  }, []);

  // save the session to local storage and upadte state
  const login = (session: ApiSignInResponse) => {
    setSession(session);
    setAuthSession(session);
  };

  // remove the session from local storage and update state
  const logout = () => {
    clearSession();
    setAuthSession(null);
  };

  //share the data and action with the children components
  return (
    <AuthContext.Provider value={{ isReady, session, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

//create custom hook to use the AuthContext
export const useAuth = () => {
  //read the nearest AuthContext value
  const context = useContext(AuthContext);

  //explain the problem if no provider wraps this component
  if (context === null) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  //give the calling component access to the shared values
  return context;
};
