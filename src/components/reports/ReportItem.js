import React from 'react';
import {useTranslation} from "../../i18n/LanguageContext";
import {formatSalary} from "../../services/utils";
import {datePart} from "../../services/format";

// One saved report: period, sum, download and (if onDelete is given) delete
const ReportItem = ({report, downloading, downloadingText, downloadText, onDownload, onDelete}) => {
    const {t, formatDate} = useTranslation();

    return (
        <div className="report-item">
            <div>
                <p className="strong-text">
                    {t('mentorProfile.period', {from: datePart(report.startDate), to: datePart(report.endDate)})}
                </p>
                <small className="report-date">
                    {t('mentorProfile.generated', {date: formatDate(report.generatedAt)})}
                </small>
            </div>
            <div className="report-actions">
                <span className="report-total">{formatSalary(report.totalSalary, report.currency, t)}</span>
                <button onClick={() => onDownload(report.id)} disabled={downloading} className="btn-dark report-download">
                    {downloading ? downloadingText : downloadText}
                </button>
                {onDelete && (
                    <button onClick={() => onDelete(report.id)} className="report-delete">
                        {t('reports.delete')}
                    </button>
                )}
            </div>
        </div>
    );
};

export default ReportItem;
