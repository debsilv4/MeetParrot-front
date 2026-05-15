import { StyleSheet } from "react-native";
import { colors } from "../../constants/colors";
import { BorderRadius, Spacing } from "../../design-system/tokens/spacing";
import { TextStyles } from "../../design-system/tokens/typography";

export const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 20,
    justifyContent: 'space-between',
  },

  header: {
    alignItems: 'center',
    marginBottom: 20,
  },

  logo: {
    width: 200,
    height: 120,
    marginBottom: 16,
    borderRadius: 30,
  },

  welcome: {
    ...TextStyles.title,
    fontWeight: 'bold',
    color: '#00A2FF',
    fontSize: 26,
    textAlign: 'center',
    marginBottom: 6,
  },

  subTitle: {
    ...TextStyles.caption,
    color: colors.textSecondary,
    textAlign: 'center',
    fontSize: 15,
    lineHeight: 22,
    paddingHorizontal: 10,
  },

  content: {
    flex: 1,
    justifyContent: 'center',
  },

  Card: {
    backgroundColor: colors.card,
    padding: 22,
    borderRadius: 20,
    marginBottom: 24,

    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },

  cardTitle: {
    ...TextStyles.title,
    fontWeight: 'bold',
    color: colors.primary,
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 12,
  },

  cardDescription: {
    ...TextStyles.caption,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    fontSize: 15,
  },

  feature: {
    gap: 14,
  },

  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 16,
  },

  featureIcon: {
    fontSize: 26,
    marginRight: 12,
  },

  featureText: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },

  Buttons: {
    gap: 12,
    marginTop: 20,
  },

  Button: {
    marginBottom: 12,
  },
});