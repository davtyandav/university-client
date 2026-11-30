import React from 'react';
import DetailsCard from "../common/DetailsCard";
import {getAge} from "../../services/utils";
import {datePart} from "../../services/format";
import {useTranslation} from "../../i18n/LanguageContext";

// Personal details and course count of a mentor; showEmail adds the e-mail line
const MentorDetails = ({mentor, showEmail = false, children}) => {
    const {t} = useTranslation();
    const age = getAge(mentor.birthDate);
    const birthDate = datePart(mentor.birthDate);

    const items = [
        {
            label: t('common.dateOfBirth'),
            value: birthDate && `${birthDate}${age === null ? '' : ` (${t('common.age', {age})})`}`
        },
        showEmail && {label: `✉️ ${t('common.email')}`, value: mentor.user?.email, breakAll: true},
        {label: `📞 ${t('common.phone')}`, value: mentor.phone},
        {label: `📍 ${t('common.address')}`, value: mentor.address},
        {label: t('mentorProfile.activeCourses'), value: String(mentor.lessonDescriptors?.length || 0)}
    ].filter(Boolean);

    return <DetailsCard items={items}>{children}</DetailsCard>;
};

export default MentorDetails;
