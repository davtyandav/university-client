import React, {useEffect} from 'react';
import {updateStudent} from '../../services/api';
import ProfileFields from "../common/ProfileFields";
import FormActions from "../common/FormActions";
import useFormFields from "../../hooks/useFormFields";
import {datePart} from "../../services/format";
import {useTranslation} from "../../i18n/LanguageContext";

const toForm = (student) => ({
    birthDate: datePart(student?.birthDate) || '',
    address: student?.address || '',
    phone: student?.phone || ''
});

const StudentEditModal = ({student, onClose}) => {
    const {t} = useTranslation();
    const [formData, handleChange, setFormData] = useFormFields(() => toForm(student));

    useEffect(() => {
        setFormData(toForm(student));
    }, [student, setFormData]);

    const handleSubmit = async () => {
        if (!student?.id) return;
        try {
            await updateStudent(student.id, {
                birthDate: formData.birthDate,
                address: formData.address.trim(),
                phone: formData.phone.trim()
            });
            onClose();
        } catch (error) {
            console.error("Error updating student:", error); // the error toast comes from the API layer
        }
    };

    return (
        <div className="form person-form">
            <h2 className="person-form-title">{t('studentEdit.title')}</h2>
            <ProfileFields values={formData} onChange={handleChange}/>
            <FormActions className="form-actions" onSubmit={handleSubmit} onCancel={onClose}/>
        </div>
    );
};

export default StudentEditModal;
