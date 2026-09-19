import {getCurrentStage, getFirstUnpaidStage, getPayableStage, getPaymentDue, getStageLessonList, getStageStatus, getTuitionScale} from './tuition';

test('stage 1 is paid before the classes start', () => {
    expect(getStageStatus(1, 0, [])).toBe('soon');
    expect(getStageStatus(1, 1, [])).toBe('overdue');
    expect(getStageStatus(1, 1, [1])).toBe('paid');
});

test('the next stage is paid after lesson 10 and before the end of lesson 12', () => {
    expect(getStageStatus(2, 0, [1])).toBe('upcoming');
    expect(getStageStatus(2, 9, [1])).toBe('upcoming');
    expect(getStageStatus(2, 10, [1])).toBe('soon');
    expect(getStageStatus(2, 11, [1])).toBe('soon');
    expect(getStageStatus(2, 12, [1])).toBe('overdue');
    expect(getStageStatus(3, 21, [1, 2])).toBe('upcoming');
    expect(getStageStatus(3, 22, [1, 2])).toBe('soon');
    expect(getStageStatus(3, 24, [1, 2])).toBe('overdue');
});

test('the scale has the current stage and all stages with lessons', () => {
    const scale = getTuitionScale(25, [1, 2], 40);
    expect(scale.currentStage).toBe(3);
    expect(scale.stages.map(s => s.status)).toEqual(['paid', 'paid', 'overdue', 'upcoming']);
});

test('there are no stages without generated lessons, even paid ones', () => {
    expect(getTuitionScale(0, [], 0).stages).toEqual([]);
    expect(getTuitionScale(10, [1], 12).stages.map(s => s.number)).toEqual([1]);
    expect(getTuitionScale(0, [1, 2, 3], 13).stages.map(s => s.number)).toEqual([1, 2]);
    const finished = getTuitionScale(12, [1], 12);
    expect(finished.currentStage).toBe(1);
});

test('a stage without lessons cannot be paid', () => {
    expect(getPayableStage([], 0)).toBeNull();
    expect(getPayableStage([1], 12)).toBeNull();
    expect(getPayableStage([1], 13)).toBe(2);
    expect(getPaymentDue(days(12, 'held'), [], [1])).toBeNull();
    expect(getPaymentDue(days(12, 'held'), [], []).stages).toEqual([1]);
    expect(getCurrentStage(days(12, 'held'), [])).toBeNull();
});

test('the first unpaid stage is offered for payment', () => {
    expect(getFirstUnpaidStage([])).toBe(1);
    expect(getFirstUnpaidStage([1, 3])).toBe(2);
});

const days = (count, prefix) => Array.from({length: count}, (_, i) => `${prefix}${i + 1}`);

test('the next payment has stages, a deadline lesson and its date', () => {
    expect(getPaymentDue([], days(5, 'plan'), []))
        .toEqual({stages: [1], lesson: 1, date: 'plan1', status: 'soon'});
    expect(getPaymentDue(days(10, 'held'), days(5, 'plan'), [1]))
        .toEqual({stages: [2], lesson: 12, date: 'plan2', status: 'soon'});
    expect(getPaymentDue(days(13, 'held'), [], [1]))
        .toEqual({stages: [2], lesson: 12, date: 'held12', status: 'overdue'});
    expect(getPaymentDue(days(30, 'held'), [], []).stages).toEqual([1, 2, 3]);
    expect(getPaymentDue(days(2, 'held'), days(23, 'plan'), [1, 2]))
        .toEqual({stages: [3], lesson: 24, date: 'plan22', status: 'upcoming'});
});

test('the current stage has the dates of its first and last lesson', () => {
    expect(getCurrentStage(days(2, 'held'), days(10, 'plan')))
        .toEqual({number: 1, start: {lesson: 1, date: 'held1'}, end: {lesson: 12, date: 'plan10'}});
    expect(getCurrentStage(days(12, 'held'), days(3, 'plan')))
        .toEqual({number: 2, start: {lesson: 13, date: 'plan1'}, end: {lesson: 24, date: null}});
});

test('every lesson of a stage is held, planned or not generated', () => {
    const lessons = getStageLessonList(2, days(13, 'held'), days(2, 'plan'));
    expect(lessons).toHaveLength(12);
    expect(lessons.slice(0, 4)).toEqual([
        {lesson: 13, date: 'held13', state: 'held'},
        {lesson: 14, date: 'plan1', state: 'planned'},
        {lesson: 15, date: 'plan2', state: 'planned'},
        {lesson: 16, date: null, state: 'none'}
    ]);
});
