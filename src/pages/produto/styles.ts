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
  feedback: {
    marginTop: 16,
    fontSize: 14,
    lineHeight: 20,
  },
  feedbackSuccess: {
    color: themas.Colors.success,
  },
  feedbackError: {
    color: themas.Colors.red,
  },
});
