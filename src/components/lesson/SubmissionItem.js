import React, {useState} from "react";
import SubmissionGradeForm from "./SubmissionGradeForm";
import SubmissionGrade from "./SubmissionGrade";
import LinkifiedText from "../common/LinkifiedText";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/lesson/SubmissionItem.css";

const hasGrade = (submission) =>
    submission.grade !== null && submission.grade !== undefined && submission.grade !== "";

const getAuthorName = (submission, students) => {
    if (submission.studentName) return `${submission.studentName} ${submission.studentLastName || ''}`;
    const student = students.find(s => Number(s.id) === Number(submission.studentId));
    return student
        ? `${student.name} ${student.lastName || ''}`
        : `Student (ID: ${submission.studentId})`;
};

const SubmissionItem = ({submission, isMentor, students, onGraded}) => {
    const {t, formatDate} = useTranslation();
    const [editing, setEditing] = useState(false);
    const authorName = getAuthorName(submission, students);

    const graded = hasGrade(submission);
    const notSubmitted = submission.notSubmitted || !submission.submittedAt;
    const canStartEditing = isMentor && !editing;

    return (
        <div className="submission-card">
            <div className="submission-header">
                <span className="submission-author-badge">
                    {notSubmitted
                        ? t('submission.notSubmitted', {name: isMentor ? authorName : t('submission.you')})
                        : (isMentor ? t('submission.from', {name: authorName}) : t('submission.sent'))}
                </span>
                {!notSubmitted && (
                    <span className="submission-date">{formatDate(submission.submittedAt)}</span>
                )}
            </div>

            {!notSubmitted && (
                <p className="submission-comment">
                    "<LinkifiedText text={submission.studentComment}/>"
                </p>
            )}

            {graded ? (
                <SubmissionGrade submission={submission} onEdit={canStartEditing ? () => setEditing(true) : null}/>
            ) : (
                <div className="submission-pending-badge">
                    {notSubmitted ? t('submission.nothing') : t('submission.awaiting')}
                </div>
            )}

            {canStartEditing && !graded && (
                <button type="button" className="grade-btn" onClick={() => setEditing(true)}>
                    {t('submission.gradeBtn')}
                </button>
            )}

            {isMentor && editing && (
                <SubmissionGradeForm
                    submission={submission}
                    onSaved={(sub, gradeData, created) => {
                        onGraded(sub, gradeData, created);
                        setEditing(false);
                    }}
                    onCancel={() => setEditing(false)}
                />
            )}
        </div>
    );
};

export default SubmissionItem;
