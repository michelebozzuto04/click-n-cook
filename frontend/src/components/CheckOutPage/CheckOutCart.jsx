import { useCart } from '../../contexts/CartContext';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function CheckOutCart() {

    const { cart } = useCart();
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

        <div className="pt-2">
            {
                cart.map((cartItem) => {
                    return (
                        <div key={cartItem.box_id} className="row align-items-center mb-5">
                            <div className="col-3">
                                <Link to={`/boxes/${cartItem.slug}`}>
                                    <img
                                        src={cartItem.medias[0].filename}
                                        className="cart-item-img"
                                        alt={cartItem.title} />
                                </Link>
                            </div>
                            <div className="col-6">
                                <Link className='text-black' to={`/boxes/${cartItem.slug}`}>
                                    {cartItem.title}
                                </Link>
                            </div>
                            <div className="col-1">
                                x {cartItem.quantity}
                            </div>
                            <div className="col-2 text-end">
                                € {cartItem.discount_price > 0 ? cartItem.discount_price.toFixed(2) : cartItem.price.toFixed(2)}
                            </div>
                        </div>
                    )
                })
            }
            <div className="cost-recap">
                <div className="row">
                    <div className="col-6 theme-titles">
                        <h5>
                            Subtotale:
                        </h5>
                    </div>
                    <div className="col-6 text-end">
                        <h5>
                            € {calculateCartTotal().cartTotal.toFixed(2)}
                        </h5>
                    </div>
                </div>
                <div className="row">
                    <div className="col-6 theme-titles">
                        <h5>
                            Spedizione:
                        </h5>
                    </div>
                    <div className="col-6 text-end">
                        <h5>
                            {calculateCartTotal().freeShippingGap > 0 ? `€ ${calculateCartTotal().shipping.toFixed(2)}` : 'Gratis'}
                        </h5>
                    </div>
                </div>
                <div className="row">
                    <div className="col-8 theme-titles">
                        <h4 className='mt-4'>
                            Totale complessivo:
                        </h4>
                    </div>
                    <div className="col-4 text-end">
                        <h4 className='mt-4'>
                            € {calculateCartTotal().grandTotal.toFixed(2)}
                        </h4>
                    </div>
                </div>
            </div>
        </div>
    )
}