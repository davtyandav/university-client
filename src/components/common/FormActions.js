import React from 'react';
import {useTranslation} from "../../i18n/LanguageContext";

// Save and cancel buttons of a form. Without onSubmit the save button submits the surrounding <form>.
const FormActions = ({
                         onSubmit, onCancel, submitLabel, className = 'btn-group', saveClassName = '',
                         cancelFirst = false, disabled, cancelDisabled
                     }) => {
    const {t} = useTranslation();

    const save = (
        <button key="save" type={onSubmit ? 'button' : 'submit'} onClick={onSubmit} disabled={disabled}
                className={`btn-save ${saveClassName}`}>
            {submitLabel || t('common.save')}
        </button>
    );
    const cancel = (
        <button key="cancel" type="button" onClick={onCancel} disabled={cancelDisabled} className="btn-cancel">
            {t('common.cancel')}
        </button>
    );

    return <div className={className}>{cancelFirst ? [cancel, save] : [save, cancel]}</div>;
};

export default FormActions;
