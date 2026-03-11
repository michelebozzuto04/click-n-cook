import { useEffect, useState } from "react";
import { useCart } from "../../contexts/CartContext";
import { useFormContext } from "react-hook-form";
import PaymentMethodsAccordion from "./PaymentMethodsAccordion";
import BillingInfoForm from "./BillingInfoForm";

export default function ShippingForm({ customerData, setCustomerData, invoiceData, setInvoiceData }) {

    const { register, setValue, formState: { errors } } = useFormContext();
    const { cart } = useCart()

    useEffect(() => {
        let cartTotal = 0;
        cart.forEach(item => {
            cartTotal += (item.discount_price > 0 ? item.discount_price : item.price) * item.quantity;
        });

        const freeShippingGap = 60 - cartTotal;
        const shippingCost = freeShippingGap > 0 ? 9.9 : 0;
        const grandTotal = cartTotal + shippingCost;

        /* setCartRecap({
            cartTotal,
            shippingCost,
            grandTotal,
            freeShippingGap
        }); */

        setInvoiceData(prev => ({
            ...prev,
            total_price: grandTotal,
            shipping_cost: shippingCost
        }))

    }, [cart, setInvoiceData])

    useEffect(() => {
        Object.keys(customerData).forEach(key => setValue(`customerData.${key}`, customerData[key]));
    }, [customerData, setValue]);

    /* const [cartRecap, setCartRecap] = useState({
        cartTotal: 0,
        shippingCost: 9.9,
        grandTotal: 0,
        freeShippingGap: 0
    }) */

    const statiUE = [
        { id: 1, name: "Austria", phone_code: "+43", flag: "🇦🇹", country_code: "AT" },
        { id: 2, name: "Belgio", phone_code: "+32", flag: "🇧🇪", country_code: "BE" },
        { id: 3, name: "Bulgaria", phone_code: "+359", flag: "🇧🇬", country_code: "BG" },
        { id: 4, name: "Croazia", phone_code: "+385", flag: "🇭🇷", country_code: "HR" },
        { id: 5, name: "Cipro", phone_code: "+357", flag: "🇨🇾", country_code: "CY" },
        { id: 6, name: "Danimarca", phone_code: "+45", flag: "🇩🇰", country_code: "DK" },
        { id: 7, name: "Estonia", phone_code: "+372", flag: "🇪🇪", country_code: "EE" },
        { id: 8, name: "Finlandia", phone_code: "+358", flag: "🇫🇮", country_code: "FI" },
        { id: 9, name: "Francia", phone_code: "+33", flag: "🇫🇷", country_code: "FR" },
        { id: 10, name: "Germania", phone_code: "+49", flag: "🇩🇪", country_code: "DE" },
        { id: 11, name: "Grecia", phone_code: "+30", flag: "🇬🇷", country_code: "GR" },
        { id: 12, name: "Ungheria", phone_code: "+36", flag: "🇭🇺", country_code: "HU" },
        { id: 13, name: "Irlanda", phone_code: "+353", flag: "🇮🇪", country_code: "IE" },
        { id: 14, name: "Italia", phone_code: "+39", flag: "🇮🇹", country_code: "IT" },
        { id: 15, name: "Lettonia", phone_code: "+371", flag: "🇱🇻", country_code: "LV" },
        { id: 16, name: "Lituania", phone_code: "+370", flag: "🇱🇹", country_code: "LT" },
        { id: 17, name: "Lussemburgo", phone_code: "+352", flag: "🇱🇺", country_code: "LU" },
        { id: 18, name: "Malta", phone_code: "+356", flag: "🇲🇹", country_code: "MT" },
        { id: 19, name: "Paesi Bassi", phone_code: "+31", flag: "🇳🇱", country_code: "NL" },
        { id: 20, name: "Polonia", phone_code: "+48", flag: "🇵🇱", country_code: "PL" },
        { id: 21, name: "Portogallo", phone_code: "+351", flag: "🇵🇹", country_code: "PT" },
        { id: 22, name: "Romania", phone_code: "+40", flag: "🇷🇴", country_code: "RO" },
        { id: 23, name: "Slovacchia", phone_code: "+421", flag: "🇸🇰", country_code: "SK" },
        { id: 24, name: "Slovenia", phone_code: "+386", flag: "🇸🇮", country_code: "SI" },
        { id: 25, name: "Spagna", phone_code: "+34", flag: "🇪🇸", country_code: "ES" },
        { id: 26, name: "Svezia", phone_code: "+46", flag: "🇸🇪", country_code: "SE" }
    ];

    const provinceItaliane = [
        { id: 1, code: "AG", name: "Agrigento" },
        { id: 2, code: "AL", name: "Alessandria" },
        { id: 3, code: "AN", name: "Ancona" },
        { id: 4, code: "AO", name: "Aosta" },
        { id: 5, code: "AR", name: "Arezzo" },
        { id: 6, code: "AP", name: "Ascoli Piceno" },
        { id: 7, code: "AT", name: "Asti" },
        { id: 8, code: "AV", name: "Avellino" },
        { id: 9, code: "BA", name: "Bari" },
        { id: 10, code: "BT", name: "Barletta-Andria-Trani" },
        { id: 11, code: "BL", name: "Belluno" },
        { id: 12, code: "BN", name: "Benevento" },
        { id: 13, code: "BG", name: "Bergamo" },
        { id: 14, code: "BI", name: "Biella" },
        { id: 15, code: "BO", name: "Bologna" },
        { id: 16, code: "BZ", name: "Bolzano" },
        { id: 17, code: "BS", name: "Brescia" },
        { id: 18, code: "BR", name: "Brindisi" },
        { id: 19, code: "CA", name: "Cagliari" },
        { id: 20, code: "CL", name: "Caltanissetta" },
        { id: 21, code: "CB", name: "Campobasso" },
        { id: 22, code: "CE", name: "Caserta" },
        { id: 23, code: "CT", name: "Catania" },
        { id: 24, code: "CZ", name: "Catanzaro" },
        { id: 25, code: "CH", name: "Chieti" },
        { id: 26, code: "CO", name: "Como" },
        { id: 27, code: "CS", name: "Cosenza" },
        { id: 28, code: "CR", name: "Cremona" },
        { id: 29, code: "KR", name: "Crotone" },
        { id: 30, code: "CN", name: "Cuneo" },
        { id: 31, code: "EN", name: "Enna" },
        { id: 32, code: "FM", name: "Fermo" },
        { id: 33, code: "FE", name: "Ferrara" },
        { id: 34, code: "FI", name: "Firenze" },
        { id: 35, code: "FG", name: "Foggia" },
        { id: 36, code: "FC", name: "Forlì-Cesena" },
        { id: 37, code: "FR", name: "Frosinone" },
        { id: 38, code: "GE", name: "Genova" },
        { id: 39, code: "GO", name: "Gorizia" },
        { id: 40, code: "GR", name: "Grosseto" },
        { id: 41, code: "IM", name: "Imperia" },
        { id: 42, code: "IS", name: "Isernia" },
        { id: 43, code: "AQ", name: "L’aquila" },
        { id: 44, code: "SP", name: "La spezia" },
        { id: 45, code: "LT", name: "Latina" },
        { id: 46, code: "LE", name: "Lecce" },
        { id: 47, code: "LC", name: "Lecco" },
        { id: 48, code: "LI", name: "Livorno" },
        { id: 49, code: "LO", name: "Lodi" },
        { id: 50, code: "LU", name: "Lucca" },
        { id: 51, code: "MC", name: "Macerata" },
        { id: 52, code: "MN", name: "Mantova" },
        { id: 53, code: "MS", name: "Massa-Carrara" },
        { id: 54, code: "MT", name: "Matera" },
        { id: 55, code: "ME", name: "Messina" },
        { id: 56, code: "MI", name: "Milano" },
        { id: 57, code: "MO", name: "Modena" },
        { id: 58, code: "MB", name: "Monza e Brianza" },
        { id: 59, code: "NA", name: "Napoli" },
        { id: 60, code: "NO", name: "Novara" },
        { id: 61, code: "NU", name: "Nuoro" },
        { id: 62, code: "OR", name: "Oristano" },
        { id: 63, code: "PD", name: "Padova" },
        { id: 64, code: "PA", name: "Palermo" },
        { id: 65, code: "PR", name: "Parma" },
        { id: 66, code: "PV", name: "Pavia" },
        { id: 67, code: "PG", name: "Perugia" },
        { id: 68, code: "PU", name: "Pesaro e Urbino" },
        { id: 69, code: "PE", name: "Pescara" },
        { id: 70, code: "PC", name: "Piacenza" },
        { id: 71, code: "PI", name: "Pisa" },
        { id: 72, code: "PT", name: "Pistoia" },
        { id: 73, code: "PN", name: "Pordenone" },
        { id: 74, code: "PZ", name: "Potenza" },
        { id: 75, code: "PO", name: "Prato" },
        { id: 76, code: "RG", name: "Ragusa" },
        { id: 77, code: "RA", name: "Ravenna" },
        { id: 78, code: "RC", name: "Reggio Calabria" },
        { id: 79, code: "RE", name: "Reggio Emilia" },
        { id: 80, code: "RI", name: "Rieti" },
        { id: 81, code: "RN", name: "Rimini" },
        { id: 82, code: "RM", name: "Roma" },
        { id: 83, code: "RO", name: "Rovigo" },
        { id: 84, code: "SA", name: "Salerno" },
        { id: 85, code: "SS", name: "Sassari" },
        { id: 86, code: "SV", name: "Savona" },
        { id: 87, code: "SI", name: "Siena" },
        { id: 88, code: "SR", name: "Siracusa" },
        { id: 89, code: "SO", name: "Sondrio" },
        { id: 90, code: "SU", name: "Sud Sardegna" },
        { id: 91, code: "TA", name: "Taranto" },
        { id: 92, code: "TE", name: "Teramo" },
        { id: 93, code: "TR", name: "Terni" },
        { id: 94, code: "TO", name: "Torino" },
        { id: 95, code: "TP", name: "Trapani" },
        { id: 96, code: "TN", name: "Trento" },
        { id: 97, code: "TV", name: "Treviso" },
        { id: 98, code: "TS", name: "Trieste" },
        { id: 99, code: "UD", name: "Udine" },
        { id: 100, code: "VA", name: "Varese" },
        { id: 101, code: "VE", name: "Venezia" },
        { id: 102, code: "VB", name: "Verbano-Cusio-Ossola" },
        { id: 103, code: "VC", name: "Vercelli" },
        { id: 104, code: "VR", name: "Verona" },
        { id: 105, code: "VV", name: "Vibo Valentia" },
        { id: 106, code: "VI", name: "Vicenza" },
        { id: 107, code: "VT", name: "Viterbo" }
    ];

    const regioniItaliane = [
        {
            id: 1,
            nome: "Abruzzo",
            capoluoghi: ["Chieti", "L'Aquila", "Pescara", "Teramo"],
            province: ["CH", "AQ", "PE", "TE"]
        },
        {
            id: 2,
            nome: "Basilicata",
            capoluoghi: ["Matera", "Potenza"],
            province: ["MT", "PZ"]
        },
        {
            id: 3,
            nome: "Calabria",
            capoluoghi: ["Catanzaro", "Cosenza", "Crotone", "Reggio Calabria", "Vibo Valentia"],
            province: ["CZ", "CS", "KR", "RC", "VV"]
        },
        {
            id: 4,
            nome: "Campania",
            capoluoghi: ["Avellino", "Benevento", "Caserta", "Napoli", "Salerno"],
            province: ["AV", "BN", "CE", "NA", "SA"]
        },
        {
            id: 5,
            nome: "Emilia-Romagna",
            capoluoghi: ["Bologna", "Ferrara", "Forlì-Cesena", "Modena", "Parma", "Piacenza", "Ravenna", "Reggio Emilia", "Rimini"],
            province: ["BO", "FE", "FC", "MO", "PR", "PC", "RA", "RE", "RN"]
        },
        {
            id: 6,
            nome: "Friuli-Venezia Giulia",
            capoluoghi: ["Gorizia", "Pordenone", "Trieste", "Udine"],
            province: ["GO", "PN", "TS", "UD"]
        },
        {
            id: 7,
            nome: "Lazio",
            capoluoghi: ["Frosinone", "Latina", "Rieti", "Roma", "Viterbo"],
            province: ["FR", "LT", "RI", "RM", "VT"]
        },
        {
            id: 8,
            nome: "Liguria",
            capoluoghi: ["Genova", "Imperia", "La Spezia", "Savona"],
            province: ["GE", "IM", "SP", "SV"]
        },
        {
            id: 9,
            nome: "Lombardia",
            capoluoghi: ["Bergamo", "Brescia", "Como", "Cremona", "Lecco", "Lodi", "Mantova", "Milano", "Monza e Brianza", "Pavia", "Sondrio", "Varese"],
            province: ["BG", "BS", "CO", "CR", "LC", "LO", "MN", "MI", "MB", "PV", "SO", "VA"]
        },
        {
            id: 10,
            nome: "Marche",
            capoluoghi: ["Ancona", "Ascoli Piceno", "Fermo", "Macerata", "Pesaro e Urbino"],
            province: ["AN", "AP", "FM", "MC", "PU"]
        },
        {
            id: 11,
            nome: "Molise",
            capoluoghi: ["Campobasso", "Isernia"],
            province: ["CB", "IS"]
        },
        {
            id: 12,
            nome: "Piemonte",
            capoluoghi: ["Alessandria", "Asti", "Biella", "Cuneo", "Novara", "Torino", "Verbano Cusio Ossola", "Vercelli"],
            province: ["AL", "AT", "BI", "CN", "NO", "TO", "VB", "VC"]
        },
        {
            id: 13,
            nome: "Puglia",
            capoluoghi: ["Bari", "Barletta-Andria-Trani", "Brindisi", "Lecce", "Foggia", "Taranto"],
            province: ["BA", "BT", "BR", "LE", "FG", "TA"]
        },
        {
            id: 14,
            nome: "Sardegna",
            capoluoghi: ["Cagliari", "Carbonia-Iglesias", "Medio Campidano", "Nuoro", "Ogliastra", "Olbia-Tempio", "Oristano", "Sassari"],
            province: ["CA", "CI", "VS", "NU", "OG", "OT", "OR", "SS"]
        },
        {
            id: 15,
            nome: "Sicilia",
            capoluoghi: ["Agrigento", "Caltanissetta", "Catania", "Enna", "Messina", "Palermo", "Ragusa", "Siracusa", "Trapani"],
            province: ["AG", "CL", "CT", "EN", "ME", "PA", "RG", "SR", "TP"]
        },
        {
            id: 16,
            nome: "Toscana",
            capoluoghi: ["Arezzo", "Firenze", "Grosseto", "Livorno", "Lucca", "Massa e Carrara", "Pisa", "Pistoia", "Prato", "Siena"],
            province: ["AR", "FI", "GR", "LI", "LU", "MS", "PI", "PT", "PO", "SI"]
        },
        {
            id: 17,
            nome: "Trentino-Alto Adige",
            capoluoghi: ["Bolzano", "Trento"],
            province: ["BZ", "TN"]
        },
        {
            id: 18,
            nome: "Umbria",
            capoluoghi: ["Perugia", "Terni"],
            province: ["PG", "TR"]
        },
        {
            id: 19,
            nome: "Valle d'Aosta",
            capoluoghi: ["Aosta"],
            province: ["AO"]
        },
        {
            id: 20,
            nome: "Veneto",
            capoluoghi: ["Belluno", "Padova", "Rovigo", "Treviso", "Venezia", "Verona", "Vicenza"],
            province: ["BL", "PD", "RO", "TV", "VE", "VR", "VI"]
        }
    ];

    return (
        <>
            <h3 className="theme-titles-center">
                Consegna
            </h3>
            <div className="row">
                <div className={customerData.shipping_country === "Italia" ? "col-8" : "col-12"}>
                    <select
                        {...register("customerData.shipping_country")}
                        className="form-element"
                        required
                        onChange={(e) => {
                            setCustomerData(prev => ({
                                ...prev, shipping_country: e.target.value, billing_country: e.target.value
                            }))
                        }}>
                        {/* <option defaultValue="Italia">
                            Italia
                        </option> */}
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
                        errors.customerData?.shipping_country && (
                            <span className="yup-error">
                                {errors.customerData?.shipping_country.message}
                            </span>
                        )
                    }
                </div>
                {customerData.shipping_country === "Italia" && (
                    <div className="col-4">
                        <select
                            {...register("customerData.shipping_region")}
                            required
                            className="form-element"
                            placeholder="Regione"
                            onChange={(e) => {
                                setCustomerData(prev => ({
                                    ...prev,
                                    shipping_region: e.target.value,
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
                            errors.customerData?.shipping_region && (
                                <span className="yup-error">
                                    {errors.customerData?.shipping_region.message}
                                </span>
                            )
                        }
                    </div>
                )}
            </div >
            <div className="row">
                <div className="col-6">
                    <input
                        {...register("customerData.first_name")}
                        required
                        className="form-element"
                        type="text"
                        placeholder="Nome"
                        onChange={(e) => {
                            setCustomerData(prev => ({
                                ...prev, first_name: e.target.value
                            }))
                        }} />
                    {
                        errors.customerData?.first_name &&
                        <span className="yup-error">
                            {errors.customerData?.first_name.message}
                        </span>
                    }
                </div>
                <div className="col-6">
                    <input
                        {...register("customerData.last_name")}
                        required
                        className="form-element"
                        type="text"
                        placeholder="Cognome"
                        onChange={(e) => {
                            setCustomerData(prev => ({
                                ...prev, last_name: e.target.value
                            }))
                        }} />
                    {
                        errors.customerData?.last_name &&
                        <span className="yup-error">
                            {errors.customerData?.last_name.message}
                        </span>
                    }
                </div>
            </div>
            <div className="row">
                <div className="col-12">
                    <input
                        {...register("customerData.shipping_address")}
                        required
                        className="form-element w-100"
                        type="text"
                        placeholder="Indirizzo di spedizione"
                        onChange={(e) => {
                            setCustomerData(prev => ({
                                ...prev, shipping_address: e.target.value, billing_address: e.target.value
                            }))
                        }} />
                    {
                        errors.customerData?.shipping_address &&
                        <span className="yup-error">
                            {errors.customerData?.shipping_address.message}
                        </span>
                    }
                </div>
            </div>
            <div className="row">
                <div className="col-12">
                    <input
                        {...register("customerData.tax_code")}
                        className="form-element w-100"
                        type="text"
                        placeholder="Codice fiscale o P. IVA (Opzionale)"
                        onChange={(e) => {
                            setCustomerData(prev => ({
                                ...prev, tax_code: e.target.value
                            }))
                        }} />
                    {
                        errors.customerData?.tax_code &&
                        <span className="yup-error">
                            {errors.customerData?.tax_code.message}
                        </span>
                    }
                </div>
            </div>
            <div className="row">
                <div className="col-4">
                    <input
                        {...register("customerData.shipping_postal_code")}
                        required
                        className="form-element"
                        type="text"
                        placeholder="Codice postale"
                        onChange={(e) => {
                            setCustomerData(prev => ({
                                ...prev, shipping_postal_code: e.target.value, billing_postal_code: e.target.value
                            }))
                        }} />
                    {
                        errors.customerData?.shipping_postal_code &&
                        <span className="yup-error">
                            {errors.customerData?.shipping_postal_code.message}
                        </span>
                    }
                </div>
                <div className="col-4">
                    <input
                        {...register("customerData.shipping_city")}
                        required
                        className="form-element"
                        type="text"
                        placeholder="Città"
                        onChange={(e) => {
                            setCustomerData(prev => ({
                                ...prev, shipping_city: e.target.value, billing_city: e.target.value
                            }))
                        }}
                    />
                    {
                        errors.customerData?.shipping_city &&
                        <span className="yup-error">
                            {errors.customerData?.shipping_city.message}
                        </span>
                    }
                </div>
                <div className="col-4">
                    <select
                        {...register("customerData.shipping_state")}
                        required
                        className="form-element"
                        placeholder="Provincia"
                        onChange={(e) => {
                            setCustomerData(prev => ({
                                ...prev, shipping_state: e.target.value, billing_state: e.target.value
                            }))
                        }}>
                        {
                            errors.customerData?.shipping_state &&
                            <span className="yup-error">
                                {errors.customerData?.shipping_state.message}
                            </span>
                        }
                        {customerData.shipping_country === "Italia" ? (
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
                                    (stato) => stato.name === customerData.shipping_country
                                );
                                return selectedCountry && (
                                    <option defaultValue={selectedCountry.country_code}>
                                        {selectedCountry.country_code}
                                    </option>
                                );
                            })()
                        )}
                    </select>
                </div>
            </div>
            <BillingInfoForm
                customerData={customerData}
                setCustomerData={setCustomerData}
                statiUE={statiUE}
                regioniItaliane={regioniItaliane}
                provinceItaliane={provinceItaliane} />
            <h3 className="theme-titles">
                Contatti
            </h3>
            <div className="row">
                <div className="col-12">
                    <input
                        {...register("customerData.email")}
                        required
                        type="email"
                        className="form-element"
                        placeholder="Indirizzo email"
                        onChange={(e) => {
                            setCustomerData(prev => ({
                                ...prev, email: e.target.value
                            }))
                        }} />
                    {
                        errors.customerData?.email &&
                        <span className="yup-error">
                            {errors.customerData?.email.message}
                        </span>
                    }
                </div>
            </div>
            <div className="row">
                <div className="col-3">
                    <select
                        {...register("customerData.phone_country_code")}
                        required
                        className="form-element"
                        onChange={(e) => {
                            setCustomerData(prev => ({
                                ...prev, phone_country_code: e.target.value
                            }))
                        }}>
                        <option defaultValue="+39">
                            🇮🇹 +39
                        </option>
                        {
                            statiUE.map((stato) => {
                                return (
                                    <option key={stato.id} value={stato.phone_code}>
                                        {stato.flag} {stato.phone_code}
                                    </option>
                                )
                            })
                        }
                    </select>
                    {
                        errors.customerData?.phone_country_code &&
                        <span className="yup-error">
                            {errors.customerData?.phone_country_code.message}
                        </span>
                    }
                </div>
                <div className="col-9">
                    <input
                        {...register("customerData.phone_number")}
                        required
                        className="form-element"
                        type="number"
                        placeholder="Numero di telefono"
                        onChange={(e) => {
                            setCustomerData(prev => ({
                                ...prev, phone_number: e.target.value
                            }))
                        }} />
                    {
                        errors.customerData?.phone_number &&
                        <span className="yup-error">
                            {errors.customerData?.phone_number.message}
                        </span>
                    }
                </div>
            </div>
            <div className="shipping-method my-2">
                <strong>
                    Spedizione con Corriere Espresso
                </strong>
                <br />
                <span>
                    Consegna in 48 ore, con tracking online incluso.
                </span>
            </div>
            <div className="payment-method my-2">
                <h3 className="theme-titles pb-0">
                    Metodo di pagamento
                </h3>
                <span className="w-100 d-block text-center mb-4">
                    Tutte le transazioni sono sicure e crittografate
                </span>
                <PaymentMethodsAccordion
                    customerData={customerData}
                    setCustomerData={setCustomerData}
                    invoiceData={invoiceData}
                    setInvoiceData={setInvoiceData}
                    statiUE={statiUE}
                    provinceItaliane={provinceItaliane}
                    regioniItaliane={regioniItaliane}
                />
            </div>
        </>
    )
}