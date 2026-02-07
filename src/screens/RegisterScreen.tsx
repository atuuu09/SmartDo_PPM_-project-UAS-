import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ImageBackground, Image, ActivityIndicator, Alert, ScrollView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../config/firebase';

// Palet warna Pink Aesthetic
const PINK_THEME = {
  primary: '#FF8DA1',      // Pink Rose cerah
  background: '#FFF5F7',   // Putih pink lembut
  card: '#FFFFFF',         // Putih bersih
  inputBg: '#FFF0F3',      // Pink sangat muda
  textDark: '#5D4037',     // Cokelat tua lembut
  textLight: '#A88B8B',    // Abu-abu pinky
};

interface Props {
  onNavigate: (screen: 'WELCOME' | 'LOGIN') => void;
}

export default function RegisterScreen({ onNavigate }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleRegister = async () => {
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      Alert.alert("Hore! ✨", "Akun cantikmu berhasil dibuat!");
    } catch (error: any) {
      Alert.alert("Gagal Daftar", "Duh, ada yang salah nih. Coba cek lagi ya! 💕");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: PINK_THEME.background }}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      <ImageBackground source={require('../../assets/bg-login.jpg')} style={styles.headerBg}>
        <View style={StyleSheet.absoluteFillObject} />
        
        <TouchableOpacity style={styles.backBtn} onPress={() => onNavigate('WELCOME')}>
          <Ionicons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>
        
        <Image source={require('../../assets/logo.png')} style={styles.logoSmall} resizeMode="contain"/>
      </ImageBackground>

      <View style={styles.formContainer}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Join Us! ✨</Text>
          <Text style={styles.subtitle}>Create your account and start being fabulous</Text>

          <View style={styles.inputItem}>
            <Ionicons name="mail-outline" size={20} color={PINK_THEME.primary} />
            <TextInput 
              style={styles.input} 
              placeholder="Email Mahasiswa" 
              placeholderTextColor={PINK_THEME.textLight}
              value={email} onChangeText={setEmail} 
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputItem}>
            <Ionicons name="lock-closed-outline" size={20} color={PINK_THEME.primary} />
            <TextInput 
              style={styles.input} 
              placeholder="Password" 
              placeholderTextColor={PINK_THEME.textLight}
              value={password} onChangeText={setPassword} 
              secureTextEntry={!showPass} 
            />
            <TouchableOpacity onPress={() => setShowPass(!showPass)}>
              <Ionicons name={showPass ? "eye-off-outline" : "eye-outline"} size={20} color={PINK_THEME.textLight} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.btnPrimaryFull} onPress={handleRegister} disabled={loading}>
            {loading ? <ActivityIndicator color="white" /> : <Text style={styles.textWhiteBold}>REGISTER ❤️</Text>}
          </TouchableOpacity>

          <View style={styles.switchLine}>
            <Text style={{color: PINK_THEME.textLight}}>Sudah punya akun? </Text>
            <TouchableOpacity onPress={() => onNavigate('LOGIN')}>
              <Text style={styles.textLink}>Login di sini</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerBg: { height: 280, padding: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFC0CB' },
  backBtn: { position: 'absolute', top: 50, left: 20, zIndex: 10 },
  logoSmall: { width: 80, height: 80, marginTop: -20 },
  formContainer: { 
    flex: 1, 
    backgroundColor: PINK_THEME.card, 
    marginTop: -50, 
    borderTopLeftRadius: 40, 
    borderTopRightRadius: 40, 
    padding: 30,
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  title: { fontSize: 28, fontWeight: 'bold', color: PINK_THEME.textDark, textAlign: 'center', marginBottom: 5 },
  subtitle: { fontSize: 14, color: PINK_THEME.textLight, textAlign: 'center', marginBottom: 35 },
  inputItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: PINK_THEME.inputBg, 
    padding: 15, 
    borderRadius: 20, 
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#FFD1DC'
  },
  input: { flex: 1, marginLeft: 10, color: PINK_THEME.textDark, fontSize: 16 },
  btnPrimaryFull: { 
    backgroundColor: PINK_THEME.primary, 
    padding: 18, 
    borderRadius: 25, 
    alignItems: 'center', 
    marginTop: 20, 
    elevation: 6,
    shadowColor: PINK_THEME.primary, 
    shadowOpacity: 0.4, 
  },
  textWhiteBold: { color: 'white', fontWeight: 'bold', fontSize: 18, letterSpacing: 1 },
  switchLine: { flexDirection: 'row', justifyContent: 'center', marginTop: 25 },
  textLink: { color: PINK_THEME.primary, fontWeight: 'bold', textDecorationLine: 'underline' }
});