import { Text, View, Alert, KeyboardAvoidingView, Platform, Image } from 'react-native';
import React, {useState} from 'react';
import {useRouter} from 'expo-router';
import {Input} from '../../components/Input';
import {Button} from '../../components/Button';
import {loginStyles as styles} from '../../styles/screens/loginStyles';
// import {useAuth} from '../../hooks/useAuth';
export default function Login() {
    const router = useRouter();
    // const { Login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, _setLoading] = useState(false);
    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Erro', 'Por favor, preencha todos os campos');
            return;
        }
        try {
            // const success = await Login(email, password);
            // if (success) {
            // router.push('/home');
            // } else {
            // Alert.alert('Erro', 'Credenciais inválidos. Tente novamente');
             //}
          router.replace('/home'); // remover após implementação do login
        } catch (error) {
          Alert.alert('Erro', 'Ocorreu um erro ao tentar fazer login. Tente novamente.');
        }
    };

return (
  <KeyboardAvoidingView
    style={styles.container}
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    keyboardVerticalOffset={Platform.OS === "android" ? -85 : 0}
  >

    {/* Imagem superior */}
    <Image
      source={require('../../assets/borders.png')}
      style={styles.topImage}
      resizeMode="contain"
    />

    {/* Imagem inferior */}
    <Image
      source={require('../../assets/borderi.png')}
      style={styles.bottomImage}
      resizeMode="contain"
    />

    <View style={styles.content}>
      
      <Text style={styles.title}>Conecte-se</Text>
      <Text style={styles.subtitle}>Conecte-se para continuar</Text>

      <View style={styles.inputContainer}>
        <Input
          label='EMAIL'
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize='none'
          placeholder='papa@gmail.com'
        />

        <Input
          label='SENHA'
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder='******'
        />
      </View>

      <Button
        title='Conectar'
        onPress={handleLogin}
        disabled={loading}
        style={styles.loginButton}
      />

    </View>
  </KeyboardAvoidingView>
);

}