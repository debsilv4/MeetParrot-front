import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const chatSelectStyles = StyleSheet.create({
container: {
  flex: 1,
  backgroundColor: '#F8F8F8',
  paddingHorizontal: 24,
  paddingTop: 55,
  overflow: 'hidden', // impede vazamento
},

  /* HEADER */

  header: {
    alignItems: 'center',
    marginBottom: 40,
  },

  title: {
    fontSize: 34,
    fontWeight: '900',
    textAlign: 'center',
    color: '#7BE35D',
    lineHeight: 42,
    textTransform: 'uppercase',
  },

  subtitle: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 8,
  },

  settingsButton: {
    position: 'absolute',
    top: 55,
    right: 20,
    zIndex: 10,
  },

  settingsIcon: {
    fontSize: 24,
    color: '#5B21B6',
  },

  /* BACKGROUND IMAGES */

  topImage: {
    position: 'absolute',
    bottom: 700,
    right: 90,
    width: 500, // Aumentado para ficarem maiores
    height: 300,
  },

  bottomImage: {
    position: 'absolute',
    top: 693,
    left: 108,
    width: 500, // Aumentado para ficarem maiores
    height: 300,
  },

  /* CATEGORIES */

  categoryContainer: {
    marginTop: 20,
    gap: 24,
  },

  categoryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },

  iconContainer: {
    width: 90,
    height: 90,
    borderRadius: 20,
    backgroundColor: '#EFEFEF',
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 4,
  },

  icon: {
    fontSize: 42,
  },

  textContainer: {
    flex: 1,
  },

  name: {
    fontSize: 24,
    fontWeight: '900',
    color: '#9CA3AF',
    textTransform: 'uppercase',
  },

  description: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 4,
  },

  /* FOOTER */

  footer: {
    position: 'absolute',
    bottom: 35,
    left: 20,
  },

  backButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E9D5FF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  backButtonText: {
    fontSize: 28,
    color: '#8B5CF6',
    fontWeight: 'bold',
  },
});