import React, {useState} from "react";
import {gradeStudentWithoutSubmission, gradeSubmission} from "../../services/api";
import SubmissionFormShell from "./SubmissionFormShell";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/lesson/SubmissionGradeForm.css";

const isValidGrade = (value) => value !== "" && !Number.isNaN(Number(value));

// Mentor's grade + feedback form for one submission. It keeps its own input state and sends the request itself;
// onSaved(submission, gradeData, created) tells the parent what to update ("created" is set only for a
// student who had not submitted anything - the server creates the record together with the grade).
const SubmissionGradeForm = ({submission, onSaved, onCancel}) => {
    const {t} = useTranslation();
    const [gradeValue, setGradeValue] = useState(submission.grade ?? "");
    const [gradeFeedback, setGradeFeedback] = useState(submission.mentorFeedback || "");
    const [saving, setSaving] = useState(false);

    const handleSave = async () => {
        if (!isValidGrade(gradeValue)) return;
        // backend GradeRequest.grade is a String
        const gradeData = {grade: String(gradeValue), mentorFeedback: gradeFeedback};
        setSaving(true);
        try {
            if (submission.notSubmitted) {
                const created = await gradeStudentWithoutSubmission(
                    submission.assignmentId, submission.studentId, gradeData);
                onSaved(submission, gradeData, created);
            } else {
                await gradeSubmission(submission.id, gradeData);
                onSaved(submission, gradeData);
            }
        } catch (error) {
            console.error("Error grading submission:", error);
        } finally {
            setSaving(false);
        }
    };

    return (
        <SubmissionFormShell
            onCancel={onCancel}
            onSubmit={handleSave}
            disabled={saving || gradeValue === ""}
            submitLabel={saving ? t('submission.saving') : t('submission.saveGrade')}
        >
            <label className="submission-form-label">{t('submission.gradeLabel')}</label>
            <input
                type="number" min="0" max="100"
                value={gradeValue}
                onChange={(e) => setGradeValue(e.target.value)}
                className="grade-input"
            />
            <label className="submission-form-label">{t('submission.feedbackLabel')}</label>
            <textarea
                placeholder={t('submission.feedbackPlaceholder')}
                value={gradeFeedback}
                onChange={(e) => setGradeFeedback(e.target.value)}
                className="submission-textarea"
            />
        </SubmissionFormShell>
    );
};

export default SubmissionGradeForm;
