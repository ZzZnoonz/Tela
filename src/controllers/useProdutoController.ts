import { useRef, useState } from 'react';
import { Keyboard, TextInput } from 'react-native';

import { useInventory } from '../context';
import type { InventoryOperationResult } from '../models/produto';

export function useProdutoController() {
  const { cadastrarProduto: salvarProduto } = useInventory();
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [feedback, setFeedback] = useState<InventoryOperationResult | null>(null);

  const precoRef = useRef<TextInput>(null);
  const quantidadeRef = useRef<TextInput>(null);

  function cadastrarProduto() {
    const precoDigitado = preco.trim();
    const quantidadeDigitada = quantidade.trim();

    if (!nome.trim() || !precoDigitado || !quantidadeDigitada) {
      setFeedback({ success: false, message: 'Preencha todos os campos.' });
      return;
    }

    if (!/^\d+(?:[,.]\d{1,2})?$/.test(precoDigitado)) {
      setFeedback({ success: false, message: 'Informe um preço com até duas casas decimais.' });
      return;
    }

    if (!/^\d+$/.test(quantidadeDigitada)) {
      setFeedback({ success: false, message: 'Informe uma quantidade inteira a partir de zero.' });
      return;
    }

    const resultado = salvarProduto({
      nome,
      preco: Number(precoDigitado.replace(',', '.')),
      quantidade: Number(quantidadeDigitada),
    });

    setFeedback(resultado);
    if (!resultado.success) {
      return;
    }

    Keyboard.dismiss();
    setNome('');
    setPreco('');
    setQuantidade('');
  }

  return {
    nome,
    setNome,
    preco,
    setPreco,
    quantidade,
    setQuantidade,
    precoRef,
    quantidadeRef,
    feedback,
    cadastrarProduto,
  };
}
