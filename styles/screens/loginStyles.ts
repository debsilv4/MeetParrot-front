import { StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';
import { BorderRadius, Shadows, Spacing } from '../../design-system/tokens/spacing';
import { TextStyles } from '../../design-system/tokens/typography';

export const loginStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    position: 'relative',
  },

  content: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    width: 240,
    height: 240,
    marginBottom: Spacing.xl,
    ...Shadows.lg,
    shadowColor: colors.shadow,
  },

  inputContainer: {
    width: '100%',
    gap: 12,
  },

  title: {
    ...TextStyles.title,
    fontSize: 34,
    fontWeight: 'bold',
    color: '#22c55e',
    marginBottom: 6,
    letterSpacing: -0.5,
    textAlign: 'center',
  },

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
    left: 110,
    width: 500, // Aumentado para ficarem maiores
    height: 300,
  },

  subtitle: {
    ...TextStyles.body,
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 30,
    textAlign: 'center',
  },

  loginButton: {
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
});