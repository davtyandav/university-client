import {useState} from 'react';
import {CardNumberElement, useElements, useStripe} from '@stripe/react-stripe-js';
import {initiateTuitionPayment} from '../services/api';
import {useTranslation} from "../i18n/LanguageContext";

// Creates the payment on the server and confirms it with the card entered in the Stripe fields
const useTuitionPayment = (onSuccess) => {
    const {t} = useTranslation();
    const stripe = useStripe();
    const elements = useElements();
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);

    // getRequest builds the payment data
    const pay = async (getRequest) => {
        if (!stripe || !elements) return;

        setLoading(true);
        setErrorMessage(null);

        try {
            const {clientSecret} = await initiateTuitionPayment(getRequest());

            if (!clientSecret) {
                throw new Error(t('tuition.noSecret'));
            }

            const {error, paymentIntent} = await stripe.confirmCardPayment(clientSecret, {
                payment_method: {card: elements.getElement(CardNumberElement)},
            });

            if (error) {
                setErrorMessage(error.message);
            } else if (paymentIntent?.status === 'succeeded') {
                onSuccess?.(paymentIntent);
            }
        } catch (err) {
            console.error('Payment error:', err);
            setErrorMessage(err.response?.data?.message || err.message || t('tuition.failed'));
        } finally {
            setLoading(false);
        }
    };

    return {pay, ready: !!stripe, loading, errorMessage};
};

export default useTuitionPayment;
