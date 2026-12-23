import { useState } from "react";
import {Button, Text, TextInput, View} from "react-native";
import { normalizeCode } from "../services/auth";

export default function LoginScreen(){
    const[name, setName] = useState("");
    const[code, setCode] = useState("");
    
    function handleEnter(){
        console.log(name.trim(), normalizeCode(code));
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