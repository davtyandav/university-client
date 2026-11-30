import React from 'react';
import {getMentorById} from '../../services/api';
import RoleUserList from "../user/RoleUserList";
import MentorInfo from "./MentorInfo";
import {useTranslation} from "../../i18n/LanguageContext";

const MentorList = () => {
    const {t} = useTranslation();

    return (
        <RoleUserList
            role="MENTOR"
            searchPlaceholder={t('list.searchMentors')}
            emptyText={t('list.noMentors')}
            loadProfile={getMentorById}
            renderProfile={mentor => <MentorInfo mentorInfo={mentor}/>}
        />
    );
};

export default MentorList;
