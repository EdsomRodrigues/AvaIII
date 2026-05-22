import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  ActivityIndicator,
} from "react-native";
import { db } from "./firebaseConfig";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
} from "firebase/firestore";

export default function App() {
  const [task, setTask] = useState("");
  const [legend, setLegend] = useState(""); // Novo estado para a legenda
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  // READ: Listagem em tempo real (Firestore)
  useEffect(() => {
    const q = query(collection(db, "tarefas"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(
      q,
      (querySnapshot) => {
        const list = [];
        querySnapshot.forEach((doc) => {
          list.push({ ...doc.data(), id: doc.id });
        });
        setTasks(list);
        setLoading(false);
      },
      (error) => {
        console.error("Erro ao buscar dados: ", error);
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, []);

  // CREATE: Inserção de dados com Título e Legenda no Firestore
  const handleAddTask = async () => {
    if (task.trim() === "") return;

    try {
      await addDoc(collection(db, "tarefas"), {
        title: task,
        legend: legend, // Salvando a legenda no banco de dados
        createdAt: new Date(),
      });
      setTask(""); // Limpa o campo de título
      setLegend(""); // Limpa o campo de legenda
    } catch (e) {
      console.error("Erro ao adicionar documento: ", e);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Lista de Tarefas - UNISUAM</Text>

      {/* Formulário de Inserção */}
      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="Título da tarefa..."
          value={task}
          onChangeText={(text) => setTask(text)}
        />
        <TextInput
          style={[styles.input, styles.legendInput]}
          placeholder="Legenda ou descrição curta..."
          value={legend}
          onChangeText={(text) => setLegend(text)}
        />
        <TouchableOpacity style={styles.button} onPress={handleAddTask}>
          <Text style={styles.buttonText}>Adicionar Tarefa</Text>
        </TouchableOpacity>
      </View>

      {/* Listagem de Dados */}
      {loading ? (
        <ActivityIndicator size="large" color="#0056b3" />
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.taskItem}>
              <Text style={styles.taskTitle}>{item.title}</Text>
              {item.legend ? (
                <Text style={styles.taskLegend}>{item.legend}</Text>
              ) : null}
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              Nenhuma tarefa cadastrada ainda.
            </Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

// Interface Atualizada e Organizada
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    marginBottom: 20,
  },
  formContainer: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  input: {
    backgroundColor: "#f9f9f9",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#eee",
    fontSize: 16,
    marginBottom: 10,
  },
  legendInput: {
    fontSize: 14,
    color: "#666",
  },
  button: {
    backgroundColor: "#0056b3",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: 6,
    marginTop: 5,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  taskItem: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#eee",
    elevation: 1,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  taskLegend: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
    fontStyle: "italic",
  },
  emptyText: {
    textAlign: "center",
    color: "#888",
    marginTop: 20,
  },
});
