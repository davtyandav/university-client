import React from 'react';
import InfoTile from "../common/InfoTile";
import LessonGrid from "./LessonGrid";
import {useTranslation} from "../../i18n/LanguageContext";
import {getDeadlineKey, getStageDates, getStageLessonList, LESSONS_PER_STAGE} from "../../services/tuition";
import "../../styles/payment/StagePanel.css";

// Data of one stage: payment status, dates and lessons
const StagePanel = ({stage, countedDates, upcomingDates}) => {
    const {t, formatDate} = useTranslation();
    const {start, end} = getStageDates(stage.number, countedDates, upcomingDates);
    const lessons = getStageLessonList(stage.number, countedDates, upcomingDates);
    const held = lessons.filter(lesson => lesson.state === 'held').length;
    const dateText = ({date}) => date ? formatDate(date) : t('dueTable.noDate');

    return (
        <div role="tabpanel" className="stage-panel">
            <div className="stage-panel-header">
                <span className="strong-text">
                    {t('scale.stage', {stage: stage.number, from: stage.from, to: stage.to})}
                </span>
                <span className="strong-text">
                    {t('scale.progress', {done: held, total: LESSONS_PER_STAGE})}
                </span>
            </div>

            <div className={`stage-status stage-status--${stage.status}`}>
                {t(`scale.${stage.status}`, {when: t(getDeadlineKey(stage.deadline), {lesson: stage.deadline})})}
            </div>

            <div className="stage-dates">
                <InfoTile compact label={t('dueTable.stageStart')} value={dateText(start)}/>
                <InfoTile compact label={t('dueTable.stageEnd')} value={dateText(end)}/>
            </div>

            <LessonGrid lessons={lessons} lastLesson={stage.to}/>

            <p className="stage-hint">{t('scale.lastLessonHint')}</p>
        </div>
    );
};

export default StagePanel;
