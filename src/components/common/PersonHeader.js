import React from 'react';
import FileUploader from '../user/FileUploader';
import {getAge} from "../../services/utils";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/common/PersonHeader.css";

// Photo, name and age at the top of a student or mentor card
const PersonHeader = ({person, className = ''}) => {
    const {t} = useTranslation();
    const age = getAge(person.birthDate);

    return (
        <div className={`person-header ${className}`}>
            <FileUploader userId={person.user?.id} photoFileId={person.user?.photoFileId}/>
            <div className="person-header-info">
                <h2 className="person-header-name">{person.user?.name} {person.user?.lastName}</h2>
                <p className="person-header-age">
                    {age === null ? t('common.dobNotSpecified') : t('common.age', {age})}
                </p>
            </div>
        </div>
    );
};

export default PersonHeader;
