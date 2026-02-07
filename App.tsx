import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator, StatusBar, SafeAreaView } from 'react-native';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './src/config/firebase';

// Import Screens
import WelcomeScreen from './src/screens/WelcomeScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import HomeScreen from './src/screens/HomeScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import BottomNav from './src/components/BottomNav';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const [activeTab, setActiveTab] = useState('Home');
  const [authScreen, setAuthScreen] = useState<'WELCOME' | 'LOGIN' | 'REGISTER'>('WELCOME');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (usr) => {
      setUser(usr);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return (
      // Background loading yang lembut
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFF5F7' }}>
        <ActivityIndicator size="large" color="#FFB6C1" />
      </View>
    );
  }

  // 1. Jika User SUDAH LOGIN
  if (user) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#eb6e87' }}>
        {/* StatusBar warna pink lembut dengan ikon gelap agar terlihat cantik */}
        <StatusBar barStyle="dark-content" backgroundColor="rgb(233, 100, 131)" />
        
        <View style={{ flex: 1 }}>
          {activeTab === 'Home' ? <HomeScreen user={user} /> : <ProfileScreen user={user} />}
        </View>

        {/* Jangan lupa sesuaikan warna di dalam komponen BottomNav juga ya! */}
        <BottomNav activeScreen={activeTab} setActiveScreen={setActiveTab} />
      </SafeAreaView>
    );
  }

  // 2. Jika User BELUM LOGIN
  // Pastikan di dalam screen ini kamu juga pakai background #e83eaf
  if (authScreen === 'LOGIN') {
    return <LoginScreen onNavigate={setAuthScreen} />;
  }

  if (authScreen === 'REGISTER') {
    return <RegisterScreen onNavigate={setAuthScreen} />;
  }

  return <WelcomeScreen onNavigate={setAuthScreen} />;
}