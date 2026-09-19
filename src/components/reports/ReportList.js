import React from 'react';
import ReportItem from "./ReportItem";
import useReportDownload from "../../hooks/useReportDownload";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/reports/ReportList.css";

// Salary reports. variant: "large" (mentor profile) or "compact" (admin panel)
const ReportList = ({reports, variant, emptyText, onDelete}) => {
    const {t} = useTranslation();
    const {downloadingId, download} = useReportDownload();
    const large = variant === 'large';

    if (reports.length === 0) {
        return <p className={`report-empty report-empty--${variant}`}>{emptyText}</p>;
    }

    return (
        <div className={`report-list report-list--${variant}`}>
            {reports.map((report, index) => (
                <ReportItem
                    key={`${report.id}-${index}`}
                    report={report}
                    downloading={downloadingId === report.id}
                    downloadingText={large ? t('mentorProfile.downloading') : "..."}
                    downloadText={t(large ? 'mentorProfile.downloadPdf' : 'reports.download')}
                    onDownload={download}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
};

export default ReportList;
