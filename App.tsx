import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import LoginScreen from "./src/screens/LoginScreen";
import QueueScreen from "./src/screens/QueueScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import { loadSavedMember } from "./src/services/session";
import type { Member } from "./src/types";

export default function App() {
  //função de renderização do app
  const [screen, setScreen] = useState<"login" | "register">("login");
  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);

  async function loadMember() {
    try{
      setMember(await loadSavedMember());
    }catch(error){
      console.log("Erro ao abrir:", error);
    }finally{
      setLoading(false);
    }
  }

  useEffect(() =>{
    loadMember();
  }, []);

  if (loading){
    return(
      <View style={{flex:1, justifyContent:"center"}}>
        <ActivityIndicator size="large"/>
      </View>
    );
  }

  if (member!== null){
    return(
      <QueueScreen
        member={member}
        onLogout={() => {
          setMember(null);
          setScreen("login");
        }}
        />
      );
  }

  if(screen === "register"){
    return <RegisterScreen onEnter={loadMember} onGoToLogin={() => setScreen("login")}/>
  }
  if(screen === "login"){
    return <LoginScreen onEnter={loadMember} onGoToRegister={() => setScreen("register")}/>
  }
  
}
