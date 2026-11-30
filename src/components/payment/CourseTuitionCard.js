import React from 'react';
import CourseTuitionTable from "./CourseTuitionTable";
import {getCourseRows, getDueStatus} from "./tuitionRows";
import {useTranslation} from "../../i18n/LanguageContext";
import {formatTime} from "../../services/utils";
import "../../styles/payment/CourseTuitionCard.css";

// A course with the number of late students and its tuition table
const CourseTuitionCard = ({course}) => {
    const {t, te} = useTranslation();
    const rows = getCourseRows(course);
    const facts = [
        te('lessonType', course.type),
        te('dayType', course.dayType),
        formatTime(course.startDate),
        course.mentorName && `${course.mentorName} ${course.mentorLastName}`
    ].filter(Boolean).join(' · ');

    return (
        <div className="course-tuition">
            <div className="course-tuition-header">
                <div>
                    <h3 className="course-tuition-title">{course.title}</h3>
                    <p className="course-tuition-facts">{facts}</p>
                </div>
                <div className="course-tuition-counts">
                    {['overdue', 'soon'].map(status => {
                        const count = rows.filter(row => getDueStatus(row.due) === status).length;
                        return count > 0 && (
                            <span key={status} className={`course-tuition-count course-tuition-count--${status} strong-text`}>
                                {t(`dueTable.${status}`)}: {count}
                            </span>
                        );
                    })}
                </div>
            </div>
            <CourseTuitionTable course={course}/>
        </div>
    );
};

export default CourseTuitionCard;
