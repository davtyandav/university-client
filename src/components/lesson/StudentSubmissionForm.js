import React, {useState} from "react";
import {submitAssignment} from "../../services/api";
import SubmissionFormShell from "./SubmissionFormShell";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/lesson/StudentSubmissionForm.css";

const StudentSubmissionForm = ({task, studentId, isExpired, isSent, onSubmitted}) => {
    const {t} = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [comment, setComment] = useState("");
    const [uploading, setUploading] = useState(false);

    const handleSubmit = async () => {
        if (!comment.trim()) return;
        setUploading(true);
        try {
            await submitAssignment({
                assignmentId: task.id,
                studentId,
                studentComment: comment.trim()
            });
            setIsOpen(false);
            setComment("");
            onSubmitted(task.id);
        } catch (error) {
            console.error("Error submitting assignment:", error);
        } finally {
            setUploading(false);
        }
    };

    if (isExpired && !isSent) {
        return <div className="submission-pending-badge">{t('tasks.expired')}</div>;
    }

    if (isSent) {
        return <div className="submission-success-message">{t('tasks.sent')}</div>;
    }

    if (!isOpen) {
        return (
            <button type="button" onClick={() => setIsOpen(true)} className="submit-solution-btn">
                {t('tasks.submitSolution')}
            </button>
        );
    }

    return (
        <SubmissionFormShell
            onCancel={() => setIsOpen(false)}
            onSubmit={handleSubmit}
            disabled={uploading}
            submitLabel={uploading ? t('tasks.sending') : t('tasks.submit')}
        >
            <label className="submission-form-label">{t('tasks.yourResponse')}</label>
            <textarea
                placeholder={t('tasks.commentPlaceholder')}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="submission-textarea"
            />
        </SubmissionFormShell>
    );
};

export default StudentSubmissionForm;
