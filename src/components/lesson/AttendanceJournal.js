import React from "react";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/lesson/AttendanceJournal.css";

const AttendanceJournal = ({loading, students, attendanceMap, onChange, readOnly}) => {
    const {t} = useTranslation();

    if (loading) return <p className="attendance-loading">{t('attendance.loading')}</p>;
    if (!students || students.length === 0) return <p className="attendance-empty">{t('attendance.noStudents')}</p>;

    return (
        <div>
            <h3 className="strong-text">{t('attendance.title')}</h3>
            <div className="attendance-list">
                {students.map(student => {
                    const present = attendanceMap[student.id] || false;
                    return (
                        <div key={student.id} className="attendance-row">
                            <span className="attendance-name">{student.name} {student.lastName}</span>
                            <label className="attendance-check">
                                <input
                                    type="checkbox"
                                    checked={present}
                                    onChange={() => onChange(student.id)}
                                    disabled={readOnly}
                                />
                                <span className="attendance-state">
                                    {t(present ? 'attendance.present' : 'attendance.absent')}
                                </span>
                            </label>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default AttendanceJournal;
