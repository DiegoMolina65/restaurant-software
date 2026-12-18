import { useMemo, useState } from "react";
import "./App.css";
import type { Food } from "./components/CardFood";
import Cart, { type CartItem } from "./components/Cart";
import FoodDetail, { type AddToCartPayload } from "./components/FoodDetail";
import Header from "./components/Header";
import MenuFood from "./components/MenuFood";

const TABLE_NUMBER = 13;

function buildCartItemKey(payload: AddToCartPayload): string {
  const extraIds = [...payload.extras]
    .map((e) => e.id)
    .sort()
    .join(",");
  return `${payload.food.id}::${extraIds}::${payload.notes.trim().toLowerCase()}`;
}

function App() {
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const cartQuantities = useMemo(() => {
    const counts: Record<number, number> = {};
    for (const item of cartItems) {
      counts[item.food.id] = (counts[item.food.id] ?? 0) + item.quantity;
    }
    return counts;
  }, [cartItems]);

  const handleAddToCart = (payload: AddToCartPayload) => {
    const key = buildCartItemKey(payload);
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + payload.quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          key,
          food: payload.food,
          quantity: payload.quantity,
          extras: payload.extras,
          notes: payload.notes
        }
      ];
    });
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <main className="min-h-screen bg-[#FFFCF6]">
      <Header tableNumber={TABLE_NUMBER} />
      <MenuFood
        onSelect={setSelectedFood}
        cartQuantities={cartQuantities}
        hasCartItems={cartItems.length > 0}
      />
      <FoodDetail
        food={selectedFood}
        onClose={() => setSelectedFood(null)}
        onAddToCart={handleAddToCart}
      />
      <Cart
        items={cartItems}
        tableNumber={TABLE_NUMBER}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </main>
  );
}

export default App;
