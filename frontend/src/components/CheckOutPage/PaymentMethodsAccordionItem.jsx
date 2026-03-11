export default function PaymentMethodsAccordionItem({ method, selected, handleSelect }) {

    return (
        <div>
            <label className="accordion-header">
                <input
                    type="radio"
                    name="payment"
                    value={method.name}
                    checked={selected === method.name}
                    onChange={(e) => handleSelect(e.target.value)}
                />
                {method.name}
            </label>
            {selected === method.name && (
                <div className="accordion-content">
                    <p>{method.text}</p>
                </div>
            )}
        </div>
    )
}