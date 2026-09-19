import React from "react";
import {useTranslation} from "../../i18n/LanguageContext";

// The saved grade and feedback of a submission
const SubmissionGrade = ({submission, onEdit}) => {
    const {t} = useTranslation();

    return (
        <div className="submission-grade-block">
            <div className="submission-grade">
                {t('submission.grade')} <span className="submission-grade-value">{submission.grade}</span>
            </div>
            {submission.mentorFeedback && (
                <p className="submission-feedback">
                    <b className="submission-feedback-label">{t('submission.feedback')}</b> {submission.mentorFeedback}
                </p>
            )}
            {onEdit && (
                <button type="button" className="grade-btn" onClick={onEdit}>
                    {t('submission.editGrade')}
                </button>
            )}
        </div>
    );
};

export default SubmissionGrade;
