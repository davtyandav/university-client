import {useEffect, useState} from "react";
import {createAssignment, deleteAssignment, getSubmissionsByAssignment} from "../services/api";
import {useTranslation} from "../i18n/LanguageContext";

// Tasks of a lesson and, for the mentor, the answers and grades of the students
const useLessonAssignments = (lessonId, initialLessonData, isMentor) => {
    const {t} = useTranslation();
    const [assignments, setAssignments] = useState(initialLessonData?.assignments || []);
    const [removedIds, setRemovedIds] = useState([]);
    const [gradedSubmissions, setGradedSubmissions] = useState({});
    const [submissionsByAssignment, setSubmissionsByAssignment] = useState({});

    const initialAssignments = initialLessonData?.assignments || [];
    // a completed lesson is read from the server data, tasks removed here are hidden
    const tasks = initialLessonData?.completed
        ? initialAssignments.filter(task => !removedIds.includes(task.id))
        : assignments;

    // loaded once per opened lesson
    useEffect(() => {
        if (!isMentor) return;
        (initialLessonData?.assignments || []).forEach(async (task) => {
            try {
                const submissions = await getSubmissionsByAssignment(task.id);
                setSubmissionsByAssignment(prev => ({...prev, [task.id]: submissions}));
            } catch (err) {
                console.error("Failed to load submissions:", err);
            }
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [lessonId, isMentor]);

    const addAssignment = async ({title, deadline}) => {
        try {
            const created = await createAssignment(lessonId, {
                title,
                description: "",
                deadline: deadline ? `${deadline}T23:59:59` : null
            });
            setAssignments(prev => [...prev, created]);
            return true;
        } catch (error) {
            console.error("Error adding assignment:", error);
            return false;
        }
    };

    const removeAssignment = async (task) => {
        if (!isMentor) return;
        if (!window.confirm(t('lesson.confirmRemove', {title: task.title}))) return;
        try {
            await deleteAssignment(task.id);
            setRemovedIds(prev => [...prev, task.id]);
            setAssignments(prev => prev.filter(a => a.id !== task.id));
        } catch (error) {
            console.error("Error removing assignment:", error);
        }
    };

    // "created" is set when the grade made a new submission on the server
    const applyGrade = (submission, gradeData, created) => {
        if (created) {
            const isTask = (a) => a.id === submission.assignmentId;
            const task = assignments.find(isTask) || initialAssignments.find(isTask);
            setSubmissionsByAssignment(prev => {
                const base = prev[submission.assignmentId] || task?.submissions || [];
                return {...prev, [submission.assignmentId]: [...base, created]};
            });
        } else {
            setGradedSubmissions(prev => ({...prev, [submission.id]: gradeData}));
        }
    };

    return {tasks, addAssignment, removeAssignment, applyGrade, gradedSubmissions, submissionsByAssignment};
};

export default useLessonAssignments;
