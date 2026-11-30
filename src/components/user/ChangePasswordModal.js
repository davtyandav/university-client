import React, {useState} from 'react';
import {updateUserPassword} from "../../services/api";
import FormField from "../common/FormField";
import FormActions from "../common/FormActions";
import useFormFields from "../../hooks/useFormFields";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/user/ChangePasswordModal.css";

const MIN_LENGTH = 6;

// the translation key of the first problem of the form, or null
const findProblem = ({oldPassword, newPassword, confirmPassword}) => {
    if (!oldPassword) return 'password.enterOld';
    if (newPassword.length < MIN_LENGTH) return 'password.min';
    if (newPassword !== confirmPassword) return 'password.mismatch';
    if (oldPassword === newPassword) return 'password.same';
    return null;
};

const ChangePasswordModal = ({user, onClose, onSuccess}) => {
    const {t} = useTranslation();
    const [formData, handleFieldChange] = useFormFields({oldPassword: '', newPassword: '', confirmPassword: ''});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        handleFieldChange(e);
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const problem = findProblem(formData);
        if (problem) {
            setError(t(problem));
            return;
        }

        setLoading(true);
        try {
            const {oldPassword, newPassword} = formData;
            await updateUserPassword(user.id, {oldPassword, newPassword});
            onSuccess();
            onClose();
        } catch (err) {
            setError(err.response?.data?.message || t('password.error'));
        } finally {
            setLoading(false);
        }
    };

    const passwordField = (name, label, placeholder = "••••••••") => ({name, label, placeholder});
    const fields = [
        passwordField('oldPassword', t('password.current')),
        passwordField('newPassword', t('password.new'), t('password.atLeast')),
        passwordField('confirmPassword', t('password.confirm'))
    ];

    return (
        <div className="form password-form">
            <h2 className="password-title">{t('password.title')}</h2>
            <p className="password-subtitle">{t('password.changeFor', {name: user.name})}</p>

            <form onSubmit={handleSubmit} className="password-fields">
                {fields.map((field, index) => (
                    <React.Fragment key={field.name}>
                        {/* the line separates the current password from the new one */}
                        {index === 1 && <hr className="password-divider"/>}
                        <FormField
                            {...field}
                            type="password"
                            value={formData[field.name]}
                            onChange={handleChange}
                            labelClassName="password-label"
                            className="password-field"
                            required
                        />
                    </React.Fragment>
                ))}

                {error && (
                    <div className="password-error">
                        <p>{error}</p>
                    </div>
                )}

                <FormActions
                    className="password-actions"
                    saveClassName="strong-text"
                    submitLabel={loading ? t('password.saving') : t('password.update')}
                    onCancel={onClose}
                    disabled={loading}
                />
            </form>
        </div>
    );
};

export default ChangePasswordModal;
