import React, { useState } from 'react';
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';

import { Input } from '../../components/Input';
import { registerStyles as styles } from '../../styles/screens/registerStyles';

export default function Register() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [birthDate, setBirthDate] = useState('');

  function handleRegister() {
    console.log("Registrando usuário...");
    router.replace('/home'); 
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* As Views bgTop e bgBottom foram removidas daqui para tirar as bolas do fundo */}

      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          
          <Text style={styles.title}>Crie a sua{"\n"}conta</Text>

          <View style={styles.form}>
            <Text style={[styles.label, { color: '#66D36E' }]}>NOME</Text>
            <Input
              placeholder="guaxinim123"
              value={name}
              onChangeText={setName}
              style={styles.inputGreen}
              placeholderTextColor="rgba(255,255,255,0.7)"
            />

            <Text style={[styles.label, { color: '#66D36E' }]}>E-MAIL</Text>
            <Input
              placeholder="papa@gmail.com"
              value={email}
              onChangeText={setEmail}
              style={styles.inputGreen}
              placeholderTextColor="rgba(255,255,255,0.7)"
            />

            <Text style={[styles.label, { color: '#6366F1' }]}>SENHA</Text>
            <Input
              placeholder="******"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              style={styles.inputPurple}
              placeholderTextColor="rgba(255,255,255,0.7)"
            />

            <Text style={[styles.label, { color: '#6366F1' }]}>CONFIRMAR SENHA</Text>
            <Input
              placeholder="******"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              style={styles.inputPurple}
              placeholderTextColor="rgba(255,255,255,0.7)"
            />

            <Text style={[styles.label, { color: '#6366F1' }]}>DD/MM/AAAA</Text>
            <Input
              placeholder="DD/MM/AAAA"
              value={birthDate}
              onChangeText={setBirthDate}
              style={styles.inputPurple}
              placeholderTextColor="rgba(255,255,255,0.7)"
            />
          </View>

          <TouchableOpacity 
            style={styles.connectButton} 
            onPress={handleRegister}
          >
            <Text style={styles.connectButtonText}>Conectar</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.linkText}>Já tem uma conta? Conecte-se</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}