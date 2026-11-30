// The submissions shown under a task: a student sees only the own one, the mentor sees all of them
// plus an empty entry for every student who has not answered.
export const getShownSubmissions = ({task, submissions, students, isMentor, studentId}) => {
    if (!isMentor) {
        return (task.submissions || []).filter(sub => Number(sub.studentId) === Number(studentId));
    }
    const sent = submissions || task.submissions || [];
    const sentIds = sent.map(sub => Number(sub.studentId));
    const missing = students
        .filter(student => !sentIds.includes(Number(student.id)))
        .map(student => ({
            id: `new-${task.id}-${student.id}`,
            notSubmitted: true,
            assignmentId: task.id,
            studentId: student.id,
            studentName: student.name,
            studentLastName: student.lastName
        }));
    return [...sent, ...missing];
};
