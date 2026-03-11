import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem("cart");
        return savedCart ? JSON.parse(savedCart) : [];
    });

    // persist in localStorage
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product, productAmount) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.box_id === product.id);

            if (existingItem) {
                return prevCart.map((item) =>
                    item.box_id === product.id
                        ? {
                            ...item,
                            quantity: item.quantity + productAmount < item.quantity_left ? item.quantity + productAmount : item.quantity_left
                        }
                        : item
                );
            } else {
                return [
                    ...prevCart,
                    {
                        box_id: product.id,
                        title: product.title,
                        slug: product.slug,
                        medias: product.medias,
                        price: product.price,
                        discount_price: product.discount_price,
                        quantity: productAmount,
                        quantity_left: product.quantity
                    },
                ];
            }
        });
    };

    const removeFromCart = (id) => {
        setCart((prevCart) => {
            return prevCart.filter((item) => item.box_id !== id);
        });
    };

    const increaseAmount = (id) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.box_id === id);

            if (existingItem) {
                return prevCart.map((item) =>
                    item.box_id === id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                return [
                    ...prevCart,
                    {
                        box_id: product.id,
                        title: product.title,
                        slug: product.slug,
                        medias: product.medias,
                        price: product.price,
                        discount_price: product.discount_price,
                        quantity: productAmount,
                        quantity_left: product.quantity
                    }
                ];
            }
        })
    };

    const decreaseAmount = (id) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.box_id === id);

            if (existingItem) {
                return prevCart.map((item) =>
                    item.box_id === id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                );
            } else {
                return [
                    ...prevCart,
                    {
                        box_id: product.id,
                        title: product.title,
                        slug: product.slug,
                        medias: product.medias,
                        price: product.price,
                        discount_price: product.discount_price,
                        quantity: productAmount,
                        quantity_left: product.quantity
                    }
                ];
            }
        })
    };

    function calculateTotalPrice(price, productAmount) {
        return price * productAmount;
    };

    function calculateFreeShipping(price) {
        const freeShippingMinAmount = 60;
        return freeShippingMinAmount - price;
    };

    function calculateCartTotal() {
        let cartTotal = 0;
        cart.forEach((cartItem) => {
            if (cartItem.discount_price > 0) {
                cartTotal += cartItem.discount_price * cartItem.quantity;
            } else {
                cartTotal += cartItem.price * cartItem.quantity;
            }
        });

        const shippingPrice = 9.9;
        const freeShippingGap = 60 - cartTotal;
        const shippingCost = freeShippingGap > 0 ? shippingPrice : 0;
        const grandTotal = cartTotal + shippingCost;

        return {
            shippingCost,
            cartTotal,
            grandTotal,
            freeShippingGap
        };
    }

    function clearCart() {
        localStorage.setItem("cart", JSON.stringify([]));
    }

    const cartRecap = calculateCartTotal();

    console.log("Carrello: ", cart);
    console.log("Cart recap: ", cartRecap);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, increaseAmount, decreaseAmount, calculateTotalPrice, calculateFreeShipping, cartRecap, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
