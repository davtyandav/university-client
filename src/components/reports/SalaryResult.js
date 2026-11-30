import React from 'react';
import {useTranslation} from "../../i18n/LanguageContext";
import {formatSalary} from "../../services/utils";
import "../../styles/reports/SalaryResult.css";

// Calculated salary: group lessons, single lessons and the total
const SalaryResult = ({result}) => {
    const {t} = useTranslation();
    const money = (amount) => formatSalary(amount, result.currency, t);

    return (
        <div className="salary-result">
            {[['salaryModal.group', result.groupSalary], ['salaryModal.single', result.singleSalary]].map(([key, amount]) => (
                <div key={key} className="salary-result-row">
                    <span>{t(key)}</span>
                    <span className="strong-text">{money(amount)}</span>
                </div>
            ))}
            <div className="salary-result-total">
                <span className="salary-result-total-label">{t('salaryModal.total')}</span>
                <span className="salary-result-total-value">{money(result.totalSalary)}</span>
            </div>
        </div>
    );
};

export default SalaryResult;
