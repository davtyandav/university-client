import {getCurrentStage, getPaymentDue} from "../../services/tuition";

// the order of the rows: who is late comes first
const ORDER = {overdue: 0, soon: 1, upcoming: 2, nothing: 3};

// due is null when there is no stage to pay
export const getDueStatus = (due) => due?.status || 'nothing';

const lessonsLeft = ({due, countedLessonDates}) => due ? due.lesson - countedLessonDates.length : 0;

// Students of a course with their current stage and next payment, sorted by urgency
export const getCourseRows = (course) => course.students
    .map(student => ({
        ...student,
        current: getCurrentStage(student.countedLessonDates, course.upcomingLessonDates),
        due: getPaymentDue(student.countedLessonDates, course.upcomingLessonDates, student.paidStages)
    }))
    .sort((a, b) => ORDER[getDueStatus(a.due)] - ORDER[getDueStatus(b.due)] || lessonsLeft(a) - lessonsLeft(b));
