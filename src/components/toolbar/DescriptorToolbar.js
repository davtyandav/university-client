import React, {useState} from 'react';
import ToolbarSection from "./ToolbarSection";
import ToolbarButton from "./ToolbarButton";
import ToolbarSelect from "./ToolbarSelect";
import CourseOptions from "./CourseOptions";
import CourseActionsSection from "./CourseActionsSection";
import SalarySection from "./SalarySection";
import ToolbarModals from "./ToolbarModals";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/toolbar/DescriptorToolbar.css";

// Admin tools: courses, lesson descriptors, students, schedule and salaries
const DescriptorToolbar = ({descriptors, onRefresh}) => {
    const {t} = useTranslation();
    const [openModal, setOpenModal] = useState(null);
    const [selectedDescriptorId, setSelectedDescriptorId] = useState(null);
    const isAdmin = localStorage.getItem('role') === 'ADMIN';
    const hasCourse = !!selectedDescriptorId;
    const open = (name) => () => setOpenModal(name);

    return (
        <div className="toolbar-container">
            <h2 className="toolbar-title">{t('toolbar.title')}</h2>

            {isAdmin && (
                <ToolbarSection title={t('toolbar.courseDirectory')}>
                    <p className="toolbar-hint">{t('toolbar.courseDirectoryText')}</p>
                    <ToolbarButton onClick={open('course')}>{t('toolbar.createCourse')}</ToolbarButton>
                </ToolbarSection>
            )}

            <ToolbarSection>
                <ToolbarSelect
                    id="toolbar-select"
                    label={t('toolbar.selectCourse')}
                    labelClassName="section-title-admin"
                    placeholder={t('toolbar.chooseDescriptor')}
                    value={selectedDescriptorId || ""}
                    onChange={(value) => setSelectedDescriptorId(value ? Number(value) : null)}
                >
                    <CourseOptions descriptors={descriptors}/>
                </ToolbarSelect>

                <span className="toolbar-divider">|</span>

                <ToolbarButton color="green" onClick={open('descriptor')}>
                    {t('toolbar.addDescriptor')}
                </ToolbarButton>
            </ToolbarSection>

            <CourseActionsSection
                title={t('toolbar.studentsMgmt')}
                hasCourse={hasCourse}
                actions={[
                    {label: t('toolbar.attachStudents'), color: 'green', onClick: open('attach')},
                    {label: t('toolbar.detachStudents'), color: 'red', onClick: open('detach')}
                ]}
            />

            <CourseActionsSection
                title={t('toolbar.scheduleGen')}
                hasCourse={hasCourse}
                actions={[{label: t('toolbar.generateLessons'), color: 'green', onClick: open('generate')}]}
            />

            {isAdmin && <SalarySection/>}

            <ToolbarModals
                openModal={openModal}
                descriptorId={selectedDescriptorId}
                onClose={() => setOpenModal(null)}
                onRefresh={onRefresh}
            />
        </div>
    );
};

export default DescriptorToolbar;
