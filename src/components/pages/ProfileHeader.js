import React from 'react';
import FileUploader from '../user/FileUploader';
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/pages/ProfileHeader.css";

// Photo, name, role and the password button of the signed in user
const ProfileHeader = ({user, wide, onEditPassword}) => {
    const {t, te} = useTranslation();
    const {id, name, lastName, email, role, photoFileId} = user;

    return (
        <div className={`profile-header ${wide ? 'profile-header--wide' : ''}`}>
            <FileUploader userId={id} photoFileId={photoFileId} size={wide ? 220 : 96}/>
            <div>
                <h1 className="profile-header-name">{name} {lastName}</h1>
                <span className="profile-header-role">{te('role', role.replace('ROLE_', ''))}</span>
                <p className="profile-header-email">{email}</p>
            </div>

            <button className="btn-edit profile-header-button" onClick={onEditPassword}>
                {t('profile.editPassword')}
            </button>
        </div>
    );
};

export default ProfileHeader;
