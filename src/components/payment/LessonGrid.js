import React from 'react';
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/payment/LessonGrid.css";

// One cell per lesson of a stage; the framed last cell is the payment deadline of the next stage
const LessonGrid = ({lessons, lastLesson}) => {
    const {t, formatDate} = useTranslation();

    return (
        <ol className="lesson-grid">
            {lessons.map(({lesson, date, state}) => (
                <li
                    key={lesson}
                    className={`lesson-cell lesson-cell--${state} ${lesson === lastLesson ? 'lesson-cell--last' : ''}`}
                >
                    <div className="strong-text">{t('dueTable.lessonN', {lesson})}</div>
                    <div>{date ? formatDate(date) : '—'}</div>
                    <div className="lesson-cell-state">{t(`scale.lesson.${state}`)}</div>
                </li>
            ))}
        </ol>
    );
};

export default LessonGrid;
