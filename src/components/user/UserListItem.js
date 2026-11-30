import React from 'react';
import UserAvatar from '../common/UserAvatar';
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/user/UserListItem.css";

const UserListItem = ({user}) => {
    const {t, te} = useTranslation();

    return (
        <div className="user-item">
            <UserAvatar photoFileId={user.photoFileId} size={130}/>
            <div className="user-item-info">
                <div className="user-item-name strong-text">{user.name} {user.lastName}</div>
                <div className="user-item-email">{t('common.email')} : {user.email} </div>
                <div className="user-item-role">{t('list.role')} : {te('role', user.role)} </div>
            </div>
        </div>
    );
};

export default UserListItem;
