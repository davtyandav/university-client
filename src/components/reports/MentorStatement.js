import React from 'react';
import MentorReportsSection from './MentorReportsSection';
import InitialsBadge from "../common/InitialsBadge";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/reports/MentorStatement.css";

// A mentor with the saved salary statements
const MentorStatement = ({mentor}) => {
    const {t} = useTranslation();
    const {user} = mentor;

    return (
        <div className="panel-card mentor-statement">
            <div className="mentor-statement-header">
                <div className="mentor-statement-person">
                    <InitialsBadge person={user}/>
                    <div>
                        <h3 className="mentor-statement-name">{user.name} {user.lastName}</h3>
                        <p className="mentor-statement-email">{user.email}</p>
                    </div>
                </div>
            </div>

            <div className="mentor-statement-reports">
                <h4 className="mentor-statement-title">{t('salary.statements')}</h4>
                <MentorReportsSection mentorId={mentor.id}/>
            </div>
        </div>
    );
};

export default MentorStatement;
