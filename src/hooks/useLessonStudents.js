import {useCallback, useEffect, useState} from "react";
import {getStudentsByLessonDescriptor, getSubmissionsByStudent} from "../services/api";

// Students of a lesson with their attendance. For a student (not a mentor) it also loads
// the ids of the tasks the student has already answered.
const useLessonStudents = ({descriptorId, lessonId, studentId}, isMentor) => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [attendanceMap, setAttendanceMap] = useState({});
    const [submittedAssignmentIds, setSubmittedAssignmentIds] = useState([]);

    const reload = useCallback(async () => {
        if (!descriptorId || !lessonId) return;
        setLoading(true);
        try {
            const data = await getStudentsByLessonDescriptor(descriptorId, lessonId);
            if (!Array.isArray(data)) return;
            setStudents(data);
            setAttendanceMap(Object.fromEntries(data.map(student => [student.id, student.present ?? true])));

            if (!isMentor && studentId) {
                const submissions = await getSubmissionsByStudent(studentId);
                setSubmittedAssignmentIds(submissions.map(sub => sub.assignmentId));
            }
        } catch (error) {
            console.error("Failed to load the lesson students:", error);
        } finally {
            setLoading(false);
        }
    }, [descriptorId, lessonId, studentId, isMentor]);

    useEffect(() => {
        reload();
    }, [reload]);

    const toggleAttendance = (id) => setAttendanceMap(prev => ({...prev, [id]: !prev[id]}));

    const markSubmitted = (assignmentId) => {
        setSubmittedAssignmentIds(prev => [...prev, assignmentId]);
        reload();
    };

    return {students, loading, attendanceMap, toggleAttendance, submittedAssignmentIds, markSubmitted};
};

export default useLessonStudents;
