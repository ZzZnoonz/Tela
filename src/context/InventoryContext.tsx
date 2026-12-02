import {
  PropsWithChildren,
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react';

import {
  InventoryOperationResult,
  NewStockProduct,
  StockProduct,
  produtosEmEstoque,
} from '../models/produto';
import {
  InventoryTransition,
  incluirProduto,
  retirarProduto,
} from '../controllers/estoqueController';

interface InventoryContextData {
  produtos: StockProduct[];
  cadastrarProduto: (produto: NewStockProduct) => InventoryOperationResult;
  registrarSaida: (
    produtoId: number,
    quantidade: number
  ) => InventoryOperationResult;
}

const InventoryContext = createContext<InventoryContextData | undefined>(
  undefined
);

export function InventoryProvider({ children }: PropsWithChildren) {
  const [produtos, setProdutos] = useState<StockProduct[]>(() =>
    produtosEmEstoque.map((produto) => ({ ...produto }))
  );
  const estoqueAtual = useRef(produtos);

  const aplicar = useCallback((transicao: InventoryTransition): InventoryOperationResult => {
    if (transicao.success) {
      // A próxima operação já usa o saldo atualizado, mesmo antes do render.
      estoqueAtual.current = transicao.produtos;
      setProdutos(transicao.produtos);
    }

    return { success: transicao.success, message: transicao.message };
  }, []);

  const cadastrarProduto = useCallback(
    (produto: NewStockProduct) => aplicar(incluirProduto(estoqueAtual.current, produto)),
    [aplicar]
  );

  const registrarSaida = useCallback(
    (produtoId: number, quantidade: number) =>
      aplicar(retirarProduto(estoqueAtual.current, produtoId, quantidade)),
    [aplicar]
  );

  const value = useMemo(
    () => ({ produtos, cadastrarProduto, registrarSaida }),
    [cadastrarProduto, produtos, registrarSaida]
  );

  return (
    <InventoryContext.Provider value={value}>
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const context = useContext(InventoryContext);

  if (!context) {
    throw new Error('useInventory deve ser usado dentro de InventoryProvider.');
  }

  return context;
}
