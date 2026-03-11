import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useState } from 'react';
import CartItemsList from '../components/CartPage/CartItemsList';

function CartPage() {

    const { cart, cartTotal, grandTotal, shippingCost, freeShippingGap } = useCart();
    const [shippingPrice, setShippingPrice] = useState(9.90);

    console.log(cart);


    function calculateCartTotal() {
        let cartTotal = 0;
        cart.forEach((cartItem) => {
            if (cartItem.discount_price > 0) {
                cartTotal += cartItem.discount_price * cartItem.quantity;
            } else {
                cartTotal += cartItem.price * cartItem.quantity;
            }
        });

        const freeShippingGap = 60 - cartTotal;
        const shippingCost = freeShippingGap > 0 ? shippingPrice : 0;

        const grandTotal = cartTotal + shippingCost;

        return {
            shipping: shippingCost,
            cartTotal,
            grandTotal,
            freeShippingGap
        };
    }

    return (
        <>
            {
                cart.length === 0 ? (
                    <h1 className='cart-empty-title'>Il carrello è vuoto.</h1>
                ) : (
                    <div className="container my-5">
                        <h2 className='theme-titles'>
                            Il tuo carrello ({cart.length > 1 ? `${cart.length} prodotti` : `${cart.length} prodotto`})
                        </h2>


                        <CartItemsList />

                        <div className="cta-container">
                            <p className='mb-0'>Subtotale: {calculateCartTotal().cartTotal.toFixed(2)} €</p>
                            <p className='mb-0'>Spedizione: {calculateCartTotal().freeShippingGap > 0 ? `${calculateCartTotal().shipping.toFixed(2)} €` : 'Gratis'}</p>
                            <h3 className='mb-3'>Totale complessivo: {calculateCartTotal().grandTotal.toFixed(2)} €</h3>
                            <div className="alert alert-success" role="alert">
                                {calculateCartTotal().freeShippingGap > 0 ? `Aggiungi ${calculateCartTotal().freeShippingGap.toFixed(2)} € per ottenere la spedizione gratuita.` : 'Spedizione gratuita ottenuta con successo.'}
                            </div>
                            <Link to={'/cart/checkout'} >
                                <button className='checkout-btn'>Checkout</button>
                            </Link>
                        </div>
                    </div>
                )
            }
        </>
    )
}

export default CartPage