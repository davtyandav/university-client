import React from 'react';
import useCourseTuition from "../../hooks/useCourseTuition";
import CourseTuitionCard from "./CourseTuitionCard";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/payment/TuitionOverview.css";

// Admin page: a payment deadline table for every course
const TuitionOverview = () => {
    const {t} = useTranslation();
    const {courses, failed, refresh} = useCourseTuition();

    return (
        <div className="page-column">
            <div className="tuition-overview-header">
                <h2 className="tuition-overview-title">{t('dueTable.title')}</h2>
                <button onClick={refresh} className="link-button">{t('payments.refresh')}</button>
            </div>

            {failed && <div className="tuition-overview-error">{t('dueTable.loadFailed')}</div>}
            {!courses && !failed && <p className="tuition-overview-message">{t('payments.loading')}</p>}
            {courses?.length === 0 && <p className="tuition-overview-message">{t('descriptorsInfo.empty')}</p>}

            {courses?.map(course => <CourseTuitionCard key={course.lessonDescriptorId} course={course}/>)}
        </div>
    );
};

export default TuitionOverview;
