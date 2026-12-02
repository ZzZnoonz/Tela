import { StyleSheet } from 'react-native';

import { themas } from '../global/themes';

const ALTURA_CONTEUDO = 62;
const ALTURA_TEXTO = 16;

export function alturaBarraInferior(margemInferior: number, escalaTexto: number) {
  const espacoExtraTexto = Math.ceil(ALTURA_TEXTO * Math.max(0, escalaTexto - 1));

  return { height: ALTURA_CONTEUDO + espacoExtraTexto + margemInferior };
}

export const style = StyleSheet.create({
  tabBar: {
    borderTopColor: themas.Colors.border,
    backgroundColor: themas.Colors.surface,
  },
  tabLabel: {
    fontSize: 11,
    lineHeight: ALTURA_TEXTO,
    fontWeight: '700',
  },
});
