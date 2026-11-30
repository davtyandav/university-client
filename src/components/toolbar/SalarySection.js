import React, {useEffect, useState} from 'react';
import ToolbarSection from "./ToolbarSection";
import ToolbarSelect from "./ToolbarSelect";
import ToolbarButton from "./ToolbarButton";
import SalaryModal from "../reports/SalaryModal";
import {getMentors} from '../../services/api';
import {fullName} from "../../services/format";
import {useTranslation} from "../../i18n/LanguageContext";

// Admin only: salary calculation for a chosen mentor
const SalarySection = () => {
    const {t} = useTranslation();
    const [mentors, setMentors] = useState([]);
    const [mentorId, setMentorId] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        getMentors()
            .then(setMentors)
            .catch(err => console.error("Failed to load mentors:", err));
    }, []);

    const mentor = mentors.find(m => Number(m.id) === Number(mentorId));

    return (
        <>
            <ToolbarSection title={t('toolbar.financial')}>
                <ToolbarSelect
                    id="mentor-salary-select"
                    label={t('toolbar.selectMentor')}
                    labelClassName="toolbar-label"
                    placeholder={t('toolbar.chooseMentor')}
                    value={mentorId}
                    onChange={setMentorId}
                >
                    {mentors.map(m => <option key={m.id} value={m.id}>{fullName(m.user)}</option>)}
                </ToolbarSelect>

                <ToolbarButton color="green" onClick={() => setIsModalOpen(true)} disabled={!mentorId}>
                    {t('toolbar.calcSalary')}
                </ToolbarButton>
            </ToolbarSection>

            {isModalOpen && mentor && (
                <SalaryModal isOpen onClose={() => setIsModalOpen(false)} mentor={mentor} isAdmin/>
            )}
        </>
    );
};

export default SalarySection;
