export type StockStatus = 'Em Estoque' | 'Estoque Baixo' | 'Esgotado';

export interface StockProduct {
  id: number;
  nome: string;
  preco: number;
  quantidade: number;
  estoqueMinimo: number;
  sku: string;
}

export interface NewStockProduct {
  nome: string;
  preco: number;
  quantidade: number;
}

export interface InventoryOperationResult {
  success: boolean;
  message: string;
}

export const DEFAULT_MINIMUM_STOCK = 5;

export const produtosEmEstoque: StockProduct[] = [
  {
    id: 1,
    nome: 'Teclado Mecânico',
    preco: 289.9,
    sku: 'TEC-001',
    quantidade: 18,
    estoqueMinimo: DEFAULT_MINIMUM_STOCK,
  },
  {
    id: 2,
    nome: 'Mouse sem fio',
    preco: 129.9,
    sku: 'MOU-002',
    quantidade: 4,
    estoqueMinimo: DEFAULT_MINIMUM_STOCK,
  },
  {
    id: 3,
    nome: 'Monitor 24 polegadas',
    preco: 899.9,
    sku: 'MON-003',
    quantidade: 11,
    estoqueMinimo: DEFAULT_MINIMUM_STOCK,
  },
  {
    id: 4,
    nome: 'Cabo HDMI',
    preco: 39.9,
    sku: 'CAB-004',
    quantidade: 3,
    estoqueMinimo: DEFAULT_MINIMUM_STOCK,
  },
];
