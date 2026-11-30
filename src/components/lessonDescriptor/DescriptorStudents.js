import React from 'react';
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/lessonDescriptor/DescriptorStudents.css";

// Students attached to a course
const DescriptorStudents = ({students}) => {
    const {t} = useTranslation();

    return (
        <div className="descriptor-students">
            {students?.length > 0 ? (
                students.map((student) => (
                    <div key={student.id} className="descriptor-student">
                        <div className="descriptor-student-avatar">{student.user?.name?.[0]}</div>
                        <div className="descriptor-student-info">
                            <span className="descriptor-student-name">
                                {student.user?.name} {student.user?.lastName}
                            </span>
                            <span className="descriptor-student-email">{student.user?.email}</span>
                        </div>
                    </div>
                ))
            ) : (
                <p className="empty-box">{t('lessonDescriptor.noStudents')}</p>
            )}
        </div>
    );
};

export default DescriptorStudents;
