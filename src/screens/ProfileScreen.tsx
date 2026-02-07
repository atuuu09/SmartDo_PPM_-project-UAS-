import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { signOut, User } from 'firebase/auth'; 
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { auth, db } from '../config/firebase';

// Palet warna Pink Aesthetic senada
const PINK_THEME = {
  primary: '#FF8DA1',      // Pink Rose cerah
  background: '#FFF5F7',   // Putih pink lembut
  card: '#FFFFFF',         // Putih bersih
  header: '#FFC0CB',       // Pink pastel
  textDark: '#5D4037',     // Cokelat tua lembut
  textLight: '#A88B8B',    // Abu-abu pinky
  danger: '#FF6B6B',       // Merah pastel lembut
};

interface ProfileScreenProps {
  user: User;
}

export default function ProfileScreen({ user }: ProfileScreenProps) {
  const [taskCount, setTaskCount] = useState<number>(0);

  useEffect(() => {
    const q = query(collection(db, "todos"), where("userId", "==", user.uid));
    const unsubscribe = onSnapshot(q, snap => setTaskCount(snap.size));
    return unsubscribe;
  }, [user.uid]);

  return (
    <View style={styles.container}>
      {/* Status bar agar serasi */}
      <StatusBar barStyle="dark-content" backgroundColor={PINK_THEME.background} />

      {/* Lingkaran Avatar yang lebih soft */}
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {user.email ? user.email.charAt(0).toUpperCase() : 'U'}
        </Text>
      </View>
      
      <Text style={styles.email}>{user.email}</Text>
      <Text style={styles.roleTag}>Mahasiswa Produktif ✨</Text>
      
      {/* Kartu Statistik */}
      <View style={styles.statCard}>
        <Ionicons name="heart" size={24} color={PINK_THEME.primary} style={{ marginBottom: 5 }} />
        <Text style={styles.statNum}>{taskCount}</Text>
        <Text style={styles.statLabel}>Total Tugas Cantikmu</Text>
      </View>

      {/* Tombol Logout */}
      <TouchableOpacity style={styles.logoutBtn} onPress={() => signOut(auth)}>
        <Ionicons name="log-out-outline" size={22} color="white" />
        <Text style={styles.logoutText}>LOGOUT</Text>
      </TouchableOpacity>
      
      <Text style={styles.footerText}>SmartDo v1.0 • Made with ❤️</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
    backgroundColor: PINK_THEME.background,
    padding: 20
  },
  avatar: { 
    width: 120, 
    height: 120, 
    borderRadius: 60, 
    backgroundColor: PINK_THEME.header, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 15,
    borderWidth: 4,
    borderColor: 'white',
    elevation: 5,
    shadowColor: PINK_THEME.primary,
    shadowOpacity: 0.3,
    shadowRadius: 10
  },
  avatarText: { 
    fontSize: 50, 
    color: 'white', 
    fontWeight: 'bold' 
  },
  email: { 
    fontSize: 18, 
    fontWeight: '600',
    color: PINK_THEME.textDark, 
    marginBottom: 5 
  },
  roleTag: {
    fontSize: 14,
    color: PINK_THEME.primary,
    fontWeight: 'bold',
    marginBottom: 35,
    backgroundColor: '#FFE4E9',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 15,
    overflow: 'hidden'
  },
  statCard: { 
    backgroundColor: PINK_THEME.card, 
    padding: 25, 
    borderRadius: 25, 
    alignItems: 'center', 
    width: '85%', 
    marginBottom: 40, 
    elevation: 8,
    shadowColor: PINK_THEME.header,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    borderWidth: 1,
    borderColor: '#FFD1DC'
  },
  statNum: { 
    fontSize: 36, 
    fontWeight: 'bold', 
    color: PINK_THEME.primary 
  },
  statLabel: { 
    color: PINK_THEME.textLight,
    fontSize: 14,
    marginTop: 5
  },
  logoutBtn: { 
    flexDirection: 'row', 
    backgroundColor: PINK_THEME.danger, 
    padding: 16, 
    borderRadius: 25, 
    width: '70%', 
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: PINK_THEME.danger,
    shadowOpacity: 0.4,
    shadowRadius: 5
  },
  logoutText: { 
    color: 'white', 
    fontWeight: 'bold', 
    marginLeft: 10,
    fontSize: 16,
    letterSpacing: 1
  },
  footerText: {
    position: 'absolute',
    bottom: 30,
    color: PINK_THEME.textLight,
    fontSize: 12
  }
});