import React, {useEffect, useState} from 'react';
import {createMentor, getUsersByRole, updateMentor} from '../../services/api';
import ProfileFields from "../common/ProfileFields";
import FormActions from "../common/FormActions";
import FormField from "../common/FormField";
import useFormFields from "../../hooks/useFormFields";
import {datePart, fullName} from "../../services/format";
import {useTranslation} from "../../i18n/LanguageContext";
import {useNotification} from "../../notifications/NotificationContext";
import "../../styles/mentor/MentorForm.css";

const toForm = (mentor) => ({
    userId: mentor?.user?.id || mentor?.userId || '',
    birthDate: datePart(mentor?.birthDate) || '',
    address: mentor?.address || '',
    phone: mentor?.phone || ''
});

// Edits a mentor, or creates one from a user with the mentor role if "mentor" is not given
const MentorForm = ({mentor, onClose}) => {
    const {t} = useTranslation();
    const notify = useNotification();
    const [formData, handleChange, setFormData] = useFormFields(() => toForm(mentor));
    const [availableUsers, setAvailableUsers] = useState([]);

    useEffect(() => {
        if (mentor) return;
        getUsersByRole('MENTOR')
            .then(setAvailableUsers)
            .catch(error => console.error("Error fetching users:", error));
    }, [mentor]);

    useEffect(() => {
        setFormData(toForm(mentor));
    }, [mentor, setFormData]);

    const handleSubmit = async () => {
        if (!formData.userId || !formData.birthDate) {
            notify.error(t('mentorForm.fillAll'));
            return;
        }

        const requestData = {
            userId: parseInt(formData.userId),
            birthDate: formData.birthDate,
            address: formData.address.trim(),
            phone: formData.phone.trim()
        };

        try {
            if (mentor) {
                await updateMentor(mentor.id, requestData);
            } else {
                await createMentor(requestData);
            }
            onClose();
        } catch (error) {
            console.error("Error saving mentor:", error);
        }
    };

    return (
        <div className="form person-form">
            <h2 className="person-form-title">{mentor ? t('mentorForm.editTitle') : t('mentorForm.addTitle')}</h2>

            <FormField label={t('mentorForm.selectUser')} className="profile-field" labelClassName="profile-field-label">
                <select
                    name="userId"
                    value={formData.userId}
                    onChange={handleChange}
                    required
                    disabled={!!mentor}
                    className="text-input mentor-form-user"
                >
                    {mentor ? (
                        <option value={formData.userId}>{fullName(mentor.user)}</option>
                    ) : (
                        <>
                            <option value="">{t('mentorForm.chooseUser')}</option>
                            {availableUsers.map(u => <option key={u.id} value={u.id}>{fullName(u)}</option>)}
                        </>
                    )}
                </select>
            </FormField>

            <ProfileFields values={formData} onChange={handleChange}/>
            <FormActions className="form-actions" onSubmit={handleSubmit} onCancel={onClose}/>
        </div>
    );
};

export default MentorForm;
