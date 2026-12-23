import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

export async function findIleId(code: string): Promise<string | null> { //aqui ele entra o codigo digitado pelo user, ja arrumado pelo normalize! informa que vai sair uma promise, string ou null
  if (code === "") {
    return null; //usuario nao digitou nada: retorna null para encerrar, sem ir ao banco
  }

  const snap = await getDoc(doc(db, "codes", code)); //aqui ele consulta o banco, passa o endereco que ele vai buscar ("db, codes, PEGA O CODE") e salva como snap

  if (!snap.exists()) { //aqui eh um boolean, ele informa se aquele codigo existe no banco "!" informa contrario, entao caso nao exista (podendo ter sido digitado errado tbm!) retorna null para encerrar
    return null; 
  }

  return snap.data().ileId; //aqui ele olha o snap, pega somente o ileId (ele pega o nome do ile que a pessoa escreveu e salva o Id unico efetivo daquele ile) e retorna para quem chamou a funcao
}