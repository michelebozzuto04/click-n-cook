import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { useCart } from "../contexts/CartContext";
import { useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import ValidationSchema from "../utilities/ValidationSchema";
import ShippingForm from "../components/CheckOutPage/ShippingForm";
import CheckOutCart from "../components/CheckOutPage/CheckOutCart";

export default function CheckOutPage() {

    const { cart } = useCart();
    const navigate = useNavigate();

    const methods = useForm({
        resolver: yupResolver(ValidationSchema),
        mode: "onBlur"
    });

    const [customerData, setCustomerData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        tax_code: "",
        phone_country_code: "+39",
        phone_number: 0,
        billing_country: "Italia",
        billing_region: "",
        billing_state: "",
        billing_city: "",
        billing_postal_code: "",
        billing_address: "",
        shipping_country: "Italia",
        shipping_region: "",
        shipping_state: "",
        shipping_city: "",
        shipping_postal_code: "",
        shipping_address: ""
    })

    console.log(customerData);


    const [invoiceData, setInvoiceData] = useState({
        total_price: 0,
        invoice_date: null,
        shipping_cost: 0,
        payment_method: "Carta di credito"
    });

    const checkout_url = "http://localhost:3000/api/box-invoice"

    const onSubmit = async (data) => {
        console.log("Validated data:", data);
        let cartTotal = 0;
        cart.forEach(item => {
            cartTotal += (item.discount_price > 0 ? item.discount_price : item.price) * item.quantity;
        });

        const freeShippingGap = 60 - cartTotal;
        const shippingCost = freeShippingGap > 0 ? 9.9 : 0;
        const grandTotal = cartTotal + shippingCost;
        const now = new Date();
        const invoiceDate = now.toISOString().slice(0, 19).replace("T", " ")

        const transaction = {
            customer: customerData,
            invoice: {
                ...invoiceData,
                total_price: grandTotal,
                invoice_date: invoiceDate,
            },
            box_invoice: cart.map(cartItem => {
                return (
                    {
                        box_id: cartItem.box_id,
                        price: cartItem.price,
                        discount_price: cartItem.discount_price,
                        quantity: cartItem.quantity
                    }
                )
            })
        }

        const response = await fetch(checkout_url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(transaction)
        })

        console.log(response);

        const responseData = await response.json()

        console.log(responseData);

        navigate("/cart/checkout/order-result", { state: { responseData } })
    }

    return (
        <main>
            <div className="container pb-5">
                <div className="row border-decoration">
                    <section className="col-6 checkout-forms pe-5">
                        <FormProvider {...methods}>
                            <div className="form-wrapper">
                                <form onSubmit={methods.handleSubmit(onSubmit)}>
                                    <ShippingForm
                                        customerData={customerData}
                                        setCustomerData={setCustomerData}
                                        invoiceData={invoiceData}
                                        setInvoiceData={setInvoiceData} />
                                    <button
                                        className="w-100 order-confirm"
                                        type="submit">
                                        Conferma l'ordine
                                    </button>
                                </form>
                            </div>
                        </FormProvider>
                    </section>
                    <section className="col-6 cart-summary ps-5">
                        <div className='checkout-cart'>
                            <h3 className='theme-titles-center'>
                                Riepilogo Carrello
                            </h3>
                            <CheckOutCart />
                        </div>
                    </section>
                </div>
            </div >
        </main >
    )
}