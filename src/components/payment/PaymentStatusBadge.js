import React from 'react';
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/payment/PaymentStatusBadge.css";

// the admin table knows more statuses than the short list of recent payments
const TONES = {
    pill: {SUCCEEDED: 'success', COMPLETED: 'success', PENDING: 'pending', FAILED: 'failed', other: 'other'},
    square: {SUCCEEDED: 'success', PENDING: 'pending', other: 'failed'}
};

// Coloured status of a payment. shape: "pill" (admin table) or "square" (recent payments)
const PaymentStatusBadge = ({status, shape = 'pill'}) => {
    const {te} = useTranslation();
    const tone = TONES[shape][status] || TONES[shape].other;

    return (
        <span className={`payment-badge payment-badge--${shape} payment-badge--${tone} strong-text`}>
            {te('paymentStatus', status)}
        </span>
    );
};

export default PaymentStatusBadge;
