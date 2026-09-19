import React, {useState} from 'react';
import StudentCourse from "./StudentCourse";
import LessonDialog from "../lesson/LessonDialog";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/student/StudentCourses.css";

// All courses of a student and the dialog of the clicked lesson.
// asStudent - the signed in student looks at own courses and can answer the tasks.
const StudentCourses = ({student, progress, paidStages, emptyText, asStudent = false}) => {
    const {t} = useTranslation();
    // {lesson, pair} of the opened lesson
    const [selected, setSelected] = useState(null);
    const pairs = Array.isArray(student.mentorLessonPairs) ? student.mentorLessonPairs : [];

    return (
        <>
            {pairs.length > 0 ? (
                pairs.map((pair, index) => (
                    <StudentCourse
                        key={pair.lessonDescriptorId || index}
                        pair={pair}
                        title={pair.lessonTitle || t('studentProfile.course', {n: index + 1})}
                        progress={progress}
                        paidStages={paidStages}
                        onLessonClick={(lesson, coursePair) => setSelected({lesson, pair: coursePair})}
                    />
                ))
            ) : (
                <div className="student-courses-empty">{emptyText}</div>
            )}

            <LessonDialog
                lesson={selected?.lesson}
                width="500px"
                onClose={() => setSelected(null)}
                params={{
                    descriptorId: selected?.pair.lessonDescriptorId,
                    lessonId: selected?.lesson.id,
                    studentId: asStudent ? student.id : undefined
                }}
                initialLessonData={asStudent ? selected?.lesson : undefined}
            />
        </>
    );
};

export default StudentCourses;
