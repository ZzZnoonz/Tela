import { useState } from 'react';
import { Keyboard } from 'react-native';

import { useInventory } from '../context';
import type { InventoryOperationResult } from '../models/produto';

function normalizarBusca(texto: string) {
  return texto.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export function useSaidaController() {
  const { produtos, registrarSaida: retirarProduto } = useInventory();
  const [busca, atualizarBusca] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [produtoId, setProdutoId] = useState<number | null>(null);
  const [seletorAberto, setSeletorAberto] = useState(false);
  const [feedback, setFeedback] = useState<InventoryOperationResult | null>(null);

  const termo = normalizarBusca(busca);
  const produtosFiltrados = produtos.filter(
    (produto) =>
      normalizarBusca(produto.nome).includes(termo) ||
      normalizarBusca(produto.sku).includes(termo)
  );
  const produtoSelecionado = produtos.find((produto) => produto.id === produtoId);

  function setBusca(valor: string) {
    atualizarBusca(valor);
    setProdutoId(null);
    setQuantidade('');
    setFeedback(null);
    setSeletorAberto(true);
  }

  function selecionarProduto(id: number) {
    setProdutoId(id);
    setQuantidade('');
    setFeedback(null);
    setSeletorAberto(false);
  }

  function registrarSaida() {
    if (!produtoSelecionado) {
      setFeedback({ success: false, message: 'Selecione o produto da retirada.' });
      return;
    }

    if (!/^\d+$/.test(quantidade.trim())) {
      setFeedback({ success: false, message: 'Informe uma quantidade inteira maior que zero.' });
      return;
    }

    const resultado = retirarProduto(produtoSelecionado.id, Number(quantidade));
    setFeedback(resultado);
    if (!resultado.success) {
      return;
    }

    Keyboard.dismiss();
    atualizarBusca('');
    setProdutoId(null);
    setQuantidade('');
    setSeletorAberto(false);
  }

  return {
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
  };
}
