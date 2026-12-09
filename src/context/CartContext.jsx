import { createContext, useContext, useState } from "react";

// contexto
// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext()

// cosumer - hook personalizado
// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => {
    const context = useContext(CartContext)

    if (!context) {
        throw new Error(
            'useCart debe ser usado dentro de un provider'
        )
    }

    return context
}

// provider
export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([])

    const addToCart = (product, quantity) => {
        const itemInCart = cart.find(item => item.id === product.id)

        if (itemInCart) {
            const updatedCart = cart.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + quantity }
                    : item
            )
            setCart(updatedCart)
        } else {
            setCart(prevCart => [...prevCart, { ...product, quantity }])
        }
    }

    const removeProduct = (productId)=>{
        const updateCart = cart.filter(item => item.id != productId)
        setCart(updateCart)
    }

    const isInCart = (productId) => {
        return cart.some(item => item.id === productId)
    }

    const getCurrentQuantity = (productId) => {
        const item = cart.find(item => item.id === productId)
        return item ? item.quantity : 0
    }

    const clearCart = () => {
        setCart([])
    }

    const getCartQuantity = () => {
        return cart.reduce(
            (total, item) => total + item.quantity,
            0
        )
    }

    const getCartTotal = () => {
        return cart.reduce(
            (total, item) =>
                total + item.price * item.quantity,
            0
        )
    }

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                removeProduct,
                isInCart,
                getCurrentQuantity,
                clearCart,
                getCartQuantity,
                getCartTotal
            }}
        >
            {children}
        </CartContext.Provider>
    )
}
