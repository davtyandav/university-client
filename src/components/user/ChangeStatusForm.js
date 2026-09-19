import React from 'react';
import {updateUserStatus} from '../../services/api';
import FormActions from "../common/FormActions";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/user/ChangeStatusForm.css";

const ChangeStatusForm = ({user, newStatus, onClose, onSuccess}) => {
    const {t, te} = useTranslation();

    const handleSubmit = async () => {
        try {
            await updateUserStatus(user.id, {status: newStatus});
            onSuccess();
            onClose();
        } catch (error) {
            console.error("Error saving status:", error);
        }
    };

    return (
        <div className="form status-form">
            <h2 className="status-title">{t('changeStatus.title')}</h2>
            <p>
                <b>{t('changeStatus.text', {name: user.name})}</b>
                <span className={`status-value status-value--${newStatus}`}>
                    {" "}{te('status', newStatus)}
                </span>?
            </p>

            {user.role === 'STUDENT' && newStatus !== 'ACTIVE' && (
                <p className="status-warning">{t('changeStatus.studentWarning')}</p>
            )}

            <FormActions
                className="form-actions"
                submitLabel={t('common.ok')}
                onSubmit={handleSubmit}
                onCancel={onClose}
            />
        </div>
    );
};

export default ChangeStatusForm;
