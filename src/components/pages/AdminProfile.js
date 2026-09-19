import React from 'react';
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/pages/AdminProfile.css";

const AdminProfile = () => {
    const {t} = useTranslation();

    return (
        <div className="admin-profile">
            <h3 className="admin-profile-title">{t('adminProfile.title')}</h3>
            <p className="admin-profile-text">{t('adminProfile.text')}</p>
        </div>
    );
};

export default AdminProfile;
