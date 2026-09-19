import React from 'react';
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/payment/PaymentFilters.css";

// Title of the admin payments page with the year select and the refresh button
const PaymentFilters = ({year, years, loading, onYearChange, onRefresh}) => {
    const {t} = useTranslation();

    return (
        <div className="payment-filters">
            <h2 className="payment-filters-title">{t('payments.allTitle')}</h2>
            <div className="payment-filters-controls">
                <label className="payment-filters-year">
                    {t('payments.year')}
                    <select value={year} onChange={(e) => onYearChange(Number(e.target.value))}>
                        {years.map((value) => <option key={value} value={value}>{value}</option>)}
                    </select>
                </label>
                <button onClick={onRefresh} className="link-button" disabled={loading}>
                    {loading ? t('payments.refreshing') : t('payments.refresh')}
                </button>
            </div>
        </div>
    );
};

export default PaymentFilters;
