import React from 'react';
import PaymentStatusBadge from "./PaymentStatusBadge";
import {useTranslation} from "../../i18n/LanguageContext";
import {formatMoney} from "../../services/utils";
import "../../styles/payment/RecentPayments.css";

// Short list of the latest payments of a student
const RecentPayments = ({payments, loading}) => {
    const {t, locale} = useTranslation();

    if (loading) return <p className="recent-loading">{t('payments.loading')}</p>;
    if (payments.length === 0) return <p className="recent-empty">{t('payments.noRecords')}</p>;

    return (
        <div className="recent-list">
            {payments.map((payment) => (
                <div key={payment.id} className="recent-item">
                    <div>
                        <p className="recent-description">{payment.description || t('payments.tuition')}</p>
                        <p className="recent-details">
                            {formatMoney(payment.amount, payment.currency, locale)}
                            {payment.courseName && ` · ${payment.courseName}`}
                            {payment.stage && ` · ${t('payments.stageN', {stage: payment.stage})}`}
                        </p>
                    </div>
                    <PaymentStatusBadge status={payment.status} shape="square"/>
                </div>
            ))}
        </div>
    );
};

export default RecentPayments;
