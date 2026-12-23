import { useEffect, useState } from "react";
import {Button, FlatList, Text, View} from "react-native";
import { signInAnonymously } from "firebase/auth";
import { addDoc, collection, onSnapshot, orderBy, query,serverTimestamp } from "firebase/firestore";
import { auth, db } from "./src/firebase";


type Item = {id: string, nome: string};

export default function App(){
  const [itens, setItens] = useState<Item[]>([]);

  useEffect(() =>{
      let parar: (() => void) | undefined;

      signInAnonymously(auth)
      .then(() =>{
        const q = query(collection(db, "teste"), orderBy("criadoEm"));
        parar = onSnapshot(q, (snap) => {
            setItens(snap.docs.map((d) => ({ id: d.id, nome: d.data().nome })));
        });
    })
    .catch(console.error);
  
  return () => parar?.();
  }, []);

  async function adicionar() {
    await addDoc(collection(db, "teste"), {
      nome: "Pessoa" + Math.floor(Math.random() * 100),
      criadoEm: serverTimestamp(),
    }); 
  }

   return (
    <View style={{ flex: 1, paddingTop: 80, paddingHorizontal: 20 }}>
      <Button title="Adicionar" onPress={adicionar} />
      <FlatList
        data={itens}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => <Text style={{ fontSize: 18 }}>{item.nome}</Text>}
      />
    </View>
  );
}

