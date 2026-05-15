import React, { useState } from 'react';

import {
  Text,
  View,
  TouchableOpacity,
  ImageBackground,
  SafeAreaView,
} from 'react-native';

import { useRouter } from 'expo-router';

import { chatSelectStyles as styles } from '../../styles/screens/selectStyles';

interface ChatCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
}

const categories: ChatCategory[] = [
  {
    id: 'games',
    name: 'Jogos',
    description: 'Converse sobre seus jogos favoritos',
    icon: '🎮',
  },
  {
    id: 'movies',
    name: 'Filmes',
    description: 'Converse sobre seus filmes favoritos',
    icon: '🎬',
  },
  {
    id: 'series',
    name: 'Séries',
    description: 'Converse sobre suas séries favoritas',
    icon: '▶️',
  },
];

export default function Select() {
  const router = useRouter();

  const [menuVisible, setMenuVisible] = useState(false);

  function handleSelect(categoryId: string) {
    router.push({
      pathname: '/chat/room',
      params: {
        category: categoryId,
      },
    });
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>

        {/* FUNDO SUPERIOR */}
        <ImageBackground
          source={require('../../assets/borders.png')}
          style={styles.topImage}
          resizeMode="contain"
        />

        {/* FUNDO INFERIOR */}
        <ImageBackground
          source={require('../../assets/borderi.png')}
          style={styles.bottomImage}
          resizeMode="contain"
        />

        {/* CONFIGURAÇÕES */}
        <View style={styles.settingsWrapper}>

          <TouchableOpacity
            style={styles.settingsButton}
            activeOpacity={0.8}
            onPress={() => setMenuVisible(!menuVisible)}
          >
            <Text style={styles.settingsIcon}>⚙️</Text>
          </TouchableOpacity>

          {/* DROPDOWN */}
          {menuVisible && (
            <View style={styles.dropdown}>

              <TouchableOpacity
                style={styles.dropdownButton}
                activeOpacity={0.8}
                onPress={() => {
                  setMenuVisible(false);
                  router.push('/profile');
                }}
              >
                <Text style={styles.dropdownText}>
                  Perfil
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.dropdownButton}
                activeOpacity={0.8}
                onPress={() => {
                  setMenuVisible(false);
                  router.push('/settings');
                }}
              >
                <Text style={styles.dropdownText}>
                  Configurações
                </Text>
              </TouchableOpacity>

            </View>
          )}
        </View>

        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.titleLine1}>
            TIPOS DE
          </Text>

          <Text style={styles.titleLine2}>
            CONVERSAS
          </Text>

          <Text style={styles.subtitle}>
            Escolha um tema para conversar
          </Text>
        </View>

        {/* LISTA */}
        <View style={styles.cardList}>
          {categories.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              activeOpacity={0.8}
              onPress={() => handleSelect(item.id)}
            >

              <View style={styles.iconBox}>
                <Text style={styles.icon}>
                  {item.icon}
                </Text>
              </View>

              <View style={styles.cardText}>
                <Text style={styles.cardName}>
                  {item.name}
                </Text>

                <Text style={styles.cardDescription}>
                  {item.description}
                </Text>
              </View>

            </TouchableOpacity>
          ))}
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.backButton}
            activeOpacity={0.8}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>
              ‹
            </Text>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
}