"use client"
import { useState, useEffect, createContext, useContext } from 'react'
import {
    onAuthStateChanged as _onAuthStateChanged,
    User,
} from "firebase/auth";
import { auth } from "@/config/firebase/clientApp";


type FirebaseContextType = {
    authUser: User | null;
    loading: boolean;
};
const FirebaseContext = createContext<FirebaseContextType>({
    authUser: null,
    loading: true
});

export function FireabseProvider({ children }: { children: React.ReactNode }) {
    const [authUser, setAuthUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
  
    const authStateChanged = async (authState : User | null) => {
      if (!authState) {
        setLoading(false)
        return;
      }
  
      setLoading(true)
  
  
      setAuthUser(authState);
      console.log("User is authenticated",authUser);
      setLoading(false);
  
    };
  
    const onAuthStateChanged = (cb: (authState: User | null) => Promise<void>) => {
        return _onAuthStateChanged(auth, cb);
     }
  
    useEffect(() => {
    
      const unsubscribe = onAuthStateChanged(authStateChanged);
      
      return () => unsubscribe();
    }, []);
  
    const firebaseData = {
      authUser,
      loading,
    };

    return <FirebaseContext.Provider value={firebaseData}>{children}</FirebaseContext.Provider>;
}

export const useFirebase = () => {
    const firebaseContext = useContext(FirebaseContext);
    if (!firebaseContext) {
        throw new Error("Firebase Context must be used within a FirebaseContext.Provider");
    }
    return firebaseContext;
};