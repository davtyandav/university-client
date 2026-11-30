import React from 'react';
import FormField from "../common/FormField";
import {useTranslation} from "../../i18n/LanguageContext";
import {PAYMENT_CURRENCIES} from "../../services/utils";

// Amount, currency and description of a payment
const PaymentFields = ({values, onChange, disabled}) => {
    const {t, locale} = useTranslation();
    const currencyNames = new Intl.DisplayNames([locale], {type: 'currency'});

    return (
        <>
            <div className="payment-columns">
                <FormField
                    label={t('tuition.amount')} labelClassName="payment-label"
                    type="number" min="1" step="0.01" name="amount" required
                    value={values.amount} onChange={onChange} className="payment-field"
                />

                <FormField label={t('tuition.currency')} labelClassName="payment-label" className="payment-field">
                    <select name="currency" value={values.currency} onChange={onChange} disabled={disabled}>
                        {PAYMENT_CURRENCIES.map(code => (
                            <option key={code} value={code}>{code} — {currencyNames.of(code)}</option>
                        ))}
                    </select>
                </FormField>
            </div>

            <FormField
                label={t('tuition.description')} labelClassName="payment-label"
                type="text" name="description" maxLength={255} required
                value={values.description} onChange={onChange} className="payment-field"
            />
        </>
    );
};

export default PaymentFields;
