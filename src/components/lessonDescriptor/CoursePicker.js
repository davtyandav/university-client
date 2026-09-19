import React from 'react';
import useSelection from "../../hooks/useSelection";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/lessonDescriptor/CoursePicker.css";

// Checkboxes of the existing courses; "onApply" gets the picked titles. courses is null while loading.
const CoursePicker = ({courses, onApply}) => {
    const {t} = useTranslation();
    const [selected, toggle] = useSelection();

    let content;
    if (!courses) {
        content = <p className="course-picker-loading">{t('descModal.loadingCourses')}</p>;
    } else if (courses.length === 0) {
        content = <p className="course-picker-empty">{t('descModal.noCourses')}</p>;
    } else {
        content = courses.map((course) => (
            <label key={course.id} className="course-picker-item">
                <input
                    type="checkbox"
                    checked={selected.includes(course.title)}
                    onChange={() => toggle(course.title)}
                />
                {course.title}
            </label>
        ));
    }

    return (
        <>
            <div className="course-picker">
                <span className="course-picker-title">{t('descModal.available')}</span>
                {content}
            </div>

            <button
                type="button"
                onClick={() => onApply(selected)}
                disabled={selected.length === 0}
                className="course-picker-apply"
            >
                {t('descModal.apply')}
            </button>
        </>
    );
};

export default CoursePicker;
