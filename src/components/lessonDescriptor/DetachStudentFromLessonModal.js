import React, {useEffect, useState} from 'react';
import {detachDescriptorFromStudents, getStudents} from '../../services/api';
import StudentChecklist from "./StudentChecklist";
import useSelection from "../../hooks/useSelection";
import {useTranslation} from "../../i18n/LanguageContext";
import {useNotification} from "../../notifications/NotificationContext";
import "../../styles/lessonDescriptor/DetachStudentFromLessonModal.css";

const DetachStudentFromLessonModal = ({descriptorId, onClose, onDetached}) => {
    const {t} = useTranslation();
    const notify = useNotification();

    const [students, setStudents] = useState([]);
    const [selected, toggle] = useSelection();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // only the students attached to the selected course
    useEffect(() => {
        getStudents()
            .then(data => setStudents(data.filter(student =>
                student.lessonDescriptors?.some(descriptor => descriptor.id === descriptorId))))
            .catch(error => console.error(error))
            .finally(() => setLoading(false));
    }, [descriptorId]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (selected.length === 0) {
            notify.error(t('attach.selectOne'));
            return;
        }
        if (!window.confirm(t('detach.confirm'))) return;

        setSaving(true);
        try {
            await detachDescriptorFromStudents(descriptorId, selected);
            onClose();
            onDetached?.();
        } catch (error) {
            console.error('Error detaching:', error);
            setSaving(false);
        }
    };

    let placeholder = null;
    if (loading) placeholder = t('detach.loading');
    else if (students.length === 0) placeholder = t('detach.noStudents');

    return (
        <StudentChecklist
            title={t('detach.title')}
            students={students}
            selected={selected}
            onToggle={toggle}
            onSubmit={handleSubmit}
            placeholder={placeholder}
        >
            <div className="btn-group">
                <button type="submit" disabled={saving || selected.length === 0} className="detach-submit">
                    {t('detach.submit')}
                </button>
                <button type="button" onClick={onClose} className="detach-cancel">
                    {t('common.cancel')}
                </button>
            </div>
        </StudentChecklist>
    );
};

export default DetachStudentFromLessonModal;
