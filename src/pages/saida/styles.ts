import { StyleSheet } from 'react-native';

import { themas } from '../../global/themes';

export const style = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: themas.Colors.bgScreen,
  },
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 28,
  },
  form: {
    width: '100%',
    padding: 20,
    borderWidth: 1,
    borderColor: themas.Colors.border,
    borderRadius: 24,
    backgroundColor: themas.Colors.surface,
  },
  sectionTitle: {
    marginBottom: 22,
    color: themas.Colors.gray,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  selectorContainer: {
    width: '100%',
    marginBottom: 20,
  },
  selectorLabel: {
    marginBottom: 8,
    marginLeft: 4,
    color: themas.Colors.secondary,
    fontSize: 14,
    fontWeight: '600',
  },
  selector: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: themas.Colors.border,
    borderRadius: 14,
    backgroundColor: themas.Colors.surfaceStrong,
  },
  selectorOpen: {
    borderColor: themas.Colors.gray,
  },
  selectorValue: {
    flex: 1,
    marginHorizontal: 12,
    color: themas.Colors.text,
    fontSize: 16,
  },
  selectorPlaceholder: {
    color: themas.Colors.gray,
  },
  options: {
    marginTop: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: themas.Colors.border,
    borderRadius: 14,
    backgroundColor: themas.Colors.surfaceStrong,
  },
  option: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  optionBorder: {
    borderBottomWidth: 1,
    borderBottomColor: themas.Colors.border,
  },
  optionSelected: {
    backgroundColor: themas.Colors.successMuted,
  },
  optionTextBox: {
    flex: 1,
    marginRight: 12,
  },
  optionName: {
    color: themas.Colors.textMuted,
    fontSize: 15,
    fontWeight: '600',
  },
  optionNameSelected: {
    color: themas.Colors.text,
    fontWeight: '800',
  },
  optionStock: {
    marginTop: 3,
    color: themas.Colors.gray,
    fontSize: 11,
  },
  emptyOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  emptyOptionText: {
    flex: 1,
    marginLeft: 10,
    color: themas.Colors.textMuted,
    fontSize: 13,
    lineHeight: 18,
  },
  balanceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    padding: 14,
    borderRadius: 14,
    backgroundColor: themas.Colors.primaryMuted,
  },
  balanceLabel: {
    flex: 1,
    marginLeft: 10,
    color: themas.Colors.textMuted,
    fontSize: 13,
  },
  balanceValue: {
    color: themas.Colors.text,
    fontSize: 20,
    fontWeight: '800',
  },
  feedback: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    padding: 13,
    borderWidth: 1,
    borderRadius: 14,
  },
  feedbackSuccess: {
    borderColor: themas.Colors.success,
    backgroundColor: themas.Colors.successMuted,
  },
  feedbackError: {
    borderColor: themas.Colors.red,
    backgroundColor: themas.Colors.primaryMuted,
  },
  feedbackText: {
    flex: 1,
    marginLeft: 9,
    fontSize: 12,
    lineHeight: 17,
    fontWeight: '600',
  },
  feedbackTextSuccess: {
    color: themas.Colors.success,
  },
  feedbackTextError: {
    color: themas.Colors.red,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    padding: 15,
    borderRadius: 16,
    backgroundColor: themas.Colors.primaryMuted,
  },
  infoText: {
    flex: 1,
    marginLeft: 10,
    color: themas.Colors.textMuted,
    fontSize: 12,
    lineHeight: 18,
  },
});
