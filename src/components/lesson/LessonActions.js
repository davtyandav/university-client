import React from "react";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/lesson/LessonActions.css";

// Bottom buttons of the lesson dialog: complete, cancel or restore (mentor), close
const LessonActions = ({isMentor, isCompleted, isCancelled, onComplete, onCancelOrRestore, onClose}) => {
    const {t} = useTranslation();

    return (
        <div className="lesson-actions">
            {!isCompleted && !isCancelled && isMentor && (
                <button onClick={onComplete} className="lesson-action lesson-action--complete">
                    {t('lesson.saveComplete')}
                </button>
            )}
            {!isCompleted && isMentor && (
                <button
                    onClick={onCancelOrRestore}
                    className={`lesson-action lesson-action--${isCancelled ? "restore" : "cancel"}`}
                >
                    {t(isCancelled ? 'lesson.restore' : 'lesson.cancel')}
                </button>
            )}
            <button onClick={onClose} className="lesson-action lesson-action--close">
                {t('common.close')}
            </button>
        </div>
    );
};

export default LessonActions;
