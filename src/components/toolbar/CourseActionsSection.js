import React from 'react';
import ToolbarSection from "./ToolbarSection";
import ToolbarButton from "./ToolbarButton";
import {useTranslation} from "../../i18n/LanguageContext";

// Buttons that work on the selected course. actions: [{label, color, onClick}]
const CourseActionsSection = ({title, actions, hasCourse}) => {
    const {t} = useTranslation();

    return (
        <ToolbarSection title={title}>
            {actions.map(({label, color, onClick}) => (
                <ToolbarButton key={label} color={color} onClick={onClick} disabled={!hasCourse}>
                    {label}
                </ToolbarButton>
            ))}
            {!hasCourse && <small className="toolbar-error">{t('toolbar.selectCourseFirst')}</small>}
        </ToolbarSection>
    );
};

export default CourseActionsSection;
