import { StyleSheet, Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');

export const chatSelectStyles = StyleSheet.create({
  // =========================
  // SAFE AREA
  // =========================
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  // =========================
  // CONTAINER
  // =========================
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',

    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 24,

    overflow: 'hidden',
  },

  // =========================
  // IMAGEM SUPERIOR
  // =========================
  topImage: {
    position: 'absolute',

    top: -80,
    left: -350,

    width: width * 2,
    height: height * 0.32,

    zIndex: 0,
  },

  // =========================
  // IMAGEM INFERIOR
  // =========================
  bottomImage: {
    position: 'absolute',

    bottom: -80,
    right: -370,

    width: width * 2,
    height: height * 0.32,

    zIndex: 0,
  },

  // =========================
  // SETTINGS
  // =========================
  settingsWrapper: {
    position: 'absolute',

    top: 55,
    right: 24,

    zIndex: 30,
  },

  settingsButton: {
    width: 56,
    height: 56,

    borderRadius: 28,

    backgroundColor: '#7C5CFF',

    alignItems: 'center',
    justifyContent: 'center',

    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,

    elevation: 8,
  },

  settingsIcon: {
    fontSize: 25,
    color: '#FFFFFF',
  },

  // =========================
  // DROPDOWN
  // =========================
  dropdown: {
    marginTop: 10,

    width: 190,

    backgroundColor: '#FFFFFF',

    borderRadius: 18,

    paddingVertical: 8,

    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,

    elevation: 8,
  },

  dropdownButton: {
    paddingVertical: 15,
    paddingHorizontal: 18,
  },

  dropdownText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#555555',
  },

  // =========================
  // HEADER
  // =========================
  header: {
    alignItems: 'center',

    marginTop: 70,
    marginBottom: 40,

    zIndex: 5,
  },

  titleLine1: {
    fontSize: 34,
    fontWeight: '900',

    color: '#5BCC3A',

    letterSpacing: 2,
    lineHeight: 40,
  },

  titleLine2: {
    fontSize: 34,
    fontWeight: '900',

    color: '#5BCC3A',

    letterSpacing: 2,
    lineHeight: 40,
  },

  subtitle: {
    marginTop: 8,

    fontSize: 13,
    color: '#999999',

    letterSpacing: 0.5,
  },

  // =========================
  // LISTA
  // =========================
  cardList: {
    flex: 1,

    justifyContent: 'center',

    gap: 18,

    zIndex: 5,
  },

  // =========================
  // CARD
  // =========================
  card: {
    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: '#F5F5F5',

    borderRadius: 22,

    paddingVertical: 18,
    paddingHorizontal: 20,

    shadowColor: '#000',

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.06,
    shadowRadius: 8,

    elevation: 3,
  },

  // =========================
  // ÍCONE CARD
  // =========================
  iconBox: {
    width: 70,
    height: 70,

    borderRadius: 18,

    backgroundColor: '#EBEBEB',

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 18,
  },

  icon: {
    fontSize: 34,
  },

  // =========================
  // TEXTO CARD
  // =========================
  cardText: {
    flex: 1,
  },

  cardName: {
    fontSize: 18,
    fontWeight: '800',

    color: '#555555',

    letterSpacing: 1.2,

    marginBottom: 5,
  },

  cardDescription: {
    fontSize: 12,
    color: '#AAAAAA',

    lineHeight: 16,
  },

  // =========================
  // FOOTER
  // =========================
  footer: {
    alignItems: 'center',

    marginTop: 25,

    zIndex: 5,
  },

  // =========================
  // BOTÃO VOLTAR
  // =========================
  backButton: {
    width: 64,
    height: 64,

    borderRadius: 32,

    backgroundColor: '#7C5CFF',

    alignItems: 'center',
    justifyContent: 'center',

    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,

    elevation: 8,
  },

  backButtonText: {
    fontSize: 42,
    color: '#FFFFFF',

    marginTop: -4,
  },
});