import React from "react";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/lesson/SubmissionFormShell.css";

// Box with the cancel and send buttons, shared by the student's answer and the mentor's grade
const SubmissionFormShell = ({children, onCancel, onSubmit, disabled, submitLabel}) => {
    const {t} = useTranslation();

    return (
        <div className="submission-form">
            {children}
            <div className="submission-form-actions">
                <button type="button" onClick={onCancel} className="submission-cancel-btn">
                    {t('common.cancel')}
                </button>
                <button type="button" onClick={onSubmit} disabled={disabled} className="submission-submit-btn">
                    {submitLabel}
                </button>
            </div>
        </div>
    );
};

export default SubmissionFormShell;
