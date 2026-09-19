import React, {useState} from "react";
import {useNavigate} from "react-router-dom";
import {login} from "../../services/api";
import AuthForm from "./AuthForm";
import useFormFields from "../../hooks/useFormFields";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/pages/Login.css";

// fields of the login answer that are kept in localStorage
const SESSION_KEYS = ['token', 'role', 'userName', 'userLastName'];

const Login = ({onLoginSuccess}) => {
    const {t} = useTranslation();
    const [credentials, handleChange] = useFormFields({email: "", password: ""});
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const res = await login(credentials);
            const data = res.data || res;

            if (data.token) {
                SESSION_KEYS.forEach(key => localStorage.setItem(key, data[key]));
                onLoginSuccess?.();
                navigate("/profile");
            }
        } catch (err) {
            console.error("Login error", err);
            const notActive = err.response?.data?.details?.[0]?.code === 'ACCOUNT_NOT_ACTIVE';
            setError(t(notActive ? 'login.notActive' : 'login.invalid'));
        }
    };

    return (
        <AuthForm
            className="login-page"
            title={t('login.title')}
            subtitle={t('login.subtitle')}
            onSubmit={handleSubmit}
            submitLabel={t('nav.login')}
            footer={<>{t('login.noAccount')} <a href="/register" className="auth-link">{t('login.signUp')}</a></>}
        >
            {error && <div className="login-error">{error}</div>}

            {['email', 'password'].map(field => (
                <input
                    key={field}
                    type={field}
                    name={field}
                    placeholder={t(`common.${field}`)}
                    value={credentials[field]}
                    onChange={handleChange}
                    required
                    className="text-input"
                />
            ))}
        </AuthForm>
    );
};

export default Login;
