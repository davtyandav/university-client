import React from "react";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/lesson/LessonStatus.css";

// Coloured status text of a lesson: cancelled, completed or not completed yet.
const LessonStatus = ({lesson}) => {
    const {t} = useTranslation();
    let status = "notCompleted";
    if (lesson.cancelled) status = "cancelled";
    else if (lesson.completed) status = "completed";

    return <span className={`lesson-status lesson-status--${status}`}>{t(`lessonModal.${status}`)}</span>;
};

export default LessonStatus;
