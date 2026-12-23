import { signInAnonymously } from "firebase/auth";
import { auth } from "../firebase";

export function normalizeCode(code: string): string{
    return code.trim().toUpperCase();
}

export async function signIn(): Promise<string> {
    const result = await signInAnonymously(auth);
    return result.user.uid;
}