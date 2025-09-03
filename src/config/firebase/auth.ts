import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithRedirect, GoogleAuthProvider } from "firebase/auth";
import { auth } from "./clientApp";

//sign up with email and password
export async function signUpWithEmailAndPassword(email: string, password: string) {
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        return user;
    } catch (error) {
        console.error("Error signing up:", error);
        throw error;
    }

};

//sign in with email and password
export async function logInWithEmailAndPassword(email: string, password: string) {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        return user;
    } catch (error) {
        console.error("Error logging in:", error);
        throw error;
    }

};

//sign in with google
export async function logInWithGoogle() {
    try {
        const provider = new GoogleAuthProvider();
        const result = await signInWithRedirect(auth, provider);
        console.log("User Auth",result);
        const credential = GoogleAuthProvider.credentialFromResult(result);
        const token = credential?.accessToken;
    
        const user = result?.user;
        return [user,token];
    } catch (error) {
        console.error("Error logging in with Google:", error);
        // Handle Errors here.
        const errorCode = error.code;
        const errorMessage = error.message;
        // The email of the user's account used.
        const email = error.customData.email;
        // The AuthCredential type that was used.
        const credential = GoogleAuthProvider.credentialFromError(error);
        // ...
        throw error;
    }

};

//logout
export async function logout() {
    try {
        return auth.signOut();
    } catch (error) {
        console.error("Error signing out with Google", error);
    }
};

