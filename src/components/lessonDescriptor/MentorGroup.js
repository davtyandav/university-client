import React from 'react';
import DescriptorRow from "./DescriptorRow";
import InitialsBadge from "../common/InitialsBadge";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/lessonDescriptor/MentorGroup.css";

// Courses of one mentor; mentor is null for the courses without a mentor
const MentorGroup = ({mentor, descriptors}) => {
    const {t} = useTranslation();

    return (
        <div className="panel-card">
            <div className="mentor-group-header">
                <div className="mentor-group-person">
                    <InitialsBadge person={mentor}/>
                    <div>
                        <h3 className="mentor-group-name">
                            {mentor ? `${mentor.name} ${mentor.lastName}` : t('descriptorsInfo.noMentor')}
                        </h3>
                        <p className="mentor-group-email">
                            {mentor ? mentor.email : t('descriptorsInfo.awaiting')}
                        </p>
                    </div>
                </div>

                <span className="mentor-group-count strong-text">
                    {t('descriptorsInfo.courses', {n: descriptors.length})}
                </span>
            </div>

            <div className="mentor-group-courses">
                {descriptors.map(descriptor => <DescriptorRow key={descriptor.id} descriptor={descriptor}/>)}
            </div>
        </div>
    );
};

export default MentorGroup;
