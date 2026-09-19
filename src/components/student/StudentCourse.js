import React from 'react';
import YearCalendar from "../caledar/YearCalendar";
import InfoTile from "../common/InfoTile";
import TuitionScale from "../payment/TuitionScale";
import {formatTime} from "../../services/utils";
import {datePart} from "../../services/format";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/student/StudentCourse.css";

// One course of a student: facts about it, tuition stages (once loaded) and the lesson calendar
const StudentCourse = ({pair, title, progress, paidStages, onLessonClick}) => {
    const {t, te} = useTranslation();
    const lessons = pair.lessonInfo?.flatMap(info => info.lessons) || [];
    const facts = [
        ['studentProfile.startDate', datePart(pair.startDate)],
        ['studentProfile.lessonType', te('lessonType', pair.lessonType)],
        ['studentProfile.lessonTitle', pair.lessonTitle],
        ['studentProfile.dayType', te('dayType', pair.dayType)],
        ['common.mentor', `${pair.mentorName || ''} ${pair.mentorLastName || ''}`.trim()]
    ];
    const time = formatTime(pair.startDate);

    return (
        <div className="student-course">
            <h3 className="student-course-title">{title}</h3>

            <div className="student-course-facts">
                {facts.map(([key, value]) => <InfoTile key={key} label={t(key)} value={value}/>)}
            </div>

            {progress && paidStages && (
                <TuitionScale
                    progress={progress[pair.lessonDescriptorId]}
                    paidStages={paidStages[pair.lessonDescriptorId] || []}
                />
            )}

            <div className="lessons-summary">
                <h4 className="section-label">
                    {t('studentProfile.schedule', {title})}
                    {time && ` · ${time}`}
                </h4>
                <div className="student-course-calendar">
                    <YearCalendar lessons={lessons} onLessonClick={(lesson) => onLessonClick(lesson, pair)}/>
                </div>
            </div>
        </div>
    );
};

export default StudentCourse;
