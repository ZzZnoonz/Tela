import { StyleSheet } from 'react-native';

import { themas } from '../../global/themes';

export const style = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: themas.Colors.bgScreen,
  },
  content: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 24,
  },
  summaryRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  summaryCard: {
    flex: 1,
    minHeight: 142,
    padding: 16,
    borderWidth: 1,
    borderRadius: 20,
    backgroundColor: themas.Colors.surface,
  },
  summaryCardPrimary: {
    marginRight: 6,
    borderColor: themas.Colors.primaryMuted,
  },
  summaryCardWarning: {
    marginLeft: 6,
    borderColor: themas.Colors.warningMuted,
  },
  summaryIconPrimary: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: themas.Colors.primaryMuted,
  },
  summaryIconWarning: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: themas.Colors.warningMuted,
  },
  summaryValue: {
    marginTop: 13,
    color: themas.Colors.text,
    fontSize: 25,
    fontWeight: '800',
  },
  summaryLabel: {
    marginTop: 3,
    color: themas.Colors.gray,
    fontSize: 11,
  },
  valueCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: themas.Colors.border,
    borderRadius: 18,
    backgroundColor: themas.Colors.surface,
  },
  valueCopy: {
    flex: 1,
  },
  valueAmount: {
    marginTop: 4,
    color: themas.Colors.text,
    fontSize: 20,
    fontWeight: '800',
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 13,
    paddingHorizontal: 3,
  },
  sectionTitle: {
    color: themas.Colors.gray,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  productCount: {
    minWidth: 28,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 7,
    borderRadius: 8,
    backgroundColor: themas.Colors.surfaceStrong,
  },
  productCountText: {
    color: themas.Colors.textMuted,
    fontSize: 11,
    fontWeight: '700',
  },
  empty: {
    padding: 20,
    borderRadius: 18,
    backgroundColor: themas.Colors.surface,
    color: themas.Colors.textMuted,
    fontSize: 14,
    lineHeight: 20,
  },
});
