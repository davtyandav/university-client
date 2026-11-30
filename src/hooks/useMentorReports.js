import {useCallback, useEffect, useState} from "react";
import {getMentorReportsApi} from "../services/api";

// Saved salary reports of a mentor
const useMentorReports = (mentorId) => {
    const [reports, setReports] = useState([]);

    const reload = useCallback(() => {
        if (!mentorId) return;
        getMentorReportsApi(mentorId)
            .then(setReports)
            .catch(err => console.error(`Failed to load reports for mentor ${mentorId}:`, err));
    }, [mentorId]);

    useEffect(() => {
        reload();
    }, [reload]);

    return {reports, reload};
};

export default useMentorReports;
