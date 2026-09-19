import React from 'react';
import {loadStripe} from '@stripe/stripe-js';
import {Elements} from '@stripe/react-stripe-js';
import Modal from "../common/Modal";
import TuitionPaymentForm from "./TuitionPaymentForm";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/payment/PaymentDialog.css";

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLIC_KEY || 'pk_test_51UIA2mRyujaolF4OHcc9o0uCnUXVDFVzGTqdNztzmtIblByLEEz3b9AZc4VDyCVgWNhPvawtyBk4KhKX99HsqWSk00TSji48Gj');

// Dialog with the Stripe payment form; the other props are passed to the form
const PaymentDialog = ({isOpen, onClose, ...formProps}) => {
    const {t} = useTranslation();

    return (
        <Modal isOpen={isOpen} onClose={onClose} width="480px">
            <div className="payment-dialog">
                <h2 className="payment-dialog-title">{t('payments.modalTitle')}</h2>
                <Elements stripe={stripePromise}>
                    <TuitionPaymentForm {...formProps} onCancel={onClose}/>
                </Elements>
            </div>
        </Modal>
    );
};

export default PaymentDialog;
