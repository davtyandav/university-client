import React from "react";
import BirthdayFrame from "./BirthdayFrame";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/user/BirthdaysTodayBanner.css";

const BirthdaysTodayBanner = ({users}) => {
    const {t, te} = useTranslation();

    if (!users || users.length === 0) return null;

    return (
        <BirthdayFrame className="birthdays-today" emoji="🎈🎁">
            <p className="birthday-title">{t('birthday.today')}</p>
            <div className="birthdays-today-list">
                {users.map(user => (
                    <span key={user.id} className="birthdays-today-person">
                        🥳 {user.name} {user.lastName}
                        <span className="birthdays-today-role">
                            {te('role', String(user.role || "").replace("ROLE_", ""))}
                        </span>
                    </span>
                ))}
            </div>
        </BirthdayFrame>
    );
};

export default BirthdaysTodayBanner;
