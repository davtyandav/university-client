import React from 'react';
import {useTranslation} from "../../i18n/LanguageContext";
import {LESSON_DURATIONS} from "../../services/utils";
import {fullName} from "../../services/format";

// Type, days, date, time, duration and mentor of a new lesson descriptor
const LessonDescriptionFields = ({values, onChange, mentors}) => {
    const {t, te} = useTranslation();
    const inputProps = (name) => ({name, value: values[name], onChange, className: 'input-field'});
    const options = (list, label) => list.map(value => <option key={value} value={value}>{label(value)}</option>);

    return (
        <>
            <label>{t('descModal.type')}</label>
            <select {...inputProps('type')}>
                {options(['GROUP', 'SINGLE'], value => te('lessonType', value))}
            </select>

            <label>{t('descModal.dayType')}</label>
            <select {...inputProps('lessonDayType')}>
                {options(['ODD_DAY', 'EVEN_DAY'], value => te('dayType', value))}
            </select>

            <label>{t('common.date')}</label>
            <input type="date" {...inputProps('startDate')} required/>

            <label>{t('descModal.time')}</label>
            <input type="time" {...inputProps('lessonTime')} required/>

            <label>{t('descModal.duration')}</label>
            <select {...inputProps('durationMinutes')}>
                {options(LESSON_DURATIONS, minutes => t(`duration.${minutes}`))}
            </select>

            <label>{t('common.mentor')}</label>
            <select {...inputProps('mentorId')} required>
                <option value="">{t('descModal.selectMentor')}</option>
                {mentors.map(m => <option key={m.id} value={m.id}>{fullName(m.user)}</option>)}
            </select>
        </>
    );
};

export default LessonDescriptionFields;
