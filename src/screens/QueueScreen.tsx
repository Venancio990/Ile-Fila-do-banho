import { Text, View, Button } from "react-native";
import { logout } from "../services/session";
import type { Member } from "../types";

type Props = {
  member: Member;
  onLogout: () => void;
};

export default function QueueScreen ({member, onLogout}: Props){
    async function handleLogout(){
        await logout();
        onLogout(); 
    }


   return (
    <View style={{ flex: 1, justifyContent: "center", padding: 24, gap: 12 }}>
      <Text style={{ fontSize: 24 }}>Axé, {member.name}!</Text>
      <Text>A fila vai aparecer aqui.</Text>
      <Button title="Sair" onPress={handleLogout} />
    </View>
  );
}