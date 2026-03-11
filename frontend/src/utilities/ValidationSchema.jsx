import * as yup from "yup";

const ValidationSchema = yup.object({
    customerData: yup.object({
        first_name: yup
            .string()
            .matches(/^[A-Za-z]*$/, "Il nome può contenere solo lettere")
            .required("Il nome è obbligatorio"),
        last_name: yup
            .string()
            .matches(/^[A-Za-z]*$/, "Il cognome può contenere solo lettere")
            .required("Il cognome è obbligatorio"),
        email: yup
            .string()
            .email("Email non valida")
            .required("L'email è obbligatoria"),
        phone_country_code: yup
            .string()
            .required("Seleziona il prefisso telefonico")
            .matches(/^\+\d+$/, "Prefisso non valido, deve iniziare con + seguito dai numeri"),
        phone_number: yup
            .string()
            .matches(/^\d+$/, "Solo numeri")
            .required("Il numero di telefono è obbligatorio"),
        tax_code: yup
            .string()
            .matches(/^[A-Za-z0-9]*$/, "Il codice fiscale può contenere solo lettere e numeri")
            .max(20, "Il codice fiscale deve essere massimo 20 caratteri")
            .notRequired(),

        // Shipping
        shipping_country: yup.string().required("Il paese è obbligatorio"),
        shipping_region: yup
            .string()
            .matches(/^[A-Za-zÀ-ÿ\s]*$/, "Regione non valida")
            .notRequired(),
        shipping_state: yup.string().when("shipping_country", {
            is: (val) => val && val.toLowerCase() === "italia",
            then: (schema) =>
                schema
                    .matches(/^[A-Za-zÀ-ÿ\s]*$/, "Provincia non valida")
                    .required("La provincia è obbligatoria"),
            otherwise: (schema) =>
                schema
                    .required("Il codice stato è obbligatorio"),
        }),
        shipping_postal_code: yup
            .string()
            .matches(/^\d{5}$/, "Il CAP deve avere 5 cifre")
            .required("Il codice postale è obbligatorio"),
        shipping_city: yup
            .string()
            .matches(/^[A-Za-zÀ-ÿ\s]*$/, "Città non valida")
            .required("La città è obbligatoria"),
        shipping_address: yup.string().required("Indirizzo obbligatorio"),

        // Billing
        billing_country: yup.string().notRequired(),
        billing_region: yup
            .string()
            .matches(/^[A-Za-zÀ-ÿ\s]*$/, "Regione non valida")
            .notRequired(),
        billing_state: yup.string().when("billing_country", {
            is: (val) => val && val.toLowerCase() === "italia",
            then: (schema) =>
                schema
                    .matches(/^[A-Za-zÀ-ÿ\s]*$/, "Provincia non valida")
                    .required("La provincia è obbligatoria"),
            otherwise: (schema) =>
                schema
                    .required("Il codice stato è obbligatorio"),
        }),
        billing_postal_code: yup
            .string()
            .matches(/^\d{5}$/, "Il CAP deve avere 5 cifre")
            .notRequired(),
        billing_city: yup
            .string()
            .matches(/^[A-Za-zÀ-ÿ\s]*$/, "Città non valida")
            .notRequired(),
        billing_address: yup.string().notRequired(),
    }),
    invoiceData: yup.object({
        payment_method: yup.string().required("Seleziona un metodo di pagamento"),
        card_number: yup.string().when("payment_method", {
            is: "Carta di credito",
            then: (schema) =>
                schema.matches(/^\d{13,19}$/, "Numero carta non valido").required("Numero carta obbligatorio"),
            otherwise: (schema) => schema.notRequired(),
        }),
        card_expiry: yup.string().when("payment_method", {
            is: "Carta di credito",
            then: (schema) =>
                schema.matches(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/, "Data scadenza non valida (MM/AA)").required("Data di scadenza obbligatoria"),
            otherwise: (schema) => schema.notRequired(),
        }),
        card_cvv: yup.string().when("payment_method", {
            is: "Carta di credito",
            then: (schema) => schema.matches(/^\d{3,4}$/, "CVV non valido").required("CVV obbligatorio"),
            otherwise: (schema) => schema.notRequired(),
        }),
        card_name: yup.string().when("payment_method", {
            is: "Carta di credito",
            then: (schema) => schema.required("Nome sulla carta obbligatorio"),
            otherwise: (schema) => schema.notRequired(),
        }),
    }),
});

export default ValidationSchema;
