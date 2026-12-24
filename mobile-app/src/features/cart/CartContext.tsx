import React, { createContext, useContext, useMemo, useState } from "react";
import type { Product } from "../../types/database";

type CartLine = { product: Product; quantity: number };
type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (product: Product) => void;
  changeQuantity: (productId: string, quantity: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
};
const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const value = useMemo<CartContextValue>(() => ({
    lines,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    subtotal: lines.reduce((sum, line) => sum + (line.product.price_dzd ?? 0) * line.quantity, 0),
    add: (product) => setLines((current) => {
      if (product.stock_quantity <= 0 || product.price_dzd == null) return current;
      const found = current.find((line) => line.product.id === product.id);
      if (found) return current.map((line) => line.product.id === product.id
        ? { ...line, quantity: Math.min(line.quantity + 1, Math.max(1, product.stock_quantity)) } : line);
      return [...current, { product, quantity: 1 }];
    }),
    changeQuantity: (productId, quantity) => setLines((current) => quantity <= 0
      ? current.filter((line) => line.product.id !== productId)
      : current.map((line) => line.product.id === productId
        ? { ...line, quantity: Math.min(quantity, Math.max(1, line.product.stock_quantity)) } : line)),
    remove: (productId) => setLines((current) => current.filter((line) => line.product.id !== productId)),
    clear: () => setLines([]),
  }), [lines]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}
