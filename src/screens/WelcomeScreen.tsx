import React from 'react';
import { View, Text, TouchableOpacity, ImageBackground, Image, StyleSheet, StatusBar } from 'react-native';

// Palet warna Pink Aesthetic (Konsisten dengan screen lainnya)
const PINK_THEME = {
  primary: '#FF8DA1',      // Pink Rose cerah
  background: '#FFF5F7',   // Putih pink lembut
  textDark: '#f59999',     // Cokelat tua lembut
  headerPink: 'rgba(254, 144, 179, 0.97)', // Overlay Pink transparan
};

interface Props {
  onNavigate: (screen: 'LOGIN' | 'REGISTER') => void;
}

export default function WelcomeScreen({ onNavigate }: Props) {
  return (
    <ImageBackground source={require('../../assets/bg-login.jpg')} style={styles.bgFull}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      {/* Overlay diubah dari gelap menjadi pink lembut transparan */}
      <View style={styles.overlay}>
        
        <View style={styles.logoArea}>
          <View style={styles.logoCircle}>
            <Image source={require('../../assets/logo.png')} style={styles.logoBig} resizeMode="contain"/>
          </View>
          <Text style={styles.appTitle}>SmartDo </Text>
          <Text style={styles.appTagline}>Catat tugas kuliah jadi lebih aesthetic</Text>
        </View>

        <View style={styles.btnArea}>
          {/* Tombol Sign Up (Putih Bersih) */}
          <TouchableOpacity 
            style={styles.btnWhite} 
            onPress={() => onNavigate('REGISTER')}
          >
            <Text style={styles.textPinkBold}>SIGN UP</Text>
          </TouchableOpacity>

          {/* Tombol Login (Pink Rose) */}
          <TouchableOpacity 
            style={styles.btnPrimary} 
            onPress={() => onNavigate('LOGIN')}
          >
            <Text style={styles.textWhiteBold}>LOGIN </Text>
          </TouchableOpacity>
        </View>
        
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bgFull: { flex: 1, width: '100%', height: '100%' },
  overlay: { 
    flex: 1, 
    backgroundColor: 'rgba(255, 182, 193, 0.5)', // Efek pink transparan di atas gambar
    padding: 30, 
    justifyContent: 'space-between' 
  },
  logoArea: { marginTop: 120, alignItems: 'center' },
  logoCircle: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 50,
    elevation: 10,
    shadowColor: '#FFB6C1',
    shadowOpacity: 0.5,
    shadowRadius: 10,
    marginBottom: 20
  },
  logoBig: { width: 80, height: 80 },
  appTitle: { 
    fontSize: 38, 
    fontWeight: 'bold', 
    color: 'white', 
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5
  },
  appTagline: { 
    fontSize: 16, 
    color: 'white', 
    marginTop: 5, 
    fontWeight: '500',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 20,
    overflow: 'hidden'
  },
  btnArea: { marginBottom: 60 },
  btnWhite: { 
    backgroundColor: 'white', 
    padding: 18, 
    borderRadius: 25, 
    alignItems: 'center', 
    marginBottom: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5
  },
  btnPrimary: { 
    backgroundColor: PINK_THEME.primary, 
    padding: 18, 
    borderRadius: 25, 
    alignItems: 'center',
    elevation: 8,
    shadowColor: PINK_THEME.primary,
    shadowOpacity: 0.4,
    shadowRadius: 10
  },
  textPinkBold: { color: PINK_THEME.primary, fontWeight: 'bold', fontSize: 16, letterSpacing: 1 },
  textWhiteBold: { color: 'white', fontWeight: 'bold', fontSize: 16, letterSpacing: 1 },
});