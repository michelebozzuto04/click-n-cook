import { useState } from "react";
import { useFormContext } from "react-hook-form";
import PaymentMethodsAccordionItem from "./PaymentMethodsAccordionItem";

export default function PaymentMethodsAccordion({ invoiceData, setInvoiceData }) {
    const [selected, setSelected] = useState("Carta di credito");
    const { register, setValue, watch, formState: { errors } } = useFormContext();

    const payment_methods = [
        { id: 1, name: "Carta di credito", text: "" },
        { id: 2, name: "Contrassegno", text: "Pagamento in contanti al corriere al momento della consegna." },
        { id: 3, name: "PayPal", text: "Verrai reindirizzato a PayPal per completare il pagamento." },
        { id: 4, name: "Satispay", text: "Completa il pagamento con l’app Satispay." },
    ];

    const handleSelect = (value) => {
        setSelected(value);
        setValue("invoiceData.payment_method", value, { shouldValidate: true });
        setInvoiceData(prev => ({ ...prev, payment_method: value }));
    };

    const paymentMethod = watch("invoiceData.payment_method");

    return (
        <div className="accordion">
            <div>
                <label className="accordion-header">
                    <input
                        type="radio"
                        {...register("invoiceData.payment_method")}
                        name="payment"
                        value={payment_methods[0].name}
                        checked={selected === payment_methods[0].name}
                        onChange={(e) => handleSelect(e.target.value)}
                    />
                    Carta di credito
                </label>
                {selected === payment_methods[0].name && (
                    <div className="accordion-content">
                        <div className="row">
                            <div className="col-12">
                                <input
                                    {...register("invoiceData.card_number")}
                                    className="credit-card-fields"
                                    type="text"
                                    placeholder="Numero carta"
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-8">
                                <input
                                    {...register("invoiceData.card_expiry")}
                                    className="credit-card-fields"
                                    type="text"
                                    placeholder="Data di scadenza (MM/AA)"
                                />
                            </div>
                            <div className="col-4">
                                <input
                                    {...register("invoiceData.card_cvv")}
                                    className="credit-card-fields"
                                    type="text"
                                    placeholder="CVV"
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12">
                                <input
                                    {...register("invoiceData.card_name")}
                                    className="credit-card-fields"
                                    type="text"
                                    placeholder="Nome sulla carta"
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {payment_methods
                .filter((method) => method.id !== 1)
                .map((method) => (
                    <PaymentMethodsAccordionItem
                        key={method.id}
                        method={method}
                        selected={selected}
                        handleSelect={handleSelect}
                    />
                ))}
        </div>
    );
}