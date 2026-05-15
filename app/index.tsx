// app/index.tsx

import React from 'react';
import {
  View,
  Image,
  Text,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';

import { WelcomeStyles as styles } from '../styles/screens/welcomeStyles';
import { useRouter } from 'expo-router';

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>

      {/* FUNDO AZUL SUPERIOR */}
      <ImageBackground
        source={require('../assets/borders.png')}
        style={styles.topImage}
        resizeMode="cover"
      />

      {/* PAPAGAIO */}
      <Image
        source={require('../assets/favicon.png')}
        style={styles.parrot}
        resizeMode="contain"
      />

      {/* LOGO BOTÃO */}
      <TouchableOpacity
        style={styles.logoContainer}
        activeOpacity={0.8}
        onPress={() => router.push('/chat/select')}
      >
        <Text style={styles.logoText}>
          Meet<Text style={styles.logoHighlight}>Parrot</Text>
        </Text>

        <Image
          source={require('../assets/favicon.png')}
          style={styles.logoIcon}
          resizeMode="contain"
        />
      </TouchableOpacity>

      {/* FUNDO VERDE INFERIOR */}
      <ImageBackground
        source={require('../assets/borderi.png')}
        style={styles.bottomImage}
        resizeMode="cover"
      />

    </View>
  );
}