import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const registerStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  bgTop: {
    position: 'absolute',
    top: -50,
    left: -50,
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: '#4ADE80',
    opacity: 0.8,
  },
  bgBottom: {
    position: 'absolute',
    bottom: -100,
    right: -50,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#6366F1',
    opacity: 0.8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 40,
    paddingTop: 80,
    paddingBottom: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 42,
    fontWeight: '900',
    color: '#0000FF', 
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 45,
  },
  form: {
    width: '100%',
    gap: 5,
  },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 5,
    marginTop: 10,
    textTransform: 'uppercase',
  },
  inputGreen: {
    backgroundColor: '#66D36E',
    borderRadius: 15,
    height: 55,
    paddingHorizontal: 15,
    color: '#FFF',
  },
  inputPurple: {
    backgroundColor: '#7C3AED',
    borderRadius: 15,
    height: 55,
    paddingHorizontal: 15,
    color: '#FFF',
  },
  // BOTÃO ATUALIZADO: Fundo verde sólido
  connectButton: {
    width: '100%',
    height: 55,
    borderRadius: 25,
    backgroundColor: '#66D36E', // Fundo verde sólido
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
    elevation: 3, // Sombra para Android
    shadowColor: '#000', // Sombra para iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  // TEXTO DO BOTÃO ATUALIZADO: Branco
  connectButtonText: {
    color: '#FFFFFF', // Texto branco
    fontSize: 18,
    fontWeight: 'bold',
  },
  linkText: {
    color: '#0000FF',
    marginTop: 15,
    fontSize: 13,
    fontWeight: '600',
  },
});