"use client"
import React from 'react'
import { Button } from './button'
import { logInWithGoogle } from '@/config/firebase/auth'
import { useFirebase } from '@/context/Firebase'

const GoogleAuth = () => {
    const handleAuth = async () => {
        try {
           const result = await logInWithGoogle();
           console.log(result);
        } catch (error) {
            console.error('Error logging in with Google:', error);
        }
    };
    const {authUser, loading} = useFirebase();
    console.log(authUser, loading);
  return (
    <Button onClick={handleAuth}>GoogleAuth</Button>
  )
}

export default GoogleAuth