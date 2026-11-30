import React, {useState} from 'react';
import YearCalendar from '../caledar/YearCalendar';
import LessonDialog from "../lesson/LessonDialog";
import CourseTuitionTable from "../payment/CourseTuitionTable";
import DescriptorStudents from "./DescriptorStudents";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/lessonDescriptor/LessonDescriptor.css";

const getLessons = (descriptor) => descriptor.lessonInfo?.flatMap(info => info.lessons) || [];

// Collapsible course of a mentor.
// tuition - payment deadlines of this course; onLessonChanged is called after a lesson is saved
export default function LessonDescriptor({descriptor, tuition, tuitionFailed, onLessonChanged}) {
    const {t, te, formatDate} = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [selectedLesson, setSelectedLesson] = useState(null);

    const handleLessonUpdated = (updatedLesson) => {
        setSelectedLesson(updatedLesson);
        // the calendar shows the lessons of the descriptor, so the lesson is updated in place
        const found = getLessons(descriptor).find(l => l.id === updatedLesson.id);
        if (found) {
            Object.assign(found, updatedLesson);
        }
        onLessonChanged?.();
    };

    return (
        <div className="lesson-descriptor">
            <div className="lesson-descriptor-header" onClick={() => setIsOpen(!isOpen)}>
                <span className="lesson-descriptor-days strong-text">{te('dayType', descriptor.dayType)}</span>
                <span className="lesson-descriptor-name">
                    {te('lessonType', descriptor.type)}: {descriptor.title}
                </span>
                <h1>{isOpen ? "↓" : "→"}</h1>
            </div>

            {isOpen && (
                <div className="descriptor-container">
                    <p><b>{t('lessonDescriptor.studentList')}</b></p>
                    <DescriptorStudents students={descriptor.studentResponses}/>

                    {tuitionFailed && <p className="descriptor-tuition-error">{t('dueTable.loadFailed')}</p>}
                    {tuition && (
                        <div className="descriptor-tuition">
                            <p className="descriptor-tuition-title"><b>{t('dueTable.title')}</b></p>
                            <CourseTuitionTable course={tuition}/>
                        </div>
                    )}

                    <div className="lessons-summary descriptor-schedule">
                        <h4 className="strong-text">
                            {t('studentProfile.startDate')}: {formatDate(descriptor.data)}
                        </h4>
                        <YearCalendar lessons={getLessons(descriptor)} onLessonClick={setSelectedLesson}/>
                    </div>
                </div>
            )}

            <LessonDialog
                lesson={selectedLesson}
                width="800px"
                onClose={() => setSelectedLesson(null)}
                params={{descriptorId: descriptor.id, lessonId: selectedLesson?.id}}
                initialLessonData={selectedLesson}
                onLessonUpdated={handleLessonUpdated}
            />
        </div>
    );
}
