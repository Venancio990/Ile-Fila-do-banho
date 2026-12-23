import { signInAnonymously } from "firebase/auth";
import { auth } from "../firebase";

export function normalizeCode(code: string): string{ //funcao para normalizar o codigo do ile, ele transforma tudo em capslock
    return code.trim().toUpperCase();
}

export async function signIn(): Promise<string> { //funcao para o signin, ainda nao esta completa ja que esta logando como anonimante, mas enfim... ele da uma promise que vai chegar string
    const result = await signInAnonymously(auth); //salva como result o retorno do signinanonymously
    return result.user.uid; //retorna a funcao o result como uid do user
}

export async function getCurrentUid(): Promise<string | null> {
    await auth.authStateReady();

    if(auth.currentUser === null){
        return null;
    }
    return auth.currentUser.uid;
}