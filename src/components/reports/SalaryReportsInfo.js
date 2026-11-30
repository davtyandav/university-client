import React, {useEffect, useState} from 'react';
import {getMentors} from '../../services/api';
import MentorStatement from './MentorStatement';
import EmptyState from "../common/EmptyState";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/reports/SalaryReportsInfo.css";

const SalaryReportsInfo = () => {
    const {t} = useTranslation();
    const [mentors, setMentors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getMentors()
            .then(setMentors)
            .catch(err => console.error("Failed to load mentors for finance panel:", err))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return <div className="salary-loading">{t('salary.loadingDashboard')}</div>;
    }

    if (mentors.length === 0) {
        return <EmptyState text={t('salary.noMentors')}/>;
    }

    return (
        <div className="salary-dashboard">
            <h2 className="salary-dashboard-title">{t('salary.dashboardTitle')}</h2>

            {mentors.filter(mentor => mentor.user).map(mentor => (
                <MentorStatement key={mentor.id} mentor={mentor}/>
            ))}
        </div>
    );
};

export default SalaryReportsInfo;
