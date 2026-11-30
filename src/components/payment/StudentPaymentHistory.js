import React from 'react';
import PaymentFilters from "./PaymentFilters";
import PaymentsTable from "./PaymentsTable";
import PaymentPager from "./PaymentPager";
import usePaymentsByMonth from "../../hooks/usePaymentsByMonth";
import Tabs from "../common/Tabs";
import {getMonthNames} from "../../services/format";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/payment/StudentPaymentHistory.css";

// All payments for the admin, month by month
const StudentPaymentHistory = () => {
    const {t, locale} = useTranslation();
    const {payments, loading, error, page, setPage, totalPages, year, years, month, selectYear, selectMonth, refresh} =
        usePaymentsByMonth();
    const months = getMonthNames(locale).map((name, index) => ({key: index, label: name}));

    let content;
    if (loading) {
        content = <div className="payment-history-loading"><div>{t('payments.loading')}</div></div>;
    } else if (payments.length === 0) {
        content = <div className="payment-history-empty">{t('payments.none')}</div>;
    } else {
        content = <PaymentsTable payments={payments}/>;
    }

    return (
        <div className="payment-history">
            <PaymentFilters year={year} years={years} loading={loading} onYearChange={selectYear} onRefresh={refresh}/>

            <Tabs items={months} activeKey={month} onSelect={selectMonth} className="month-tabs"/>

            {error && <div className="payment-history-error">{error}</div>}

            {content}

            <PaymentPager page={page} totalPages={totalPages} disabled={loading} onPageChange={setPage}/>
        </div>
    );
};

export default StudentPaymentHistory;
