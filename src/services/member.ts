import {doc, getDoc, updateDoc,setDoc} from "firebase/firestore";
import { db } from "../firebase";
import { Member } from "../types";

export function normalizeName(name:string): string{
    return name.trim().toLowerCase();
}

export async function saveMember(ileId: string, uid: string, name: string): Promise<void>{
    const ref = doc(db, "iles", ileId, "members", uid);
    const snap = await getDoc(ref);

    if(snap.exists()){
        await updateDoc(ref, {name: name});
        return;
    }

    await setDoc(ref, {name:name, role:"user"});
}

export async function getMember(ileId:string, uid: string): Promise<Member | null> {
    const snap = await getDoc(doc(db, "iles", ileId, "members", uid));

    if(!snap.exists()){
        return null;
    }

    return { id:uid, name: snap.data().name, role: snap.data().role};
    
}