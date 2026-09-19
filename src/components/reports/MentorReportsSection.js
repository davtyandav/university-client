import React from 'react';
import ReportList from "./ReportList";
import useMentorReports from "../../hooks/useMentorReports";
import {deleteSalaryReportApi} from '../../services/api';
import {useTranslation} from "../../i18n/LanguageContext";

// Reports of a mentor in the admin panel
const MentorReportsSection = ({mentorId, canDelete = true}) => {
    const {t} = useTranslation();
    const {reports, reload} = useMentorReports(mentorId);

    const handleDelete = async (reportId) => {
        if (!window.confirm(t('reports.confirmDelete'))) return;
        try {
            await deleteSalaryReportApi(reportId);
            reload();
        } catch (err) {
            console.error("Delete failed:", err);
        }
    };

    return (
        <ReportList
            reports={reports}
            variant="compact"
            emptyText={t('reports.none')}
            onDelete={canDelete ? handleDelete : undefined}
        />
    );
};

export default MentorReportsSection;
