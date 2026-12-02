import {
  DEFAULT_MINIMUM_STOCK,
  NewStockProduct,
  StockProduct,
  StockStatus,
} from '../models/produto';

export type InventoryTransition =
  | { success: true; message: string; produtos: StockProduct[] }
  | { success: false; message: string };

export interface StockSummary {
  totalItens: number;
  produtosParaReposicao: number;
  valorEstimado: number;
}

function criarSku(nome: string, id: number) {
  const prefixo = nome
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]/g, '')
    .slice(0, 3)
    .toUpperCase()
    .padEnd(3, 'X');

  return `${prefixo}-${String(id).padStart(3, '0')}`;
}

export function incluirProduto(
  produtos: readonly StockProduct[],
  dados: NewStockProduct
): InventoryTransition {
  const nome = dados.nome.trim();
  const { preco, quantidade } = dados;

  if (!nome) {
    return { success: false, message: 'Informe o nome do produto.' };
  }
  if (!Number.isFinite(preco) || preco <= 0) {
    return { success: false, message: 'Informe um preço maior que zero.' };
  }
  if (!Number.isSafeInteger(quantidade) || quantidade < 0) {
    return {
      success: false,
      message: 'Informe uma quantidade inteira e válida a partir de zero.',
    };
  }

  const id = produtos.reduce((maior, produto) => Math.max(maior, produto.id), 0) + 1;
  const novoProduto: StockProduct = {
    id,
    nome,
    preco,
    quantidade,
    estoqueMinimo: DEFAULT_MINIMUM_STOCK,
    sku: criarSku(nome, id),
  };

  return {
    success: true,
    message: `${nome} cadastrado com sucesso.`,
    produtos: [novoProduto, ...produtos],
  };
}

export function retirarProduto(
  produtos: readonly StockProduct[],
  produtoId: number,
  quantidade: number
): InventoryTransition {
  if (!Number.isSafeInteger(quantidade) || quantidade <= 0) {
    return { success: false, message: 'Informe uma quantidade inteira maior que zero.' };
  }

  const selecionado = produtos.find((produto) => produto.id === produtoId);
  if (!selecionado) {
    return { success: false, message: 'Selecione um produto válido.' };
  }
  if (quantidade > selecionado.quantidade) {
    return {
      success: false,
      message: `Saldo insuficiente. Estoque disponível: ${selecionado.quantidade}.`,
    };
  }

  const unidade = quantidade === 1 ? 'unidade' : 'unidades';
  return {
    success: true,
    message: `Saída registrada: ${quantidade} ${unidade} de ${selecionado.nome}.`,
    produtos: produtos.map((produto) =>
      produto.id === produtoId
        ? { ...produto, quantidade: produto.quantidade - quantidade }
        : produto
    ),
  };
}

export function obterStatusProduto(produto: StockProduct): StockStatus {
  if (produto.quantidade === 0) {
    return 'Esgotado';
  }

  return produto.quantidade <= produto.estoqueMinimo
    ? 'Estoque Baixo'
    : 'Em Estoque';
}

export function calcularResumoEstoque(produtos: readonly StockProduct[]): StockSummary {
  return produtos.reduce<StockSummary>(
    (resumo, produto) => {
      resumo.totalItens += produto.quantidade;
      resumo.valorEstimado += produto.preco * produto.quantidade;

      if (obterStatusProduto(produto) !== 'Em Estoque') {
        resumo.produtosParaReposicao += 1;
      }

      return resumo;
    },
    { totalItens: 0, produtosParaReposicao: 0, valorEstimado: 0 }
  );
}
