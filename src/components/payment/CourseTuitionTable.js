import React from 'react';
import TuitionRow from "./TuitionRow";
import {getCourseRows} from "./tuitionRows";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/payment/CourseTuitionTable.css";

const COLUMNS = [
    'payments.student', 'dueTable.lessons', 'dueTable.currentStage', 'dueTable.stageStart', 'dueTable.stageEnd',
    'dueTable.paidStages', 'dueTable.toPay', 'dueTable.when', 'common.status'
];

// Table of one course: the current stage of each student, which stage has to be paid and by when
const CourseTuitionTable = ({course}) => {
    const {t} = useTranslation();

    if (course.students.length === 0) {
        return <p className="tuition-table-empty">{t('lessonDescriptor.noStudents')}</p>;
    }

    return (
        <div className="tuition-table">
            <table>
                <thead>
                <tr className="strong-text">
                    {COLUMNS.map(key => <th key={key}>{t(key)}</th>)}
                </tr>
                </thead>
                <tbody>
                {getCourseRows(course).map(row => <TuitionRow key={row.studentId} row={row}/>)}
                </tbody>
            </table>
        </div>
    );
};

export default CourseTuitionTable;
