import React, {useEffect, useState} from 'react';
import {getMe} from '../../services/api';
import StudentProfile from './StudentProfile';
import MentorProfile from './MentorProfile';
import AdminProfile from './AdminProfile';
import ProfileHeader from './ProfileHeader';
import Modal from "../common/Modal";
import ChangePasswordModal from "../user/ChangePasswordModal";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/pages/Profile.css";

const Profile = () => {
    const {t} = useTranslation();
    const [profileData, setProfileData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isEditPasswordModalOpen, setIsEditPasswordModalOpen] = useState(false);

    useEffect(() => {
        getMe()
            .then(setProfileData)
            .catch(err => console.error("Error loading the profile:", err))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="profile-message">{t('common.loading')}</div>;
    if (!profileData) return <div className="profile-message">{t('profile.pleaseLogin')}</div>;

    const {role, id} = profileData;
    const wide = role.includes('STUDENT') || role.includes('MENTOR'); // wide layout for student and mentor
    const closePasswordModal = () => setIsEditPasswordModalOpen(false);

    return (
        <div className={`profile-page ${wide ? 'profile-page--wide' : ''}`}>
            <div className="profile-card">
                <ProfileHeader user={profileData} wide={wide} onEditPassword={() => setIsEditPasswordModalOpen(true)}/>

                <div className="profile-content">
                    {role.includes('STUDENT') && <StudentProfile userId={id}/>}
                    {role.includes('MENTOR') && <MentorProfile userId={id}/>}
                    {role.includes('ADMIN') && <AdminProfile/>}
                </div>

                <Modal isOpen={isEditPasswordModalOpen} onClose={closePasswordModal}>
                    <ChangePasswordModal user={profileData} onClose={closePasswordModal} onSuccess={closePasswordModal}/>
                </Modal>
            </div>
        </div>
    );
};

export default Profile;
