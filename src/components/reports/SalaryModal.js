import React, {useState} from 'react';
import {calculateSalary, saveSalaryReportApi} from '../../services/api';
import Modal from "../common/Modal";
import FormField from "../common/FormField";
import SalaryResult from "./SalaryResult";
import useFormFields from "../../hooks/useFormFields";
import {useTranslation} from "../../i18n/LanguageContext";
import {CURRENCIES} from "../../services/utils";
import "../../styles/reports/SalaryModal.css";

const INITIAL_FORM = {start: '', end: '', currency: 'AMD'};

const SalaryModal = ({isOpen, onClose, mentor, isAdmin}) => {
    const {t} = useTranslation();
    const [form, handleChange, setForm] = useFormFields(INITIAL_FORM);
    const [result, setResult] = useState(null);
    const [calculating, setCalculating] = useState(false);
    const [saving, setSaving] = useState(false);

    const request = () => ({mentorId: Number(mentor.id), ...form});

    const handleClose = () => {
        setForm(INITIAL_FORM);
        setResult(null);
        onClose();
    };

    const handleCalculate = async (e) => {
        e.preventDefault();
        if (!form.start || !form.end) return;

        setCalculating(true);
        try {
            setResult(await calculateSalary(request()));
        } catch (err) {
            console.error(err);
        } finally {
            setCalculating(false);
        }
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            await saveSalaryReportApi(request());
            handleClose();
        } catch (err) {
            console.error(err);
        } finally {
            setSaving(false);
        }
    };

    const fieldProps = {className: "salary-field", labelClassName: "salary-label strong-text"};

    return (
        <Modal isOpen={isOpen} onClose={handleClose} width="400px">
            <div className="salary-modal">
                <h2 className="salary-title">{t('salaryModal.title', {name: mentor?.user?.name})}</h2>
                <form onSubmit={handleCalculate} className="salary-form">
                    {['start', 'end'].map(name => (
                        <FormField
                            key={name}
                            {...fieldProps}
                            label={t(`salaryModal.${name}`)}
                            type="date"
                            name={name}
                            required
                            value={form[name]}
                            onChange={handleChange}
                        />
                    ))}

                    <FormField {...fieldProps} label={t('salaryModal.currency')}>
                        <select
                            name="currency"
                            value={form.currency}
                            onChange={(e) => {
                                handleChange(e);
                                setResult(null); // the shown amounts belong to the previous currency
                            }}
                        >
                            {CURRENCIES.map(code => <option key={code} value={code}>{code}</option>)}
                        </select>
                    </FormField>

                    <button type="submit" disabled={calculating} className="salary-calculate strong-text">
                        {calculating ? t('salaryModal.calculating') : t('salaryModal.calculate')}
                    </button>
                </form>

                {result !== null && (
                    <div className="salary-outcome">
                        <SalaryResult result={result}/>

                        {isAdmin && (
                            <button type="button" disabled={saving} onClick={handleSave} className="btn-dark salary-save">
                                {saving ? t('salaryModal.saving') : t('salaryModal.savePdf')}
                            </button>
                        )}
                    </div>
                )}
            </div>
        </Modal>
    );
};

export default SalaryModal;
