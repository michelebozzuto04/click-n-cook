import { useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";

export default function BillingInfoForm({ customerData, setCustomerData, statiUE, provinceItaliane, regioniItaliane }) {

    const [useShippingAsBilling, setUseShippingAsBilling] = useState(true);
    const { register, setValue, formState: { errors } } = useFormContext();

    useEffect(() => {
        Object.keys(customerData).forEach(key => setValue(`customerData.${key}`, customerData[key]));
    }, [customerData, setValue])

    return (
        <>
            <div className="form-check ps-4 my-3">
                <input
                    className="form-check-input"
                    type="checkbox"
                    id="shipAsBill"
                    checked={useShippingAsBilling}
                    onChange={(e) => setUseShippingAsBilling(e.target.checked)} />
                <label className="form-check-label" htmlFor="shipAsBill">
                    Usa l'indirizzo di spedizione come indirizzo di fatturazione
                </label>
            </div>
            {!useShippingAsBilling && (
                <div>
                    <div className="row">
                        <div className={customerData.billing_country === "Italia" ? "col-8" : "col-12"}>
                            <select
                                {...register("customerData.billing_country")}
                                className="form-element"
                                required
                                onChange={(e) => {
                                    setCustomerData(prev => ({
                                        ...prev,
                                        billing_country: e.target.value
                                    }));
                                }}>
                                <option defaultValue={customerData.billing_country}>
                                    {customerData.billing_country}
                                </option>
                                {
                                    statiUE.map((stato) => {
                                        return (
                                            <option key={stato.id} value={stato.name}>
                                                {stato.name}
                                            </option>
                                        )
                                    })
                                }
                            </select>
                            {
                                errors.customerData?.billing_country &&
                                <span className="text-danger">
                                    {errors.customerData.billing_country.message}
                                </span>
                            }
                        </div>
                        {customerData.billing_country === "Italia" && (
                            <div className="col-4">
                                <select
                                    {...register("customerData.billing_region")}
                                    required
                                    className="form-element"
                                    onChange={(e) => {
                                        setCustomerData(prev => ({
                                            ...prev,
                                            billing_region: e.target.value
                                        }));
                                    }}
                                >
                                    <option value="">
                                        Regione
                                    </option>
                                    {regioniItaliane.map((r) => (
                                        <option key={r.id} value={r.nome}>
                                            {r.nome}
                                        </option>
                                    ))}
                                </select>
                                {
                                    errors.customerData?.billing_region &&
                                    <span className="text-danger">
                                        {errors.customerData.billing_region.message}
                                    </span>
                                }
                            </div>
                        )}
                    </div>
                    <div className="row">
                        <div className="col-12">
                            <input
                                {...register("customerData.billing_address")}
                                required
                                className="form-element"
                                type="text"
                                placeholder="Indirizzo di fatturazione"
                                onChange={(e) => {
                                    setCustomerData(prev => ({
                                        ...prev, billing_address: e.target.value
                                    }))
                                }} />
                            {
                                errors.customerData?.billing_address &&
                                <span className="text-danger">
                                    {errors.customerData.billing_address.message}
                                </span>
                            }
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-4">
                            <input
                                {...register("customerData.billing_postal_code")}
                                required
                                className="form-element"
                                type="text"
                                placeholder="Codice postale"
                                onChange={(e) => {
                                    setCustomerData(prev => ({
                                        ...prev, billing_postal_code: e.target.value
                                    }))
                                }} />
                            {
                                errors.customerData?.billing_postal_code &&
                                <span className="text-danger">
                                    {errors.customerData.billing_postal_code.message}
                                </span>
                            }
                        </div>
                        <div className="col-4">
                            <input
                                {...register("customerData.billing_city")}
                                required
                                className="form-element"
                                type="text"
                                placeholder="Città"
                                onChange={(e) => {
                                    setCustomerData(prev => ({
                                        ...prev, billing_city: e.target.value
                                    }))
                                }}
                            />
                            {
                                errors.customerData?.billing_city &&
                                <span className="text-danger">
                                    {errors.customerData.billing_city.message}
                                </span>
                            }
                        </div>
                        <div className="col-4">
                            <select
                                {...register("customerData.billing_state")}
                                required
                                className="form-element"
                                placeholder="Provincia"
                                onChange={(e) => {
                                    setCustomerData(prev => ({
                                        ...prev, billing_state: e.target.value
                                    }))
                                }}>
                                {customerData.billing_country === "Italia" ? (
                                    <>
                                        <option value="">
                                            Provincia
                                        </option>
                                        {provinceItaliane.map((provincia) => (
                                            <option key={provincia.id} value={provincia.code}>
                                                {provincia.name}
                                            </option>
                                        ))}
                                    </>
                                ) : (
                                    (() => {
                                        const selectedCountry = statiUE.find(
                                            (stato) => stato.name === customerData.billing_country
                                        );
                                        return selectedCountry && (
                                            <option defaultValue={selectedCountry.country_code}>
                                                {selectedCountry.country_code}
                                            </option>
                                        );
                                    })()
                                )}
                            </select>
                            {
                                errors.customerData?.billing_state &&
                                <span className="text-danger">
                                    {errors.customerData.billing_state.message}
                                </span>
                            }
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}