import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ImageBackground, Image, ActivityIndicator, Alert, ScrollView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../config/firebase';

// Palet warna Pink Aesthetic
const PINK_THEME = {
  primary: '#FF8DA1',      // Pink Rose cerah untuk tombol
  background: '#FFF5F7',   // Putih pink lembut
  card: '#FFFFFF',         // Putih bersih untuk form
  inputBg: '#FFF0F3',      // Pink sangat muda untuk kolom input
  textDark: '#ef9d85',     // Cokelat tua lembut
  textLight: '#A88B8B',    // Abu-abu kecokelatan
};

interface Props {
  onNavigate: (screen: 'WELCOME' | 'REGISTER') => void;
}

export default function LoginScreen({ onNavigate }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error: any) {
      Alert.alert("Gagal Login", "Email atau password salah ya, Cantik! 💕");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: PINK_THEME.background }}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      {/* Bagian Atas dengan Background Image */}
      <ImageBackground source={require('../../assets/bg-login.jpg')} style={styles.headerBg}>
        {/* Overlay agar gambar lebih soft dan pinky */}
        <View style={StyleSheet.absoluteFillObject} />
        
        <TouchableOpacity style={styles.backBtn} onPress={() => onNavigate('WELCOME')}>
          <Ionicons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>
        
        <Image source={require('../../assets/logo.png')} style={styles.logoSmall} resizeMode="contain"/>
      </ImageBackground>

      {/* Form Container */}
      <View style={styles.formContainer}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Hello, Beautiful! ✨</Text>
          <Text style={styles.subtitle}>Login to stay productive and fabulous</Text>

          {/* Input Email */}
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

          {/* Input Password */}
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

          {/* Tombol Login */}
          <TouchableOpacity style={styles.btnPrimaryFull} onPress={handleLogin} disabled={loading}>
            {loading ? <ActivityIndicator color="white" /> : <Text style={styles.textWhiteBold}>LOGIN ❤️</Text>}
          </TouchableOpacity>

          {/* Switch Ke Register */}
          <View style={styles.switchLine}>
            <Text style={{color: PINK_THEME.textLight}}>Belum punya akun? </Text>
            <TouchableOpacity onPress={() => onNavigate('REGISTER')}>
              <Text style={styles.textLink}>Daftar di sini ya</Text>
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
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10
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
    shadowColor: PINK_THEME.primary, 
    shadowOpacity: 0.4, 
    shadowRadius: 8, 
    elevation: 6 
  },
  textWhiteBold: { color: 'white', fontWeight: 'bold', fontSize: 18, letterSpacing: 1 },
  
  switchLine: { flexDirection: 'row', justifyContent: 'center', marginTop: 25 },
  textLink: { color: PINK_THEME.primary, fontWeight: 'bold', textDecorationLine: 'underline' }
});