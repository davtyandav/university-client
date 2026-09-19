import React, {useState} from 'react';
import {generateMount} from '../../services/api';
import FormActions from "../common/FormActions";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/lessonDescriptor/GenerateLessonModal.css";

const MONTHS = [
    "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
    "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"
];

const GenerateLessonModal = ({descriptorId, onClose}) => {
    const {t, te} = useTranslation();
    const [monthType, setMonthType] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!monthType) {
            setError(t('generate.select'));
            return;
        }

        try {
            await generateMount({lessonDescriptorId: descriptorId, monthType});
            onClose();
        } catch (error) {
            const noNewLessons = error.response?.data?.details?.[0]?.code === 'NO_NEW_LESSONS';
            setError(t(noNewLessons ? 'notify.error.noNewLessons' : 'generate.serverError'));
        }
    };

    return (
        <div className="generate-wrapper">
            <div className="generate-card">
                <div className="generate-close" onClick={onClose}>✕</div>

                <h2 className="dialog-title">{t('generate.title')}</h2>

                <div className="generate-divider"></div>

                <form onSubmit={handleSubmit}>
                    <div className="generate-field">
                        <label className="generate-label">{t('generate.select')}</label>

                        <select
                            value={monthType}
                            onChange={(e) => {
                                setMonthType(e.target.value);
                                setError('');
                            }}
                            className="generate-select"
                        >
                            <option value="">{t('generate.selectDots')}</option>
                            {MONTHS.map(m => <option key={m} value={m}>{te('month', m)}</option>)}
                        </select>

                        {error && <span className="generate-error">{error}</span>}
                    </div>

                    <FormActions submitLabel={t('generate.submit')} onCancel={onClose}/>
                </form>
            </div>
        </div>
    );
};

export default GenerateLessonModal;
