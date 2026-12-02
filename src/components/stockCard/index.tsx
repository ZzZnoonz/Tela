import { Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { themas } from '../../global/themes';
import { formatarPreco } from '../../global/formatadores';
import { StockProduct, StockStatus } from '../../models/produto';
import { style } from './styles';

interface StockCardProps {
  produto: StockProduct;
  status: StockStatus;
}

export function StockCard({ produto, status }: StockCardProps) {
  const coresStatus = {
    'Em Estoque': [style.statusAvailable, style.dotAvailable, style.textAvailable],
    'Estoque Baixo': [style.statusLow, style.dotLow, style.textLow],
    Esgotado: [style.statusEmpty, style.dotEmpty, style.textEmpty],
  } as const;
  const [fundo, sinal, texto] = coresStatus[status];

  return (
    <View style={style.card}>
      <View style={style.productIcon}>
        <MaterialCommunityIcons
          name="package-variant-closed"
          size={25}
          color={themas.Colors.textMuted}
        />
      </View>

      <View style={style.productInfo}>
        <Text style={style.productName} numberOfLines={1}>
          {produto.nome}
        </Text>
        <Text style={style.sku}>{produto.sku}</Text>
        <Text style={style.price}>{formatarPreco(produto.preco)}</Text>

        <View style={[style.statusBadge, fundo]}>
          <View style={[style.statusDot, sinal]} />
          <Text style={[style.statusText, texto]}>{status}</Text>
        </View>
      </View>

      <View style={style.quantityBox}>
        <Text style={style.quantity}>{produto.quantidade}</Text>
        <Text style={style.unit}>unidades</Text>
      </View>
    </View>
  );
}
