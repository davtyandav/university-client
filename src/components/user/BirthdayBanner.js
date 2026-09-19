import React from "react";
import BirthdayFrame from "./BirthdayFrame";
import {isBirthDate} from "../../services/utils";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/user/BirthdayBanner.css";

const BirthdayBanner = ({birthDate, name}) => {
    const {t} = useTranslation();

    if (!isBirthDate(birthDate)) return null;

    return (
        <BirthdayFrame className="birthday-banner" emoji="🥳">
            <p className="birthday-title">{t('birthday.happy', {name: name ? `, ${name}` : ""})}</p>
            <p className="birthday-wish">{t('birthday.wish')}</p>
        </BirthdayFrame>
    );
};

export default BirthdayBanner;
