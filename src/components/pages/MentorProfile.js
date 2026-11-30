import React, {useCallback, useEffect, useState} from 'react';
import {getMentorById, getMentorReportsApi} from '../../services/api';
import Modal from "../common/Modal";
import MentorForm from "../mentor/MentorForm";
import MentorDetails from "../mentor/MentorDetails";
import TeachingGroups from "../mentor/TeachingGroups";
import ReportList from "../reports/ReportList";
import SalaryModal from '../reports/SalaryModal';
import BirthdayBanner from '../user/BirthdayBanner';
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/pages/MentorProfile.css";

const MentorProfile = ({userId}) => {
    const {t} = useTranslation();
    const [mentorData, setMentorData] = useState(null);
    const [reports, setReports] = useState([]);
    const [error, setError] = useState(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isSalaryModalOpen, setIsSalaryModalOpen] = useState(false);

    const loadMentorData = useCallback(async () => {
        if (!userId) return;
        try {
            const mentor = await getMentorById(userId);
            setMentorData(mentor);
            setReports(await getMentorReportsApi(mentor.id));
        } catch (err) {
            console.error("Error loading the mentor profile:", err);
            setError('mentorProfile.loadError');
        }
    }, [userId]);

    useEffect(() => {
        loadMentorData();
    }, [loadMentorData]);

    if (error) return <div className="mentor-profile-error">{t(error)}</div>;
    if (!mentorData) return null;

    const closeEditModal = () => setIsEditModalOpen(false);

    return (
        <div className="mentor-profile-card">
            <BirthdayBanner birthDate={mentorData.birthDate} name={mentorData.user?.name}/>

            <div className="profile-grid">
                {/* Left column: personal info + reports */}
                <div className="profile-side">
                    <MentorDetails mentor={mentorData}>
                        <button className="btn-edit mentor-profile-edit" onClick={() => setIsEditModalOpen(true)}>
                            {t('mentorProfile.editProfile')}
                        </button>
                    </MentorDetails>

                    <div className="soft-card mentor-profile-reports">
                        <div className="mentor-profile-reports-header">
                            <h2 className="mentor-profile-reports-title">{t('mentorProfile.reportsTitle')}</h2>
                            <button className="btn-edit mentor-profile-salary" onClick={() => setIsSalaryModalOpen(true)}>
                                {t('mentorProfile.calcSalary')}
                            </button>
                        </div>
                        <ReportList reports={reports} variant="large" emptyText={t('mentorProfile.noReports')}/>
                    </div>
                </div>

                {/* Right column: teaching groups */}
                <div className="profile-main">
                    <TeachingGroups
                        descriptors={mentorData.lessonDescriptors}
                        emptyText={t('mentorProfile.noDescriptors')}
                        emptyClassName="empty-box"
                    />
                </div>
            </div>

            <Modal isOpen={isEditModalOpen} onClose={closeEditModal}>
                <MentorForm mentor={mentorData} onClose={closeEditModal}/>
            </Modal>

            <SalaryModal
                isOpen={isSalaryModalOpen}
                onClose={() => setIsSalaryModalOpen(false)}
                mentor={mentorData}
                isAdmin={false}
            />
        </div>
    );
};

export default MentorProfile;
