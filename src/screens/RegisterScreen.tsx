import { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import { authErrorMessage, normalizeCode, signUp } from "../services/auth";
import { findIleId } from "../services/ile";
import { saveMember } from "../services/member";
import { saveSession } from "../services/session";

type Props = {
  onGoToLogin:() => void;
  onEnter:() => void;
};

export default function RegisterScreen({onGoToLogin, onEnter}: Props) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);


async function handleRegister() {
    if(username.trim() ==="" || password === "" || code.trim() === ""){
        Alert.alert("Todos os campos são obrigatórios", "Preencha nome e senha.")
        return;
    }

    setLoading(true);

    try{
        const ileId = await findIleId(normalizeCode(code));

        if(ileId === null){
            Alert.alert("Código não encontrado", "Verifique com seu ilê");
            return;
        }

        const uid = await signUp(username, password,ileId);
        await saveMember(ileId, uid, username.trim());
        await saveSession(ileId);

        onEnter();
    }catch(error){
        console.log("ERRADO!!!!!!!", error);
        Alert.alert("Não deu certo", authErrorMessage(error));
    } finally{
        setLoading(false);
    }
}
return(
     <View style={{ flex: 1, justifyContent: "center", padding: 24, gap: 12 }}>
      <Text style={{ fontSize: 24 }}>Criar cadastro</Text>
      <TextInput
        placeholder="Usuário"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
        style={{ borderWidth: 1, padding: 12 }}
      />
      <TextInput
        placeholder="Senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
        autoComplete="off"
        style={{ borderWidth: 1, padding: 12 }}
      />
      <TextInput
        placeholder="Código do ilê"
        value={code}
        onChangeText={setCode}
        style={{ borderWidth: 1, padding: 12 }}
      />
      <Button
        title={loading ? "Cadastrando..." : "Cadastrar"}
        onPress={handleRegister}
        disabled={loading}
      />
      <Text onPress={onGoToLogin} style={{color:"blue",textAlign: "center", padding:12}}>
        Já tem cadastro? Entrar
      </Text>
    </View>
);

}