import React from 'react';
import PaymentStatusBadge from "./PaymentStatusBadge";
import {useTranslation} from "../../i18n/LanguageContext";
import {formatMoney} from "../../services/utils";

// One payment in the admin table
const PaymentRow = ({payment}) => {
    const {t, formatDate, locale} = useTranslation();
    const name = `${payment.firstName || ''} ${payment.lastName || ''}`.trim();
    const time = payment.createdAt
        && new Date(payment.createdAt).toLocaleTimeString(locale, {hour: '2-digit', minute: '2-digit'});

    return (
        <tr>
            <td className="strong-text">
                {name || t('payments.studentN', {id: payment.userId})}
                <div className="payment-contact">
                    {payment.email}{payment.phone ? ` · ${payment.phone}` : ''}
                </div>
            </td>
            <td className="payment-text">{payment.courseName || t('payments.na')}</td>
            <td className="payment-text">{payment.stage || t('payments.na')}</td>
            <td className="payment-text">{payment.description || t('payments.tuition')}</td>
            <td className="strong-text">
                {formatMoney(payment.amount || 0, payment.currency || 'USD', locale)}
            </td>
            <td>
                <PaymentStatusBadge status={payment.status}/>
                {payment.status === 'FAILED' && payment.failureReason && (
                    <div className="payment-failure">{payment.failureReason}</div>
                )}
            </td>
            <td className="payment-date">
                {payment.createdAt ? `${formatDate(payment.createdAt)} ${time}` : t('payments.na')}
            </td>
        </tr>
    );
};

export default PaymentRow;
