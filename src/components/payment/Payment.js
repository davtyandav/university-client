import React, {useState} from 'react';
import RecentPayments from "./RecentPayments";
import PaymentDialog from "./PaymentDialog";
import useRecentPayments from "../../hooks/useRecentPayments";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/payment/Payment.css";

// readOnly: only the history, without the button and the payment form (admin view)
const Payment = ({userId, student, courses = [], progress, paidStages, onPaid, readOnly = false}) => {
    const {t} = useTranslation();
    const {payments, loading, refresh} = useRecentPayments(userId);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handlePaymentSuccess = () => {
        setIsDialogOpen(false);
        refresh();
        onPaid?.();
    };

    return (
        <>
            <div className="payment-card">
                <div className="payment-card-header">
                    <h4 className="strong-text">{t('payments.recent')}</h4>

                    {!readOnly && (
                        <button onClick={() => setIsDialogOpen(true)} className="btn-pay">
                            {t('payments.payTuition')}
                        </button>
                    )}
                </div>

                <RecentPayments payments={payments} loading={loading}/>
            </div>

            {!readOnly && (
                <PaymentDialog
                    isOpen={isDialogOpen}
                    onClose={() => setIsDialogOpen(false)}
                    userId={userId}
                    student={student}
                    courses={courses}
                    progress={progress}
                    paidStages={paidStages}
                    onSuccess={handlePaymentSuccess}
                />
            )}
        </>
    );
};

export default Payment;
