import React, {useEffect, useState} from 'react';
import {assignDescriptorToStudents, getStudents} from '../../services/api';
import StudentChecklist from "./StudentChecklist";
import FormActions from "../common/FormActions";
import useSelection from "../../hooks/useSelection";
import {useTranslation} from "../../i18n/LanguageContext";
import {useNotification} from "../../notifications/NotificationContext";

const AttacheStudentInLessonModal = ({descriptorId, onClose}) => {
    const {t} = useTranslation();
    const notify = useNotification();

    const [students, setStudents] = useState([]);
    const [selected, toggle] = useSelection();

    useEffect(() => {
        getStudents()
            // inactive and archived students cannot be attached to a course
            .then(data => setStudents(data.filter(s => !['DISABLE', 'ARCHIVE'].includes(s.user?.status))))
            .catch(error => console.error(error));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (selected.length === 0) {
            notify.error(t('attach.selectOne'));
            return;
        }
        try {
            await assignDescriptorToStudents(descriptorId, selected);
            onClose();
        } catch (error) {
            console.error('Error saving:', error);
        }
    };

    return (
        <StudentChecklist
            title={t('attach.title')}
            students={students}
            selected={selected}
            onToggle={toggle}
            onSubmit={handleSubmit}
        >
            <FormActions onCancel={onClose}/>
        </StudentChecklist>
    );
};

export default AttacheStudentInLessonModal;
