import React from 'react';
import {CardCvcElement, CardExpiryElement, CardNumberElement} from '@stripe/react-stripe-js';
import FormField from "../common/FormField";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/payment/CardFields.css";

// the card inputs are Stripe iframes, so their text is styled through this object, not through CSS
const CARD_ELEMENT_OPTIONS = {
    style: {
        base: {
            color: '#1f2937',
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSmoothing: 'antialiased',
            fontSize: '16px',
            '::placeholder': {color: '#9ca3af'},
        },
        invalid: {
            color: '#dc2626',
            iconColor: '#dc2626',
        },
    },
};

const CardField = ({label, Element}) => (
    <FormField label={label} labelClassName="payment-label">
        <div className="card-box">
            <Element options={CARD_ELEMENT_OPTIONS}/>
        </div>
    </FormField>
);

// Separate fields for the card number, expiry date and CVC
const CardFields = () => {
    const {t} = useTranslation();

    return (
        <div className="card-fields">
            <CardField label={t('tuition.cardNumber')} Element={CardNumberElement}/>
            <div className="payment-columns">
                <CardField label={t('tuition.expiry')} Element={CardExpiryElement}/>
                <CardField label="CVC" Element={CardCvcElement}/>
            </div>
        </div>
    );
};

export default CardFields;
