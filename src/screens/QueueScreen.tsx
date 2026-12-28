import { Text, View, Button } from "react-native";
import { logout } from "../services/session";
import type { Member, QueueEntry, QueueStatus } from "../types";
import { useState, useEffect } from "react";
import { Alert, FlatList } from "react-native";
import {
  joinQueue,
  leaveQueue,
  listenQueue,
  updateStatus,
  passTurn,
} from "../services/queue";

type Props = {
  member: Member;
  onLogout: () => void;
};

// Texto que aparece na tela para cada status do banco
const statusLabels: Record<QueueStatus, string> = {
  waiting: "Aguardando",
  called: "Chamado",
  on_the_way: "A caminho",
  in_bath: "No banho",
  done: "Terminou",
};

export default function QueueScreen({ member, onLogout }: Props) {
  const [loading, setLoading] = useState(false);
  const [entries, setEntries] = useState<QueueEntry[]>([]);
  // A vaga da pessoa logada, ou undefined se ela não está na fila
  const myEntry = entries.find((entry) => entry.memberId === member.id);
  const isMyTurn = entries[0]?.memberId === member.id;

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
      console.log(error);
      Alert.alert("Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLeave() {
    setLoading(true);
    try {
      await leaveQueue(member);
    } catch (e) {
      console.log(e);
      Alert.alert("Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  async function handleStatus(status: QueueStatus) {
    setLoading(true);
    try {
      await updateStatus(member, status);
    } catch (e) {
      console.log(e);
      Alert.alert("Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  async function handlePassTurn() {
    setLoading(true);
    try {
      await passTurn(member, entries);
    } catch (e) {
      console.log(e);
      Alert.alert("Tente novamente");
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
            {index + 1}º {item.memberName} - {statusLabels[item.status]}
          </Text>
        )}
        ListEmptyComponent={<Text>A fila está vazia.</Text>}
      />
      {!myEntry && (
        <Button
          title={loading ? "Entrando..." : "Entrar na fila"}
          onPress={handleJoin}
          disabled={loading}
        />
      )}
      {isMyTurn && myEntry?.status === "waiting" && (
        <>
          <Text style={{ fontSize: 20 }}>É a sua vez!</Text>
          <Button
            title="Estou a caminho"
            onPress={() => handleStatus("on_the_way")}
            disabled={loading}
          />
        </>
      )}
      {isMyTurn && myEntry?.status !== "in_bath" && (
        <Button
          title="Entrar no Banho"
          onPress={() => handleStatus("in_bath")}
          disabled={loading}
        />
      )}
      {isMyTurn && entries.length > 1 && myEntry?.status !== "in_bath" && (
        <Button
          title="Passar próximo na frente"
          onPress={handlePassTurn}
          disabled={loading}
        />
      )}
      {myEntry?.status === "in_bath" && (
        <Button title="Terminei" onPress={handleLeave} disabled={loading} />
      )}
      {myEntry && myEntry.status !== "in_bath" && (
        <Button
          title="Sair da fila"
          onPress={handleLeave}
          disabled={loading}
        />
      )}
      <Button title="Deslogar" onPress={handleLogout} />
    </View>
  );
}
