import { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import { normalizeCode, signIn, authErrorMessage } from "../services/auth";
import { findIleId } from "../services/ile";
import { saveMember, getMember } from "../services/member";
import { saveSession } from "../services/session";

type Props = {
  onGoToRegister: () => void;
  onEnter:() => void;
}

export default function LoginScreen({onGoToRegister, onEnter}: Props) {
  //função da login screen, export torna ela public, default serve para importar sem chaves ???

  const [username, setUserName] = useState("");
  const [password, setPassword] = useState(""); //variavel com useState com set para alterar o valor
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleEnter() {// função async, informando que ele vai demorar para fazer o que tem pra fazer
    
        if (username.trim() === "" || password === "" || code.trim() === "") {
         Alert.alert("Faltou algo", "Preencha usuário, senha e código do ilê.");
          return;
        }

      setLoading(true);
      try {//try basicasso, para tudo que pode dar erro temos que usar o try
        const ileId = await findIleId(normalizeCode(code)); //cria a variavel que recebe a funcao que busca no BD o Id do Ile, e ja passa a funcao para normalizar o texto, vide auth.ts para entender a funcao 
        if (ileId === null) {
          Alert.alert("Código não encontrado", "Confira com o seu ilê."); //cria um alerta para caso nao seja encontrado no bd
          return;
          }//ele precisa garantir que o ileId nao vai estar vazio, senao da erro nas declaracoes dele posteriores
        
        
        const uid = await signIn(username,password,ileId);
        const member = await getMember(ileId, uid);

      if (member === null){
        Alert.alert("Cadastro não encontrado", "Faça o seu cadastro.");
        return;
      }
      await saveSession(ileId);
     

      onEnter();
    } catch (error) {
      console.log("Deu erro:", error);
      Alert.alert("Algo deu errado", authErrorMessage(error)); //catch para caso de algum erro nao quebrar o app executando tudo isso
    } finally{
      setLoading(false);
    }
  }

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 24, gap: 12 }}>
      <Text style={{ fontSize: 24 }}>Entrar no ilê</Text>
      <TextInput
        placeholder="Usuário"
        autoCapitalize="none"
        value={username}
        onChangeText={setUserName}
        style={{ borderWidth: 1, padding: 12 }}
      />
      <TextInput
        placeholder="Senha"
        secureTextEntry
        autoCapitalize="none"
        autoComplete="off"
        value={password}
        onChangeText={setPassword}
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
       disabled={loading} 
       />
       <Text onPress={onGoToRegister} style={{color:"blue",textAlign:"center", padding:12}}>
        Não tem cadastro? Não tem problema! Cadastre-se agora!
       </Text>
    </View>
  );
}
