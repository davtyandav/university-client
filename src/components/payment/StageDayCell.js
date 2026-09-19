import React from 'react';
import {useTranslation} from "../../i18n/LanguageContext";

// Table cell with the date and number of the first or last lesson of a stage
const StageDayCell = ({day}) => {
    const {t, formatDate} = useTranslation();

    return (
        <td className="tuition-cell--nowrap">
            {day ? (
                <>
                    <div>{day.date ? formatDate(day.date) : t('dueTable.noDate')}</div>
                    <div className="tuition-sub">{t('dueTable.lessonN', {lesson: day.lesson})}</div>
                </>
            ) : '—'}
        </td>
    );
};

export default StageDayCell;
