import React from 'react';
import PaymentRow from "./PaymentRow";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/payment/PaymentsTable.css";

const COLUMNS = [
    'payments.student', 'payments.course', 'payments.stage', 'payments.description',
    'payments.amount', 'common.status', 'common.date'
];

const PaymentsTable = ({payments}) => {
    const {t} = useTranslation();

    return (
        <div className="payments-table">
            <table>
                <thead>
                <tr className="strong-text">
                    {COLUMNS.map(key => <th key={key}>{t(key)}</th>)}
                </tr>
                </thead>
                <tbody>
                {payments.map(payment => <PaymentRow key={payment.id} payment={payment}/>)}
                </tbody>
            </table>
        </div>
    );
};

export default PaymentsTable;
