import {useCallback, useEffect, useState} from 'react';
import {getLessonProgress, getPaidStages} from '../services/api';

// Counted lessons, lesson dates and paid stages of a student, all keyed by course (lesson descriptor) id.
// A value stays null while it is loading or if it could not be loaded.
const useTuitionProgress = (userId) => {
    const [progress, setProgress] = useState(null);
    const [paidStages, setPaidStages] = useState(null);

    const refresh = useCallback(() => {
        if (!userId) return;
        getLessonProgress(userId)
            .then(data => setProgress(Object.fromEntries(
                data.map(item => [item.lessonDescriptorId, item]))))
            .catch(err => console.error("Error loading lesson progress:", err));
        getPaidStages(userId)
            .then(data => {
                const byCourse = {};
                data.forEach(({courseId, stage}) => (byCourse[courseId] ||= []).push(stage));
                setPaidStages(byCourse);
            })
            .catch(err => console.error("Error loading paid stages:", err));
    }, [userId]);

    useEffect(() => {
        setProgress(null);
        setPaidStages(null);
        refresh();
    }, [refresh]);

    return {progress, paidStages, refresh};
};

export default useTuitionProgress;
