import React from "react";
import "../../styles/pages/AuthForm.css";

// Centered card of the login and registration pages. "extra" is rendered after the form (dialogs).
const AuthForm = ({className, title, subtitle, onSubmit, submitLabel, footer, extra, children}) => (
    <div className={`auth-page ${className}`}>
        <form onSubmit={onSubmit} className="auth-form">
            <h2 className="auth-title">{title}</h2>
            <p className="auth-subtitle">{subtitle}</p>
            {children}
            <button type="submit" className="auth-button">{submitLabel}</button>
            <p className="auth-footer">{footer}</p>
        </form>
        {extra}
    </div>
);

export default AuthForm;
