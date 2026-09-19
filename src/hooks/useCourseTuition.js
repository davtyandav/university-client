import {useCallback, useEffect, useState} from 'react';
import {getCourseTuition} from '../services/api';

// Payment deadlines per course. courses is null until loaded; failed is true if the request failed.
const useCourseTuition = () => {
    const [courses, setCourses] = useState(null);
    const [failed, setFailed] = useState(false);

    const refresh = useCallback(() => {
        getCourseTuition()
            .then(data => {
                setCourses(data);
                setFailed(false);
            })
            .catch(err => {
                console.error("Error loading payment deadlines:", err);
                setFailed(true);
            });
    }, []);

    useEffect(() => {
        refresh();
    }, [refresh]);

    return {courses, failed, refresh};
};

export default useCourseTuition;
