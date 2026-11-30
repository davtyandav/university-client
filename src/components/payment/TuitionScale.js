import React, {useState} from 'react';
import StageTabs from "./StageTabs";
import StagePanel from "./StagePanel";
import {useTranslation} from "../../i18n/LanguageContext";
import {getScheduledLessons, getTuitionScale} from "../../services/tuition";
import "../../styles/payment/TuitionScale.css";

// Payment stages of one course as tabs.
// progress - lesson progress of the student on this course
const TuitionScale = ({progress, paidStages}) => {
    const {t} = useTranslation();
    // null until the user picks a tab: the current stage is shown
    const [selected, setSelected] = useState(null);
    const {countedLessonDates = [], upcomingLessonDates = []} = progress || {};
    const {currentStage, stages} = getTuitionScale(
        countedLessonDates.length, paidStages, getScheduledLessons(progress));

    if (stages.length === 0) {
        return <div className="tuition-scale tuition-scale--empty">{t('scale.noLessons')}</div>;
    }

    const stage = stages.find(s => s.number === selected) || stages[currentStage - 1];

    return (
        <div className="tuition-scale">
            <h4 className="section-label">{t('scale.title')}</h4>
            <StageTabs stages={stages} activeStage={stage.number} onSelect={setSelected}/>
            <StagePanel stage={stage} countedDates={countedLessonDates} upcomingDates={upcomingLessonDates}/>
        </div>
    );
};

export default TuitionScale;
