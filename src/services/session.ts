import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Member } from "../types";
import { getCurrentUid } from "./auth";
import { getMember } from "./member";


const ILE_KEY = "ileId";

export async function saveSession(ileId:string) {
    await AsyncStorage.setItem(ILE_KEY, ileId);
}

export async function loadSession(): Promise<string | null> {
    return await AsyncStorage.getItem(ILE_KEY);
    
}

export async function loadSavedMember(): Promise<Member | null>{
    const uid = await getCurrentUid();
    const ileId = await loadSession();

    if(uid === null || ileId === null){
        return null;
    }

    return await getMember(ileId, uid);
}