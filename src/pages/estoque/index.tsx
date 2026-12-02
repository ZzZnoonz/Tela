import { FlatList, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ScreenHeader } from '../../components/screenHeader';
import { StockCard } from '../../components/stockCard';
import { useInventory } from '../../context';
import {
  calcularResumoEstoque,
  obterStatusProduto,
} from '../../controllers/estoqueController';
import { themas } from '../../global/themes';
import { formatarPreco } from '../../global/formatadores';
import { style } from './styles';

export default function ControleEstoque() {
  const { produtos } = useInventory();
  const resumo = calcularResumoEstoque(produtos);

  return (
    <SafeAreaView style={style.safeArea} edges={['top']}>
      <FlatList
        data={produtos}
        keyExtractor={(produto) => String(produto.id)}
        contentContainerStyle={style.content}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <ScreenHeader
              title="Controle de Estoque"
              subtitle="Visão geral do inventário"
              icon="warehouse"
            />

            <View style={style.summaryRow}>
              <View style={[style.summaryCard, style.summaryCardPrimary]}>
                <View style={style.summaryIconPrimary}>
                  <MaterialCommunityIcons
                    name="package-variant"
                    size={23}
                    color={themas.Colors.textMuted}
                  />
                </View>
                <Text style={style.summaryValue}>{resumo.totalItens}</Text>
                <Text style={style.summaryLabel}>Unidades disponíveis</Text>
              </View>

              <View style={[style.summaryCard, style.summaryCardWarning]}>
                <View style={style.summaryIconWarning}>
                  <MaterialCommunityIcons
                    name="alert-circle-outline"
                    size={23}
                    color={themas.Colors.warning}
                  />
                </View>
                <Text style={style.summaryValue}>{resumo.produtosParaReposicao}</Text>
                <Text style={style.summaryLabel}>Produtos para repor</Text>
              </View>
            </View>

            <View style={style.valueCard}>
              <MaterialCommunityIcons
                name="wallet-outline"
                size={24}
                color={themas.Colors.textMuted}
              />
              <View style={style.valueCopy}>
                <Text style={style.summaryLabel}>Valor estimado do estoque</Text>
                <Text style={style.valueAmount}>{formatarPreco(resumo.valorEstimado)}</Text>
              </View>
            </View>

            <View style={style.listHeader}>
              <Text style={style.sectionTitle}>PRODUTOS</Text>
              <View style={style.productCount}>
                <Text style={style.productCountText}>{produtos.length}</Text>
              </View>
            </View>
          </>
        }
        renderItem={({ item }) => (
          <StockCard produto={item} status={obterStatusProduto(item)} />
        )}
        ListEmptyComponent={
          <Text style={style.empty}>
            Cadastre um produto na aba Novo produto para começar.
          </Text>
        }
      />
    </SafeAreaView>
  );
}
