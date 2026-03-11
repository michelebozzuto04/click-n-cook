import BoxCounter from "../BoxCounter";
import { useCart } from "../../contexts/CartContext";

export default function BoxInfoWrapper({ box, increaseAmount, decreaseAmount, box_properties, productAmount, boxInCart }) {

    const {
        calculateFreeShipping,
        addToCart,
        calculateTotalPrice,
        cartRecap
    } = useCart();
    console.log(boxInCart);

    return (
        <div className="product-overview d-flex flex-column">
            <div className="title-container">
                <h1 className="mb-3">
                    {box.title}
                </h1>
                <h5 className="mb-5">
                    {box.description}
                </h5>
            </div>
            <div className="tags-container row row-cols-3 row-cols-md-4">
                {
                    box_properties.map((property) => {
                        if (property.id < 4) {
                            return (
                                <div key={property.id} className="h-100">
                                    <div className="tag-container row-gap-2">
                                        <img className="property-icon" src={property.icon_url} alt={property.name} />
                                        <span>
                                            {property.content}
                                        </span>
                                    </div>
                                </div>
                            )
                        }
                    })
                }
            </div>
            <div className="price-container">
                {
                    box.discount_price > 0 && (
                        <div className="price-sale">
                            <span className="item-price-sale">
                                &euro; {calculateTotalPrice(box.discount_price, productAmount).toFixed(2)}
                            </span>
                        </div>
                    )
                }
                <div className="price-regular">
                    <span className="item-price-regular"
                        style={{
                            textDecoration: box.discount_price > 0 ? "line-through" : "none",
                            fontSize: box.discount_price > 0 ? "18px" : "24px",
                            fontWeight: box.discount_price < 1 ? "500" : "400"
                        }}>
                        &euro; {calculateTotalPrice(box.price, productAmount).toFixed(2)}
                    </span>
                    {
                        (box.discount_price === 0 && productAmount > 1) && (
                            <span>
                                Prezzo unitario: &euro; {box.price.toFixed(2)}
                            </span>
                        )
                    }
                </div>
                {
                    (box.quantity > 0 && box.discount_price > 0) && (
                        <div className="col col-3 product-badge sale-badge">
                            <span>
                                In promozione
                            </span>
                        </div>
                    )
                }
            </div>
            <div className="badges-container">
                {
                    (box.discount_price > 0 && productAmount > 1) && (
                        <span>
                            Prezzo unitario: &euro; {box.discount_price.toFixed(2)}
                        </span>
                    )
                }
                {
                    box.quantity === 0 && (
                        <span className="col col-3 product-badge sold-out-badge">
                            Esaurito
                        </span>
                    )
                }
            </div>
            <div className="quantity-purchase-form">
                <BoxCounter
                    box={box}
                    increaseAmount={increaseAmount}
                    decreaseAmount={decreaseAmount}
                    productAmount={productAmount} />
                {
                    (box.quantity > 0 && boxInCart && boxInCart.quantity === boxInCart.quantity_left) && (
                        <span className="d-block text-danger">
                            Quantità massima raggiunta
                        </span>
                    )
                }
            </div>
            {
                box.quantity > 0 && (
                    <div className="availability">
                        <span>
                            Disponibili: {box.quantity}
                            {box.quantity <= 5 && (
                                <span> - Affrettati! Ultime box rimaste</span>
                            )}
                        </span>
                    </div>
                )
            }
            <div className="cart-submit">
                <button
                    className="btn add-to-cart"
                    type="submit"
                    onClick={() => { addToCart(box, productAmount) }}
                    disabled={box.quantity === 0}>
                    Aggiungi al carrello
                </button>
            </div>
            {
                (box.quantity > 0 && cartRecap.cartTotal > 0) && (
                    <div className="shipping-caption mt-4">
                        <div className="alert alert-success" role="alert">
                            {
                                (cartRecap.cartTotal > 0 && cartRecap.cartTotal <= 60) && (
                                    `Aggiungi ${calculateFreeShipping(cartRecap.cartTotal).toFixed(2)} € per ottenere la spedizione gratuita.`
                                )
                            }
                            {
                                (cartRecap.cartTotal > 60 && ("Spedizione gratuita ottenuta con successo."))
                            }
                        </div>
                    </div>
                )
            }
        </div>
    )
}