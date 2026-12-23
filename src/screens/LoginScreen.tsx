import { useState } from "react";
import {Alert, Button, Text, TextInput, View} from "react-native";
import { normalizeCode, signIn } from "../services/auth";
import { findIleId } from "../services/ile";

export default function LoginScreen(){
    const[name, setName] = useState("");
    const[code, setCode] = useState("");
    
    async function handleEnter() {
  try {
    await signIn();

    // 🎯 DESAFIO: complete o ???
    const ileId = await findIleId(normalizeCode(code));

    if (ileId === null) {
      Alert.alert("Código não encontrado", "Confira com o seu ilê.");
      return;
    }

    Alert.alert("Entrou!", "Ilê: " + ileId);
  } catch (error) {
    console.log("Deu erro:", error);
  }
}

    return(
        <View style={{ flex: 1, justifyContent: "center", padding: 24, gap: 12 }}>
      <Text style={{ fontSize: 24 }}>Entrar no ilê</Text>
      <TextInput
        placeholder="Seu nome"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, padding: 12 }}
      />
      <TextInput
        placeholder="Código do ilê"
        value={code}
        onChangeText={setCode}
        style={{ borderWidth: 1, padding: 12 }}
      />
      <Button title="Entrar" onPress={handleEnter} />
    </View>
    );
}