import { useState, useMemo, useCallback } from "react";

export const useCart = (initialCart = []) => {
    const [cart, setCart] = useState(initialCart);
    const taxPercentage = 11;

    const subtotal = useMemo(
        () => cart.reduce((acc, item) => acc + item.price * item.qty, 0),
        [cart],
    );

    const taxAmount = useMemo(
        () => Math.round(subtotal * (taxPercentage / 100)),
        [subtotal],
    );

    const total = subtotal + taxAmount;

    const cartCount = useMemo(
        () => cart.reduce((a, i) => a + i.qty, 0),
        [cart],
    );

    const addToCart = useCallback((product) => {
        setCart((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                if (existing.qty + 1 > product.stock) {
                    return prev;
                }
                return prev.map((item) =>
                    item.id === product.id
                        ? { ...item, qty: item.qty + 1 }
                        : item,
                );
            }
            return [...prev, { ...product, qty: 1 }];
        });
    }, []);

    const updateQty = useCallback((id, delta) => {
        setCart((prev) =>
            prev.map((i) => {
                if (i.id === id) {
                    const newQty = i.qty + delta;
                    // Prevent increasing beyond stock
                    if (delta > 0 && newQty > i.stock) {
                        return i;
                    }
                    return { ...i, qty: Math.max(1, newQty) };
                }
                return i;
            }),
        );
    }, []);

    const removeFromCart = useCallback((id) => {
        setCart((prev) => prev.filter((i) => i.id !== id));
    }, []);

    const clearCart = useCallback(() => {
        setCart([]);
    }, []);

    return {
        cart,
        subtotal,
        taxAmount,
        taxPercentage,
        total,
        cartCount,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        setCart,
    };
};
