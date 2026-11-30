import React from "react";
import SubmissionItem from "./SubmissionItem";
import StudentSubmissionForm from "./StudentSubmissionForm";
import {getShownSubmissions} from "./submissions";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/lesson/AssignmentItem.css";

const AssignmentItem = ({
                            task, isMentor, studentId, students, submissions,
                            gradedSubmissions, isSent, onSubmitted, onRemove, onGraded
                        }) => {
    const {t, formatDate} = useTranslation();

    const shown = getShownSubmissions({task, submissions, students, isMentor, studentId});
    const isExpired = !!task.deadline && new Date(task.deadline) < new Date();

    return (
        <div className="assignment-card">
            <div>
                <h4 className="assignment-title">{task.title}</h4>
                {isMentor && (
                    <button
                        type="button"
                        onClick={() => onRemove(task)}
                        className="assignment-remove-btn"
                        title={t('tasks.removeTitle')}
                    >
                        {t('tasks.remove')}
                    </button>
                )}
                {task.description && (
                    <p className="assignment-description">
                        <b className="assignment-description-label">{t('tasks.description')}</b> {task.description}
                    </p>
                )}
            </div>

            {task.deadline && (
                <div className="assignment-deadline">
                    {t('tasks.deadline')} <span className="assignment-deadline-value">{formatDate(task.deadline)}</span>
                </div>
            )}

            {shown.length > 0 && (
                <div className="submission-list">
                    {shown.map((submission, index) => (
                        <SubmissionItem
                            key={submission.id ?? index}
                            submission={{...submission, ...gradedSubmissions[submission.id]}}
                            isMentor={isMentor} students={students}
                            onGraded={onGraded}
                        />
                    ))}
                </div>
            )}

            {isMentor && shown.length === 0 && (
                <div className="submission-pending-badge">{t('tasks.noSubmissions')}</div>
            )}

            {!isMentor && shown.length === 0 && (
                <div className="assignment-submission-section">
                    <StudentSubmissionForm
                        task={task}
                        studentId={studentId}
                        isExpired={isExpired}
                        isSent={isSent}
                        onSubmitted={onSubmitted}
                    />
                </div>
            )}
        </div>
    );
};

export default AssignmentItem;
