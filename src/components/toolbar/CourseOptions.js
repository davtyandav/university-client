import React from 'react';
import {useTranslation} from "../../i18n/LanguageContext";
import {formatTime, formatTimeRange} from "../../services/utils";

// "[Odd days, 18:00–19:00] Group: Java — Anna Petrova" for every course
const CourseOptions = ({descriptors}) => {
    const {te} = useTranslation();

    return descriptors.map(d => (
        <option key={d.id} value={d.id}>
            [{te('dayType', d.dayType)}{formatTime(d.data) && `, ${formatTimeRange(d.data, d.durationMinutes)}`}] {te('lessonType', d.type)}: {d.title}
            {d.mentorResponse?.user && ` — ${d.mentorResponse.user.name} ${d.mentorResponse.user.lastName}`}
        </option>
    ));
};

export default CourseOptions;
