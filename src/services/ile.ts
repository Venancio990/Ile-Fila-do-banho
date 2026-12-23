import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

export async function findIleId(code: string): Promise<string | null> {
  if (code === "") {
    return null;
  }

  const snap = await getDoc(doc(db, "codes", code));

  if (!snap.exists()) {
    return null;
  }

  return snap.data().ileId;
}