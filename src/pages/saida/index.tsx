import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Input } from '../../components/input';
import { PrimaryButton } from '../../components/primaryButton';
import { ScreenHeader } from '../../components/screenHeader';
import { useSaidaController } from '../../controllers/useSaidaController';
import { themas } from '../../global/themes';
import { style } from './styles';

export default function SaidaProduto() {
  const {
    busca,
    setBusca,
    quantidade,
    setQuantidade,
    produtos,
    produtosFiltrados,
    produtoSelecionado,
    seletorAberto,
    setSeletorAberto,
    feedback,
    selecionarProduto,
    registrarSaida,
  } = useSaidaController();

  return (
    <SafeAreaView style={style.safeArea} edges={['top']}>
      <KeyboardAvoidingView
        style={style.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={style.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <ScreenHeader
            title="Saída de Produto"
            subtitle="Busque um item e registre a retirada"
            icon="package-up"
          />

          <View style={style.form}>
            <Text style={style.sectionTitle}>DADOS DA RETIRADA</Text>

            <Input
              label="Buscar produto"
              icon="search"
              placeholder="Nome ou código do produto"
              value={busca}
              onChangeText={setBusca}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="search"
              accessibilityLabel="Buscar produto no estoque"
            />

            <View style={style.selectorContainer}>
              <Text style={style.selectorLabel}>Produto</Text>

              <TouchableOpacity
                style={[
                  style.selector,
                  seletorAberto && style.selectorOpen,
                ]}
                activeOpacity={0.8}
                accessibilityRole="button"
                accessibilityLabel="Selecionar produto para retirada"
                accessibilityState={{
                  expanded: seletorAberto,
                  disabled: produtos.length === 0,
                }}
                disabled={produtos.length === 0}
                onPress={() => setSeletorAberto((aberto) => !aberto)}
              >
                <MaterialCommunityIcons
                  name="package-variant-closed"
                  size={25}
                  color={themas.Colors.gray}
                />
                <Text
                  style={[
                    style.selectorValue,
                    !produtoSelecionado && style.selectorPlaceholder,
                  ]}
                  numberOfLines={1}
                >
                  {produtoSelecionado?.nome ??
                    (produtos.length === 0
                      ? 'Nenhum produto cadastrado'
                      : 'Selecione um produto')}
                </Text>
                <MaterialCommunityIcons
                  name={seletorAberto ? 'chevron-up' : 'chevron-down'}
                  size={24}
                  color={themas.Colors.gray}
                />
              </TouchableOpacity>

              {seletorAberto && produtos.length > 0 && (
                <View style={style.options}>
                  {produtosFiltrados.length === 0 ? (
                    <View style={style.emptyOption}>
                      <MaterialCommunityIcons
                        name="package-variant-remove"
                        size={22}
                        color={themas.Colors.gray}
                      />
                      <Text style={style.emptyOptionText}>
                        Nenhum produto encontrado para esta busca.
                      </Text>
                    </View>
                  ) : (
                    produtosFiltrados.map((produto, index) => {
                      const selecionado = produto.id === produtoSelecionado?.id;

                      return (
                        <TouchableOpacity
                          key={produto.id}
                          style={[
                            style.option,
                            index < produtosFiltrados.length - 1 &&
                              style.optionBorder,
                            selecionado && style.optionSelected,
                          ]}
                          activeOpacity={0.8}
                          accessibilityRole="button"
                          accessibilityLabel={`${produto.nome}, código ${produto.sku}, ${produto.quantidade} unidades disponíveis`}
                          accessibilityState={{ selected: selecionado }}
                          onPress={() => selecionarProduto(produto.id)}
                        >
                          <View style={style.optionTextBox}>
                            <Text
                              style={[
                                style.optionName,
                                selecionado && style.optionNameSelected,
                              ]}
                              numberOfLines={1}
                            >
                              {produto.nome}
                            </Text>
                            <Text style={style.optionStock}>
                              {produto.sku} · {produto.quantidade} em estoque
                            </Text>
                          </View>
                          {selecionado && (
                            <MaterialCommunityIcons
                              name="check-circle"
                              size={21}
                              color={themas.Colors.success}
                            />
                          )}
                        </TouchableOpacity>
                      );
                    })
                  )}
                </View>
              )}
            </View>

            <Input
              label="Quantidade de saída"
              icon="numbers"
              placeholder="0"
              value={quantidade}
              onChangeText={setQuantidade}
              keyboardType="number-pad"
              returnKeyType="done"
              accessibilityLabel="Quantidade a retirar do estoque"
              onSubmitEditing={registrarSaida}
            />

            {produtoSelecionado && (
              <View style={style.balanceCard}>
                <MaterialCommunityIcons
                  name="warehouse"
                  size={22}
                  color={themas.Colors.textMuted}
                />
                <Text style={style.balanceLabel}>Saldo disponível</Text>
                <Text style={style.balanceValue}>
                  {produtoSelecionado.quantidade}
                </Text>
              </View>
            )}

            {feedback && (
              <View
                style={[
                  style.feedback,
                  feedback.success
                    ? style.feedbackSuccess
                    : style.feedbackError,
                ]}
                accessibilityLiveRegion="polite"
                accessibilityRole={feedback.success ? undefined : 'alert'}
              >
                <MaterialCommunityIcons
                  name={
                    feedback.success
                      ? 'check-circle-outline'
                      : 'alert-circle-outline'
                  }
                  size={21}
                  color={
                    feedback.success
                      ? themas.Colors.success
                      : themas.Colors.red
                  }
                />
                <Text
                  style={[
                    style.feedbackText,
                    feedback.success
                      ? style.feedbackTextSuccess
                      : style.feedbackTextError,
                  ]}
                >
                  {feedback.message}
                </Text>
              </View>
            )}

            <PrimaryButton
              label="REGISTRAR SAÍDA"
              icon="arrow-up-bold-circle-outline"
              disabled={produtos.length === 0}
              onPress={registrarSaida}
            />
          </View>

          <View style={style.infoBox}>
            <MaterialCommunityIcons
              name="information-outline"
              size={22}
              color={themas.Colors.textMuted}
            />
            <Text style={style.infoText}>
              A retirada só será concluída quando houver saldo suficiente no
              estoque.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
