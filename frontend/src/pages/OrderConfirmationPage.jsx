import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import CheckOutCart from "../components/CheckOutPage/CheckOutCart";

export default function OrderConfirmationPage() {

    const location = useLocation()
    const { cart, cartRecap } = useCart();
    const navigation = useNavigate();
    console.log(cart, cartRecap);
    const responseData = location.state?.responseData
    const success = responseData?.status === 201
    console.log(responseData);

    const fail = [409, 500, 422].includes(responseData?.status);

    return (
        <main>
            <div className="container my-5">
                {
                    success && (
                        <div className="order-page row row-cols-sm-1 row-cols-md-2">
                            <div className="col">
                                <h2 className="mb-4">
                                    Il tuo ordine è andato a buon fine!
                                </h2>
                                <p>
                                    Codice ordine: {responseData.invoice.id}
                                    <br />
                                    Stiamo inviando un'email di conferma.
                                    <br />
                                    Riceverai le box entro 48 ore.
                                </p>
                                <h5>
                                    I tuoi dati:
                                </h5>
                                <ul className="list-unstyled">
                                    <li>
                                        {responseData.customer.first_name} {responseData.customer.last_name}
                                    </li>
                                    <li>
                                        {responseData.customer.shipping_address}
                                    </li>
                                    <li>
                                        {
                                            `${responseData.customer.shipping_postal_code} ${responseData.customer.shipping_city} (${responseData.customer.shipping_state})`
                                        }
                                    </li>
                                    <li>
                                        {responseData.customer.shipping_region}, {responseData.customer.shipping_country}
                                    </li>
                                </ul>
                                {
                                    responseData.customer.billing_country != "Italia" && (
                                        <div>
                                            <h5>
                                                I tuoi dati di fatturazione:
                                            </h5>
                                            <ul className="list-unstyled">
                                                <li>
                                                    {responseData.customer.billing_address}
                                                </li>
                                                <li>
                                                    {responseData.customer.billing_postal_code} {responseData.customer.billing_city}
                                                </li>
                                                <li>
                                                    {responseData.customer.billing_country} {responseData.customer.billing_region}
                                                </li>
                                            </ul>
                                        </div>
                                    )
                                }
                            </div>
                            <div className="col">
                                <h4>
                                    Riepilogo ordine:
                                </h4>
                                <CheckOutCart />
                            </div>
                        </div>
                    )
                }
                {
                    fail && (
                        <div className="order-page align-items-center row p-3 my-3">
                            <div className="col-8">
                                <h1 className="mb-4">
                                    Purtroppo c'è stato un problema
                                </h1>
                                <h5>
                                    {responseData.message}
                                </h5>
                            </div>
                            <div className="col-4">
                                <img src={"/icons/sadness.gif"} alt="" />
                            </div>
                        </div>
                    )
                }
                <div className="my-3">
                    <button
                        className="navigation-btn"
                        onClick={() => navigation("/boxes")}
                    >
                        <i className="bi bi-chevron-left"></i>
                        {`    Torna allo shopping`}
                    </button>
                </div>
            </div>
        </main >
    )
}