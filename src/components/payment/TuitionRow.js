import React from 'react';
import StageDayCell from "./StageDayCell";
import {getDueStatus} from "./tuitionRows";
import {useTranslation} from "../../i18n/LanguageContext";
import {getDeadlineKey} from "../../services/tuition";

const formatStages = (stages) => stages.length ? [...stages].sort((a, b) => a - b).join(', ') : '—';

// One student in the tuition table of a course
const TuitionRow = ({row}) => {
    const {t, formatDate} = useTranslation();
    const {name, lastName, email, phone, countedLessonDates, paidStages, current, due} = row;
    const status = getDueStatus(due);

    return (
        <tr>
            <td>
                <div className="strong-text">{name} {lastName}</div>
                <div className="tuition-contact">{email}{phone ? ` · ${phone}` : ''}</div>
            </td>
            <td>{countedLessonDates.length}</td>
            <td>{current?.number || '—'}</td>
            <StageDayCell day={current?.start}/>
            <StageDayCell day={current?.end}/>
            <td>{formatStages(paidStages)}</td>
            <td className="strong-text">
                {due ? t('dueTable.stages', {stages: formatStages(due.stages)}) : '—'}
            </td>
            <td>
                {due ? (
                    <>
                        <div className="tuition-deadline">{t(getDeadlineKey(due.lesson), {lesson: due.lesson})}</div>
                        <div className="tuition-sub">
                            {due.date ? formatDate(due.date) : t('dueTable.noDate')}
                        </div>
                    </>
                ) : '—'}
            </td>
            <td>
                <span className={`tuition-badge tuition-badge--${status} strong-text`}>
                    {t(`dueTable.${status}`)}
                </span>
            </td>
        </tr>
    );
};

export default TuitionRow;
