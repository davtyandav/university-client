import React from 'react';
import PersonHeader from "../common/PersonHeader";
import DetailsCard from "../common/DetailsCard";
import StudentCourses from "./StudentCourses";
import Payment from "../payment/Payment";
import useTuitionProgress from "../../hooks/useTuitionProgress";
import BirthdayBanner from "../user/BirthdayBanner";
import {datePart} from "../../services/format";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/student/StudentInfo.css";

// Full card of a student in the admin panel
const StudentInfo = ({studentInfo}) => {
    const {t} = useTranslation();
    const {progress, paidStages} = useTuitionProgress(studentInfo?.user?.id);

    if (!studentInfo) return null;

    const details = [
        {label: t('common.dateOfBirth'), value: datePart(studentInfo.birthDate)},
        {label: `✉️ ${t('common.email')}`, value: studentInfo.user?.email, breakAll: true},
        {label: `📞 ${t('common.phone')}`, value: studentInfo.phone},
        {label: `📍 ${t('common.address')}`, value: studentInfo.address}
    ];

    return (
        <div className="student-info-card">
            <PersonHeader person={studentInfo} className="student-info-header"/>

            <BirthdayBanner birthDate={studentInfo.birthDate} name={studentInfo.user?.name}/>

            <div className="profile-grid">
                {/* Left column: personal info + payments */}
                <div className="profile-side">
                    <DetailsCard items={details}/>
                    <Payment userId={studentInfo.user?.id} student={studentInfo}
                             courses={studentInfo.mentorLessonPairs || []} readOnly/>
                </div>

                {/* Right column: courses */}
                <div className="profile-side student-info-courses">
                    <StudentCourses student={studentInfo} progress={progress} paidStages={paidStages}
                                    emptyText={t('info.noInfo')}/>
                </div>
            </div>
        </div>
    );
};

export default StudentInfo;
