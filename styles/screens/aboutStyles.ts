import { StyleSheet, Dimensions } from 'react-native';
import { colors } from '../../constants/colors';
import { Spacing } from '../../design-system/tokens/spacing';
import { TextStyles } from '../../design-system/tokens/typography';

const { width } = Dimensions.get('window');

export const aboutStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
  },

  scrollContent: {
    paddingBottom: 40,
  },

  /* DECORAÇÕES */

  topImage: {
    position: 'absolute',
    bottom: 700,
    right: 90,
    width: 500, // Aumentado para ficarem maiores
    height: 300,
  },

  bottomImage: {
    position: 'absolute',
    top: 700,
    left: 108,
    width: 500, // Aumentado para ficarem maiores
    height: 300,
  },


  /* HEADER */

  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
    marginBottom: 20,
  },

  backButton: {
    marginBottom: 20,
    alignSelf: 'flex-start',
    backgroundColor: '#E9D5FF',
    width: 45,
    height: 45,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },

  backText: {
    fontSize: 28,
    color: '#8B5CF6',
    fontWeight: 'bold',
  },

  title: {
    fontSize: 34,
    fontWeight: '900',
    color: '#7BE35D',
    lineHeight: 42,
    textTransform: 'uppercase',
  },

  subtitle: {
    marginTop: 8,
    color: '#94A3B8',
    fontSize: 15,
  },

  /* BODY */

  content: {
    paddingHorizontal: 24,
    gap: 22,
  },

  section: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 22,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.05,
    shadowRadius: 5,

    elevation: 4,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#8B5CF6',
    marginBottom: 12,
  },

  text: {
    fontSize: 15,
    lineHeight: 24,
    color: '#64748B',
  },

  bullet: {
    fontSize: 15,
    color: '#64748B',
    marginBottom: 8,
    lineHeight: 22,
  },

  footer: {
    marginTop: 20,
    alignItems: 'center',
    paddingBottom: 30,
  },

  version: {
    color: '#94A3B8',
    fontSize: 14,
    marginBottom: 5,
  },

  copyright: {
    color: '#94A3B8',
    fontSize: 13,
    textAlign: 'center',
  },
});