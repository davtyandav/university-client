import React, {useCallback, useEffect, useState} from 'react';

import {getStudentByUserId} from '../../services/api';
import Modal from "../common/Modal";
import DetailsCard from "../common/DetailsCard";
import StudentEditModal from "../student/StudentEditModal";
import StudentCourses from "../student/StudentCourses";
import Payment from "../payment/Payment";
import useTuitionProgress from "../../hooks/useTuitionProgress";
import BirthdayBanner from "../user/BirthdayBanner";
import {datePart} from "../../services/format";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/pages/StudentProfile.css";

const StudentProfile = ({userId}) => {
    const {t} = useTranslation();
    const [studentData, setStudentData] = useState(null);
    const [loadingStudent, setLoadingStudent] = useState(true);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const {progress, paidStages, refresh: refreshTuition} = useTuitionProgress(userId);

    const fetchStudent = useCallback(() => {
        if (!userId) return;
        setLoadingStudent(true);
        getStudentByUserId(userId)
            .then(setStudentData)
            .catch(err => console.error("Error loading student profile:", err))
            .finally(() => setLoadingStudent(false));
    }, [userId]);

    useEffect(() => {
        fetchStudent();
    }, [fetchStudent]);

    if (loadingStudent) {
        return <div className="student-profile-loading">{t('studentProfile.loading')}</div>;
    }

    if (!studentData) {
        return <div className="student-profile-missing">{t('studentProfile.notFound')}</div>;
    }

    const details = [
        {label: t('common.dateOfBirth'), value: datePart(studentData.birthDate)},
        {label: `📞 ${t('common.phone')}`, value: studentData.phone},
        {label: `📍 ${t('common.address')}`, value: studentData.address}
    ];
    const closeEditModal = () => setIsEditModalOpen(false);

    return (
        <div className="student-profile">
            <BirthdayBanner birthDate={studentData.birthDate} name={studentData.user?.name}/>

            <div className="profile-grid">
                {/* Left column: personal info + payments */}
                <div className="student-profile-side">
                    <DetailsCard items={details} listClassName="student-profile-details strong-text">
                        <button className="btn-pay student-profile-edit" onClick={() => setIsEditModalOpen(true)}>
                            {t('studentProfile.editProfile')}
                        </button>
                    </DetailsCard>

                    <Payment userId={userId} student={studentData} courses={studentData.mentorLessonPairs || []}
                             progress={progress} paidStages={paidStages} onPaid={refreshTuition}/>
                </div>

                {/* Right column: courses */}
                <div className="student-profile-courses">
                    <StudentCourses student={studentData} progress={progress} paidStages={paidStages}
                                    emptyText={t('studentProfile.noInfo')} asStudent/>
                </div>
            </div>

            <Modal isOpen={isEditModalOpen} onClose={closeEditModal}>
                <StudentEditModal student={studentData} onClose={closeEditModal}/>
            </Modal>
        </div>
    );
};

export default StudentProfile;
