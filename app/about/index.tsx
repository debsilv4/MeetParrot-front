import React from 'react';
import {
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';

import { useRouter } from 'expo-router';

import { aboutStyles as styles } from '../../styles/screens/aboutStyles';

export default function About() {
  const router = useRouter();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >

      {/* IMAGEM SUPERIOR */}
      <Image
        source={require('../../assets/borders.png')}
        style={styles.topImage}
        resizeMode="contain"
      />

      {/* IMAGEM INFERIOR */}
      <Image
        source={require('../../assets/borderi.png')}
        style={styles.bottomImage}
        resizeMode="contain"
      />

      {/* HEADER */}
      <View style={styles.header}>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.title}>
          SOBRE{'\n'}MEETPARROT
        </Text>

        <Text style={styles.subtitle}>
          Conheça mais sobre o aplicativo
        </Text>
      </View>

      {/* CONTEÚDO */}
      <View style={styles.content}>

        {/* O QUE É */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            🎭 O que é o MeetParrot
          </Text>

          <Text style={styles.text}>
            O MeetParrot é um aplicativo de encontros privados
            que conecta pessoas de todo o mundo para conversas
            casuais e divertidas.
          </Text>
        </View>

        {/* PRIVACIDADE */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            🔐 Privacidade
          </Text>

          <Text style={styles.bullet}>
            • Sua privacidade é nossa prioridade
          </Text>

          <Text style={styles.bullet}>
            • Não coletamos dados pessoais
          </Text>

          <Text style={styles.bullet}>
            • Você pode sair a qualquer momento
          </Text>

          <Text style={styles.bullet}>
            • Não armazenamos mensagens
          </Text>
        </View>

        {/* COMO FUNCIONA */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            🌏 Como funciona
          </Text>

          <Text style={styles.bullet}>
            1. Escolha um tópico
          </Text>

          <Text style={styles.bullet}>
            2. Seja conectado com alguém
          </Text>

          <Text style={styles.bullet}>
            3. Converse livremente
          </Text>

          <Text style={styles.bullet}>
            4. Troque de parceiro quando quiser
          </Text>
        </View>

        {/* RECURSOS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            ⚡ Recursos
          </Text>

          <Text style={styles.bullet}>
            • Chat em tempo real
          </Text>

          <Text style={styles.bullet}>
            • Múltiplas categorias
          </Text>

          <Text style={styles.bullet}>
            • Interface intuitiva
          </Text>

          <Text style={styles.bullet}>
            • Conexão rápida
          </Text>

          <Text style={styles.bullet}>
            • Totalmente gratuito
          </Text>
        </View>

        {/* DEV */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            🖥️ Desenvolvedora
          </Text>

          <Text style={styles.text}>
            Débora Silva
          </Text>

          <Text style={styles.text}>
            Desenvolvedora iniciante em busca de melhorar sempre.
          </Text>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.version}>
            Versão 1.0.0
          </Text>

          <Text style={styles.copyright}>
            2026 ❤️ Feito com carinho para conectar pessoas
          </Text>
        </View>

      </View>
    </ScrollView>
  );
}