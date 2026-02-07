import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet, Alert, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { collection, addDoc, query, where, onSnapshot, deleteDoc, doc, updateDoc } from 'firebase/firestore'; 
import { User } from 'firebase/auth'; 
import { db } from '../config/firebase';

// Kita buat palet warna pink di sini supaya gampang dipanggil
const PINK_THEME = {
  primary: '#FFB6C1',      // Pink Pastel (Tombol & Checkbox)
  background: '#FFF5F7',   // Background Putih Pinky
  header: '#FFC0CB',       // Pink Header
  card: '#FFFFFF',         // Putih bersih untuk kartu
  textDark: '#5D4037',     // Cokelat tua lembut untuk teks
  textLight: '#A88B8B',    // Abu-abu kecokelatan
  danger: '#FF6B6B',       // Merah pastel untuk hapus
};

interface HomeScreenProps { user: User; }
interface Todo { id: string; text: string; completed: boolean; createdAt?: any; }

export default function HomeScreen({ user }: HomeScreenProps) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputText, setInputText] = useState('');

  useEffect(() => {
    const q = query(collection(db, "todos"), where("userId", "==", user.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const todosData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Todo[];
      todosData.sort((a: any, b: any) => {
        const dateA = a.createdAt?.seconds ? a.createdAt.seconds : new Date(a.createdAt || 0).getTime();
        const dateB = b.createdAt?.seconds ? b.createdAt.seconds : new Date(b.createdAt || 0).getTime();
        return dateB - dateA;
      });
      setTodos(todosData);
    });
    return unsubscribe;
  }, [user.uid]);

  const handleAdd = async () => {
    if (!inputText.trim()) return;
    try {
      await addDoc(collection(db, "todos"), {
        text: inputText, 
        completed: false, 
        userId: user.uid, 
        createdAt: new Date()
      });
      setInputText('');
    } catch (error: any) {
      Alert.alert("Error", error.message);
    }
  };

  const handleToggle = async (id: string, status: boolean) => await updateDoc(doc(db, "todos", id), { completed: !status });
  const handleDelete = async (id: string) => await deleteDoc(doc(db, "todos", id));

  return (
    <View style={styles.container}>
      {/* StatusBar Pink */}
      <StatusBar barStyle="dark-content" backgroundColor={PINK_THEME.header} />
      
      {/* Header Pink Cantik */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Halo, Cantik! ✨</Text>
          <Text style={styles.subGreeting}>{user.email}</Text>
        </View>
        <TouchableOpacity style={styles.profileBtn}>
          <Text style={styles.profileInitial}>{user.email?.charAt(0).toUpperCase()}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Tugas Saya ({todos.length})</Text>
        
        <FlatList
          data={todos}
          keyExtractor={item => item.id}
          contentContainerStyle={{ paddingBottom: 100 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <TouchableOpacity 
                onPress={() => handleToggle(item.id, item.completed)} 
                style={[styles.checkBox, item.completed && styles.checkedBox]}
              >
                {item.completed && <Ionicons name="checkmark" size={16} color="white" />}
              </TouchableOpacity>

              <Text style={[styles.todoText, item.completed && styles.todoTextDone]}>
                {item.text}
              </Text>
              
              <TouchableOpacity onPress={() => handleDelete(item.id)}>
                <Ionicons name="trash-outline" size={20} color={PINK_THEME.danger} />
              </TouchableOpacity>
            </View>
          )}
        />
      </View>

      {/* Input Box dengan border pink tipis */}
      <View style={styles.inputContainer}>
        <TextInput 
          style={styles.input} 
          placeholder="Tulis rencana hari ini... 💕" 
          placeholderTextColor="#A88B8B"
          value={inputText} 
          onChangeText={setInputText} 
        />
        <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
          <Ionicons name="heart" size={24} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PINK_THEME.background },
  header: { 
    backgroundColor: PINK_THEME.header, padding: 25, paddingTop: 50, 
    borderBottomLeftRadius: 30, borderBottomRightRadius: 30, 
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    elevation: 4
  },
  greeting: { fontSize: 22, fontWeight: 'bold', color: '#5D4037' },
  subGreeting: { color: '#8E6E6E', fontSize: 12 },
  profileBtn: {
    width: 45, height: 45, borderRadius: 25, backgroundColor: '#FF8DA1', 
    justifyContent: 'center', alignItems: 'center' 
  },
  profileInitial: { color: 'white', fontWeight: 'bold', fontSize: 18 },
  
  content: { flex: 1, padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: PINK_THEME.textDark, marginBottom: 15 },
  
  card: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: PINK_THEME.card, 
    padding: 15, borderRadius: 20, marginBottom: 12, 
    shadowColor: '#FFC0CB', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4, elevation: 3 
  },
  checkBox: { 
    width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: PINK_THEME.primary, 
    marginRight: 15, justifyContent: 'center', alignItems: 'center' 
  },
  checkedBox: { backgroundColor: PINK_THEME.primary },
  todoText: { flex: 1, fontSize: 16, color: PINK_THEME.textDark },
  todoTextDone: { textDecorationLine: 'line-through', color: PINK_THEME.textLight },

  inputContainer: { 
    position: 'absolute', bottom: 20, left: 20, right: 20, 
    flexDirection: 'row', backgroundColor: 'white', padding: 8, 
    borderRadius: 25, elevation: 8, borderWidth: 1, borderColor: '#FFD1DC'
  },
  input: { flex: 1, paddingHorizontal: 15, fontSize: 16, color: '#5D4037' },
  addBtn: { 
    width: 50, height: 50, borderRadius: 25, backgroundColor: '#FF8DA1', 
    justifyContent: 'center', alignItems: 'center' 
  }
});