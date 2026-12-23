import { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import { normalizeCode, signIn } from "../services/auth";
import { findIleId } from "../services/ile";
import { saveMember } from "../services/member";
import { loadSavedMember, loadSession, saveSession } from "../services/session";

export default function LoginScreen() {
  //função da login screen, export torna ela public, default serve para importar sem chaves ???

  const [name, setName] = useState(""); //variavel com useState com set para alterar o valor
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleEnter() {// função async, informando que ele vai demorar para fazer o que tem pra fazer
  
    if(name.trim() === ""){
      Alert.alert("Faltou o nome", "Digite seu nome");
      return;
    }
    
    setLoading(true);
    
    try {//try basicasso, para tudo que pode dar erro temos que usar o try
      console.log("Ile salvo:", await loadSession());
      console.log("membro salvo: ", await loadSavedMember());
      const uid = await signIn();
      const ileId = await findIleId(normalizeCode(code)); //cria a variavel que recebe a funcao que busca no BD o Id do Ile, e ja passa a funcao para normalizar o texto, vide auth.ts para entender a funcao

      if (ileId === null) {
        Alert.alert("Código não encontrado", "Confira com o seu ilê."); //cria um alerta para caso nao seja encontrado no bd
        return;
      }

      await saveMember(ileId,uid, name.trim());
      await saveSession(ileId);

      Alert.alert("Entrou!", "Ilê: " + ileId); //e um para quando acha
    } catch (error) {
      console.log("Deu erro:", error);
      Alert.alert("Algo deu errado", "Tente novamente") //catch para caso de algum erro nao quebrar o app executando tudo isso
    } finally{
      setLoading(false);
    }
  }

  return (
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
      <Button
       title={loading ? "Entrando..." : "Entrar"}
       onPress={handleEnter}
       disabled={loading} />
    </View>
  );
}
