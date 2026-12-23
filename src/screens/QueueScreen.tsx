import { Text, View, Button } from "react-native";
import { logout } from "../services/session";
import type { Member, QueueEntry } from "../types";
import { useState, useEffect } from "react";
import { Alert, FlatList } from "react-native";
import { joinQueue, listenQueue } from "../services/queue";

type Props = {
  member: Member;
  onLogout: () => void;
};

export default function QueueScreen({ member, onLogout }: Props) {
  const [loading, setLoading] = useState(false);
  const [entries, setEntries] = useState<QueueEntry[]>([]);

  useEffect(() => {
    return listenQueue(member.ileId, setEntries);
  }, [member.ileId]);

  async function handleJoin() {
    setLoading(true);
    try {
      const joined = await joinQueue(member);

      if (joined) {
        Alert.alert("Você entrou na fila!");
      } else {
        Alert.alert("Você já está na fila.");
      }
    } catch (error) {
      Alert.alert("Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    await logout();
    onLogout();
  }

  return (
    <View
      style={{
        flex: 1,
        paddingTop: 80,
        paddingBottom: 40,
        paddingHorizontal: 24,
        gap: 12,
      }}
    >
      <Text style={{ fontSize: 24 }}>Axé, {member.name}!</Text>
      <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <Text style={{ fontSize: 18, paddingVertical: 8 }}>
            {index + 1}º {item.memberName}
          </Text>
        )}
        ListEmptyComponent={<Text>A fila está vazia.</Text>}
      />
      <Button
        title={loading ? "Entrando..." : "Entrar na fila"}
        onPress={handleJoin}
        disabled={loading}
      />
      <Button title="Sair" onPress={handleLogout} />
    </View>
  );
}
