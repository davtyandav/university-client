// Tuition is paid per stage: one stage is 12 lessons of a course.
export const LESSONS_PER_STAGE = 12;
// how many lessons before the deadline the payment is highlighted: from the end of lesson 10, 22, ...
const SOON_LESSONS = 2;

// A stage is paid in advance. The number of the deadline lesson (counted from the start):
// stage 1 is paid before the classes start (lesson 1), every next stage before the end of the last
// lesson of the previous one: stage 2 - lesson 12, stage 3 - lesson 24 and so on.
export const getPaymentDeadline = (stage) => stage === 1 ? 1 : LESSONS_PER_STAGE * (stage - 1);

// translation key of the text "pay before ...", used with the deadline lesson
export const getDeadlineKey = (lesson) => lesson === 1 ? 'deadline.beforeStart' : 'deadline.beforeEnd';

export const getStageStatus = (stage, countedLessons, paidStages) => {
    if (paidStages.includes(stage)) return 'paid';
    const deadline = getPaymentDeadline(stage);
    if (countedLessons >= deadline) return 'overdue';
    return countedLessons >= deadline - SOON_LESSONS ? 'soon' : 'upcoming';
};

export const getFirstUnpaidStage = (paidStages) => {
    let stage = 1;
    while (paidStages.includes(stage)) stage++;
    return stage;
};

export const getStageLessons = (stage) => ({
    from: (stage - 1) * LESSONS_PER_STAGE + 1,
    to: stage * LESSONS_PER_STAGE
});

// The day of a lesson by its number: already held, or planned (null while it is not scheduled yet)
const getLessonDate = (lesson, countedDates, upcomingDates) => (lesson <= countedDates.length
    ? countedDates[lesson - 1]
    : upcomingDates[lesson - countedDates.length - 1]) || null;

// How many lessons of a student are generated on a course: counted and upcoming ones
export const getScheduledLessons = (progress) =>
    (progress?.countedLessonDates?.length || 0) + (progress?.upcomingLessonDates?.length || 0);

// A stage exists only if at least one of its lessons is generated; without lessons there is nothing to pay
export const hasLessons = (stage, scheduledLessons) => getStageLessons(stage).from <= scheduledLessons;

// The stage the student can pay now: the first unpaid one, or null if it has no lessons
export const getPayableStage = (paidStages, scheduledLessons) => {
    const stage = getFirstUnpaidStage(paidStages);
    return hasLessons(stage, scheduledLessons) ? stage : null;
};

// A stage with its first and last lesson and their dates
export const getStageDates = (number, countedDates, upcomingDates) => {
    const {from, to} = getStageLessons(number);
    const day = (lesson) => ({lesson, date: getLessonDate(lesson, countedDates, upcomingDates)});
    return {number, start: day(from), end: day(to)};
};

// All lessons of a stage: held, planned, or not generated yet (state 'none')
export const getStageLessonList = (number, countedDates, upcomingDates) => {
    const {from} = getStageLessons(number);
    const scheduled = countedDates.length + upcomingDates.length;
    return Array.from({length: LESSONS_PER_STAGE}, (_, i) => {
        const lesson = from + i;
        let state = lesson <= scheduled ? 'planned' : 'none';
        if (lesson <= countedDates.length) state = 'held';
        return {lesson, date: getLessonDate(lesson, countedDates, upcomingDates), state};
    });
};

// The stage the student is studying now; null if no lesson of it is generated
export const getCurrentStage = (countedDates, upcomingDates) => {
    const number = Math.floor(countedDates.length / LESSONS_PER_STAGE) + 1;
    return hasLessons(number, countedDates.length + upcomingDates.length)
        ? getStageDates(number, countedDates, upcomingDates)
        : null;
};

// What a student has to pay next and by when; null if there is no stage to pay. Dates are ISO strings sorted from old to new:
// countedDates - lessons that count for the student, upcomingDates - planned lessons of the course.
export const getPaymentDue = (countedDates, upcomingDates, paidStages) => {
    const counted = countedDates.length;
    const scheduled = counted + upcomingDates.length;
    const first = getPayableStage(paidStages, scheduled);
    if (!first) return null;
    const lesson = getPaymentDeadline(first);
    // every unpaid stage that has to be paid by the same moment, plus all overdue ones
    const limit = Math.max(counted, lesson);
    const stages = [];
    for (let stage = first; getPaymentDeadline(stage) <= limit && hasLessons(stage, scheduled); stage++) {
        if (!paidStages.includes(stage)) stages.push(stage);
    }
    const date = getLessonDate(lesson, countedDates, upcomingDates);
    return {stages, lesson, date, status: getStageStatus(first, counted, paidStages)};
};

// Payment stages of one course (every stage that has generated lessons) and the one being studied
export const getTuitionScale = (countedLessons, paidStages, scheduledLessons) => {
    const stageCount = Math.ceil(scheduledLessons / LESSONS_PER_STAGE);
    // the last stage stays current when all its lessons are held and there are no next ones
    const currentStage = Math.min(Math.floor(countedLessons / LESSONS_PER_STAGE) + 1, stageCount);
    const stages = Array.from({length: stageCount}, (_, i) => ({
        number: i + 1,
        ...getStageLessons(i + 1),
        deadline: getPaymentDeadline(i + 1),
        status: getStageStatus(i + 1, countedLessons, paidStages)
    }));
    return {currentStage, stages};
};
