import React from 'react';
import LessonDescriptor from "../lessonDescriptor/LessonDescriptor";
import useCourseTuition from "../../hooks/useCourseTuition";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/mentor/TeachingGroups.css";

// Courses of a mentor with their tuition tables
const TeachingGroups = ({descriptors, emptyText, emptyClassName, className = ''}) => {
    const {t} = useTranslation();
    const tuition = useCourseTuition();

    return (
        <div className={`lesson-group ${className}`}>
            <h2>{t('mentorProfile.teachingGroups')}</h2>
            {descriptors?.length > 0 ? (
                descriptors.map((descriptor) => (
                    <LessonDescriptor key={descriptor.id} descriptor={descriptor}
                                      tuition={tuition.courses?.find(c => c.lessonDescriptorId === descriptor.id)}
                                      tuitionFailed={tuition.failed}
                                      onLessonChanged={tuition.refresh}/>
                ))
            ) : (
                <div className={emptyClassName}>{emptyText}</div>
            )}
        </div>
    );
};

export default TeachingGroups;
