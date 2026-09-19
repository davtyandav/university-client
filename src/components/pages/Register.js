import React, {useEffect, useState} from "react";
import {getRoles, register} from "../../services/api";
import Modal from "../common/Modal";
import AuthForm from "./AuthForm";
import useFormFields from "../../hooks/useFormFields";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/pages/Register.css";

const EMPTY_FORM = {name: "", lastName: "", email: "", password: "", role: ""};
const INPUTS = [
    {name: 'name', type: 'text', placeholder: 'register.firstName'},
    {name: 'lastName', type: 'text', placeholder: 'register.lastName'},
    {name: 'email', type: 'email', placeholder: 'common.email'},
    {name: 'password', type: 'password', placeholder: 'common.password'}
];

const Register = () => {
    const {t, te} = useTranslation();
    const [form, handleChange, setForm] = useFormFields(EMPTY_FORM);
    const [roles, setRoles] = useState([]);
    const [isSuccessOpen, setIsSuccessOpen] = useState(false);

    useEffect(() => {
        getRoles().then(setRoles).catch(error => console.error(error));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await register(form);
            setForm(EMPTY_FORM);
            setIsSuccessOpen(true);
        } catch (error) {
            console.error("Registration error:", error.response?.status); // the error toast comes from the API layer
        }
    };

    const closeSuccess = () => setIsSuccessOpen(false);

    return (
        <AuthForm
            className="register-page"
            title={t('register.title')}
            subtitle={t('register.subtitle')}
            onSubmit={handleSubmit}
            submitLabel={t('register.submit')}
            footer={<>{t('register.haveAccount')} <a href="/login" className="auth-link">{t('nav.login')}</a></>}
            extra={
                <Modal isOpen={isSuccessOpen} onClose={closeSuccess} width="380px">
                    <div className="register-success">
                        <div className="register-success-icon">✅</div>
                        <h3 className="register-success-title">{t('register.successTitle')}</h3>
                        <p className="register-success-text">{t('register.success')}</p>
                        <button className="auth-button" onClick={closeSuccess}>{t('common.ok')}</button>
                    </div>
                </Modal>
            }
        >
            {INPUTS.map(({name, type, placeholder}) => (
                <input
                    key={name}
                    type={type}
                    name={name}
                    placeholder={t(placeholder)}
                    value={form[name]}
                    onChange={handleChange}
                    required
                    className="text-input"
                />
            ))}

            <select name="role" value={form.role} onChange={handleChange} required className="text-input">
                <option value="" disabled>{t('register.selectRole')}</option>
                {roles.map((role) => (
                    <option key={role.id} value={role.label}>
                        {te('role', role.label) || role.value}
                    </option>
                ))}
            </select>
        </AuthForm>
    );
};

export default Register;
