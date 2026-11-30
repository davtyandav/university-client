import React from 'react';
import PersonHeader from "../common/PersonHeader";
import MentorDetails from "./MentorDetails";
import TeachingGroups from "./TeachingGroups";
import MentorReportsSection from "../reports/MentorReportsSection";
import BirthdayBanner from "../user/BirthdayBanner";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/mentor/MentorInfo.css";

// Full card of a mentor in the admin panel
const MentorInfo = ({mentorInfo}) => {
    const {t} = useTranslation();

    if (!mentorInfo) return null;

    return (
        <div className="mentor-info-card">
            <PersonHeader person={mentorInfo}/>

            <BirthdayBanner birthDate={mentorInfo.birthDate} name={mentorInfo.user?.name}/>

            <div className="profile-grid">
                {/* Left column: personal info + reports */}
                <div className="profile-side">
                    <MentorDetails mentor={mentorInfo} showEmail/>

                    <div className="soft-card mentor-info-reports">
                        <h2 className="mentor-info-reports-title">{t('mentorProfile.reportsTitle')}</h2>
                        <MentorReportsSection mentorId={mentorInfo.id} canDelete={false}/>
                    </div>
                </div>

                {/* Right column: teaching groups */}
                <div className="profile-main">
                    {/* the column starts level with the left one */}
                    <TeachingGroups
                        descriptors={mentorInfo.lessonDescriptors}
                        emptyText={t('info.noDescriptors')}
                        emptyClassName="mentor-info-empty"
                        className="mentor-info-groups"
                    />
                </div>
            </div>
        </div>
    );
};

export default MentorInfo;
