import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext'
import 'bootstrap';
import ConfirmPopup from './ConfirmPopup';
import { useState } from 'react';

function CartItemsList() {

    const { cart, increaseAmount, decreaseAmount, removeFromCart } = useCart();
    const [elementId, setElementId] = useState();

    return (
        <>
            <div className="row cart-list-header border-bottom py-2">
                <div className="col-4 fw-bold">Prodotto</div>
                <div className="d-none col-2 fw-bold d-md-flex">Prezzo</div>
                <div className="d-none col-3 fw-bold d-md-flex">Quantità</div>
                <div className="d-none col-2 fw-bold d-md-flex">Totale</div>
                <div className="d-none col fw-bold d-md-flex"></div>
            </div>
            <ul className='list-unstyled'>
                {cart.map((cartItem) => {
                    return (
                        <li key={cartItem.box_id} className="border-bottom py-2">
                            <div className="row">
                                <div className="d-flex d-md-none col-12 flex-column cart-item-card">
                                    <div className='row'>
                                        <Link to={`/boxes/${cartItem.slug}`}>
                                            <div className="d-flex justify-content-start align-items-center gap-3">
                                                <img className='object-fit-cover border rounded' width={100} height={80} src={cartItem.medias[0].filename} />
                                                <div className='cart-item-info'>
                                                    <p className='fs-5 fw-bold mb-0 cart-item-title'>{cartItem.title}</p>
                                                    <p className='fs-6 fw-semibold mb-0 cart-item-shipping'>Spedizione Standard</p>
                                                </div>
                                            </div>
                                        </Link>
                                    </div>

                                    <div className='row d-flex justify-content-center'>
                                        <div className="col">
                                            <div className="quantity-button">
                                                <button
                                                    className="value-control decrease-control"
                                                    onClick={() => decreaseAmount(cartItem.box_id)}
                                                    title="Decrease value"
                                                    aria-label="Decrease value"
                                                    disabled={cartItem.quantity === 1}>
                                                    <i className="bi bi-dash-lg"></i>
                                                </button>
                                                <input
                                                    className="quantity-input text-center w-100"
                                                    type="number"
                                                    name="quantity-input"
                                                    id="quantity-input"
                                                    value={cartItem.quantity}
                                                    readOnly />
                                                <button
                                                    className="value-control increase-control"
                                                    onClick={() => increaseAmount(cartItem.box_id)}
                                                    title="Increase value"
                                                    aria-label="Increase value"
                                                    disabled={cartItem.quantity === cartItem.quantity_left}>
                                                    <i className="bi bi-plus-lg"></i>
                                                </button>
                                            </div>
                                        </div>

                                        <div className="col-4 d-flex justify-content-end">
                                            <button type="button" className="btn btn-outline-danger" data-bs-toggle="modal" data-bs-target="#staticBackdrop" onClick={() => setElementId(cartItem.box_id)}>
                                                <i className="bi bi-trash3"></i>
                                            </button>
                                        </div>
                                    </div>

                                    <div className='row'>
                                        <div className='col flex-row align-items-start'>
                                            <p className='mb-0 fs-5'>Prezzo unitario: <span className='mb-0 fw-bold fs-5'>{cartItem.discount_price > 0 ? `${cartItem.discount_price.toFixed(2)} €` : `${cartItem.price.toFixed(2)} €`}</span></p>
                                            <p className='mb-0 fs-5'>Prezzo totale: <span className='mb-0 fw-bold fs-5'>{cartItem.discount_price > 0 ? (cartItem.discount_price * cartItem.quantity).toFixed(2) : (cartItem.price * cartItem.quantity).toFixed(2)} €</span></p>
                                        </div>
                                    </div>

                                </div>
                                <div className="d-none d-md-flex col-4 cart-item-card">
                                    <Link to={`/boxes/${cartItem.slug}`}>
                                        <div className="d-flex justify-content-start align-items-center gap-3">
                                            <img className='object-fit-cover border rounded' width={100} height={80} src={cartItem.medias[0].filename} />
                                            <div className='cart-item-info'>
                                                <p className='fs-5 fw-bold mb-0 cart-item-title'>{cartItem.title}</p>
                                                <p className='fs-6 fw-semibold mb-0 cart-item-shipping'>Spedizione Standard</p>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                                <div className="d-none d-md-flex col-2 d-flex flex-column justify-content-center">
                                    <p
                                        className={cartItem.discount_price > 0 ? 'mb-0 text-decoration-line-through' : 'mb-0 fs-5'}
                                    >{cartItem.price.toFixed(2)} €</p>
                                    <p className='mb-0 fs-5'>{cartItem.discount_price > 0 && `${cartItem.discount_price.toFixed(2)} €`}</p>
                                </div>
                                <div className="d-none d-md-flex col-3 d-flex align-items-center">
                                    <div className="quantity-button">
                                        <button
                                            className="value-control decrease-control"
                                            onClick={() => decreaseAmount(cartItem.box_id)}
                                            title="Decrease value"
                                            aria-label="Decrease value"
                                            disabled={cartItem.quantity === 1}>
                                            <i className="bi bi-dash-lg"></i>
                                        </button>
                                        <input
                                            className="quantity-input text-center w-25"
                                            type="number"
                                            name="quantity-input"
                                            id="quantity-input"
                                            value={cartItem.quantity}
                                            readOnly />
                                        <button
                                            className="value-control increase-control"
                                            onClick={() => increaseAmount(cartItem.box_id)}
                                            title="Increase value"
                                            aria-label="Increase value"
                                            disabled={cartItem.quantity === cartItem.quantity_left}>
                                            <i className="bi bi-plus-lg"></i>
                                        </button>
                                    </div>
                                </div>
                                <div className="d-none d-md-flex col-2 d-flex align-items-center">
                                    <p className='fs-5 mb-0'>{cartItem.discount_price > 0 ? (cartItem.discount_price * cartItem.quantity).toFixed(2) : (cartItem.price * cartItem.quantity).toFixed(2)} €</p>
                                </div>
                                <div className="d-none d-md-flex col d-flex align-items-center">
                                    <button type="button" className="btn btn-outline-danger" data-bs-toggle="modal" data-bs-target="#staticBackdrop" onClick={() => setElementId(cartItem.box_id)}>
                                        <i className="bi bi-trash3"></i>
                                    </button>
                                </div>
                            </div>
                        </li>
                    )
                })}
            </ul>

            <ConfirmPopup id={elementId} />
        </>
    )
}

export default CartItemsList