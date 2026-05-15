// styles/indexStyles.ts

import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const WelcomeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  // =========================
  // IMAGEM SUPERIOR ESQUERDA
  // =========================
  topImage: {
    position: 'absolute',

    top: -40,
    left: -300,

    width: width * 2,
    height: height * 0.32,

    zIndex: 1,
  },

  // =========================
  // PAPAGAIO
  // =========================
  parrot: {
    width: 260,
    height: 260,

    zIndex: 5,
  },

  // =========================
  // LOGO
  // =========================
  logoContainer: {
    marginTop: 10,

    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: '#7C5CFF',

    paddingVertical: 12,
    paddingHorizontal: 26,

    borderRadius: 35,

    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,

    zIndex: 5,
  },

  logoText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  logoHighlight: {
    color: '#76FF8B',
  },

  logoIcon: {
    width: 36,
    height: 36,
    marginLeft: 8,
  },

  // =========================
  // IMAGEM INFERIOR DIREITA
  // =========================
  bottomImage: {
    position: 'absolute',

    bottom: -30,
    right: -330,

    width: width * 2,
    height: height * 0.32,

    zIndex: 1,
  },
});