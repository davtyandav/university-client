import React, {useState} from "react";
import {cancelLesson, completeLesson, restoreLesson} from "../../services/api";
import AttendanceJournal from "./AttendanceJournal";
import AssignmentList from "./AssignmentList";
import AssignmentItem from "./AssignmentItem";
import NewAssignmentForm from "./NewAssignmentForm";
import LessonActions from "./LessonActions";
import useLessonStudents from "../../hooks/useLessonStudents";
import useLessonAssignments from "../../hooks/useLessonAssignments";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/lesson/LessonInfoModal.css";

// params - {descriptorId, lessonId, studentId?}; the lesson can be changed only if onLessonUpdated is given
const LessonInfoModal = ({onClose, params, initialLessonData, onLessonUpdated}) => {
    const {t} = useTranslation();
    const [lessonTitle, setLessonTitle] = useState(initialLessonData?.title || "");

    const isCompleted = initialLessonData?.completed;
    const isCancelled = initialLessonData?.cancelled;
    const isMentor = !!onLessonUpdated;
    const isOpenLesson = !isCompleted && !isCancelled;

    const {students, loading, attendanceMap, toggleAttendance, submittedAssignmentIds, markSubmitted} =
        useLessonStudents(params, isMentor);
    const {tasks, addAssignment, removeAssignment, applyGrade, gradedSubmissions, submissionsByAssignment} =
        useLessonAssignments(params.lessonId, initialLessonData, isMentor);

    const handleAttendanceChange = (studentId) => {
        if (isCompleted || !isMentor) return;
        toggleAttendance(studentId);
    };

    // sends a change of the lesson and closes the dialog
    const saveLesson = async (request, errorText) => {
        try {
            const updatedLesson = await request();
            onLessonUpdated?.(updatedLesson);
            onClose();
        } catch (error) {
            console.error(errorText, error);
        }
    };

    const handleCompleteLesson = () => saveLesson(() => completeLesson(params.lessonId, {
        title: lessonTitle,
        attendances: students.map(st => ({studentId: st.id, present: !!attendanceMap[st.id]})),
        assignments: []
    }), "Error saving lesson data:");

    // Cancel the lesson or bring a cancelled one back (admin or the course mentor)
    const handleCancelOrRestore = () => {
        if (!isCancelled && !window.confirm(t('lesson.confirmCancel'))) return;
        const change = isCancelled ? restoreLesson : cancelLesson;
        saveLesson(() => change(params.lessonId), "Error changing lesson status:");
    };

    return (
        <div className="lesson-info">
            <div className="lesson-topic">
                <label className="strong-text">{t('lesson.topic')}</label>
                <input
                    type="text"
                    value={lessonTitle}
                    onChange={(e) => setLessonTitle(e.target.value)}
                    disabled={!isOpenLesson || !isMentor}
                    className="lesson-topic-input"
                />
            </div>

            <AttendanceJournal
                loading={loading} students={students} attendanceMap={attendanceMap}
                onChange={handleAttendanceChange} readOnly={!isOpenLesson || !isMentor}
            />

            <AssignmentList count={tasks.length}>
                {tasks.map((task) => (
                    <AssignmentItem
                        key={task.id}
                        task={task}
                        isMentor={isMentor}
                        studentId={params.studentId}
                        students={students}
                        isSent={submittedAssignmentIds.includes(task.id)}
                        onSubmitted={markSubmitted}
                        onRemove={removeAssignment}
                        gradedSubmissions={gradedSubmissions}
                        submissions={submissionsByAssignment[task.id]}
                        onGraded={applyGrade}
                    />
                ))}
            </AssignmentList>

            {isOpenLesson && isMentor && <NewAssignmentForm onAdd={addAssignment}/>}

            <LessonActions
                isMentor={isMentor} isCompleted={isCompleted} isCancelled={isCancelled}
                onComplete={handleCompleteLesson} onCancelOrRestore={handleCancelOrRestore} onClose={onClose}
            />
        </div>
    );
};

export default LessonInfoModal;
