import React, {useMemo} from 'react';
import MentorGroup from "./MentorGroup";
import EmptyState from "../common/EmptyState";
import {useTranslation} from "../../i18n/LanguageContext";

const groupByMentor = (descriptors) => {
    const groups = {};

    descriptors.forEach((descriptor) => {
        const mentor = descriptor.mentorResponse;
        const key = mentor ? mentor.id : 'no-mentor';
        groups[key] = groups[key] || {key, mentor: mentor ? mentor.user : null, items: []};
        groups[key].items.push(descriptor);
    });

    return Object.values(groups);
};

const LessonDescriptorsInfo = ({descriptors}) => {
    const {t} = useTranslation();
    const groups = useMemo(() => groupByMentor(descriptors), [descriptors]);

    if (descriptors.length === 0) {
        return <EmptyState text={t('descriptorsInfo.empty')}/>;
    }

    return (
        <div className="page-column">
            {groups.map(group => <MentorGroup key={group.key} mentor={group.mentor} descriptors={group.items}/>)}
        </div>
    );
};

export default LessonDescriptorsInfo;
