import {createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { FirebaseError } from "firebase/app";

export function normalizeCode(code: string): string{ //funcao para normalizar o codigo do ile, ele transforma tudo em capslock
    return code.trim().toUpperCase();
}

export async function signIn(username:string, password:string, ileId:string): Promise<string> { //funcao para o signin, ainda nao esta completa ja que esta logando como anonimante, mas enfim... ele da uma promise que vai chegar string
    const result = await signInWithEmailAndPassword(auth, usernameToEmail(username,ileId), password); //salva como result o retorno do signinanonymously
    return result.user.uid; //retorna a funcao o result como uid do user
}

export async function getCurrentUid(): Promise<string | null> {
    await auth.authStateReady();

    if(auth.currentUser === null){
        return null;
    }
    return auth.currentUser.uid;
}

export function usernameToEmail(username:string, ileId:string): string{
    return username.trim().toLowerCase() + "@" + ileId+ ".ile-fila.example.com";
}

export async function signUp(username: string, password:string, ileId:string): Promise<string>{
    const result = await createUserWithEmailAndPassword(auth, usernameToEmail(username,ileId), password)
    return result.user.uid;

}

export function authErrorMessage(error: unknown): string {
  if (!(error instanceof FirebaseError)) {
    return "Tente novamente.";
  }

  if (error.code === "auth/email-already-in-use") {
    return "Esse usuário já existe. Escolha outro.";
  }
  if (error.code === "auth/weak-password") {
    return "A senha precisa ter 6 caracteres ou mais.";
  }
  if (error.code === "auth/invalid-email") {
    return "O usuário não pode ter espaço nem acento.";
  }
  if(error.code === "auth/invalid-credential"){
    return "Usuário ou senha incorretos."
  }

  return "Tente novamente.";
}