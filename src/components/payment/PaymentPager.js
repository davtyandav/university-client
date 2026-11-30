import React from 'react';
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/payment/PaymentPager.css";

// Previous / next buttons; page starts at 0
const PaymentPager = ({page, totalPages, disabled, onPageChange}) => {
    const {t} = useTranslation();

    if (totalPages <= 1) return null;

    return (
        <div className="payment-pager">
            <button onClick={() => onPageChange(Math.max(page - 1, 0))} disabled={page === 0 || disabled}>
                {t('pagination.prev')}
            </button>
            <span>{t('payments.page', {page: page + 1, total: totalPages})}</span>
            <button
                onClick={() => onPageChange(Math.min(page + 1, totalPages - 1))}
                disabled={page >= totalPages - 1 || disabled}
            >
                {t('pagination.next')}
            </button>
        </div>
    );
};

export default PaymentPager;
