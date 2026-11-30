import React from "react";
import {NavLink} from "react-router-dom";
import LanguageSwitcher from "../common/LanguageSwitcher";
import UserBadge from "./UserBadge";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/layout/Header.css";

// Fixed top bar: logo, navigation, language and the signed in user
const Header = ({isLoggedIn, isAdmin, name, lastName, onLogout}) => {
    const {t} = useTranslation();

    return (
        <header>
            <div className="header-side">
                <div className="logo">
                    <img src="/logo.png" alt="Logo"/>
                </div>
                <nav>
                    <NavLink to="/">{t('nav.home')}</NavLink>
                    {isAdmin && <NavLink to="/admin">{t('nav.adminPanel')}</NavLink>}
                    <NavLink to="/users">{t('nav.usersList')}</NavLink>
                </nav>
            </div>

            <div className="header-side">
                <LanguageSwitcher/>
                {isLoggedIn ? (
                    <>
                        {isAdmin && (
                            <NavLink to="/register" className="register-nav-link">{t('nav.registerUser')}</NavLink>
                        )}
                        <NavLink to="/profile">
                            <UserBadge name={name} lastName={lastName}/>
                        </NavLink>
                        <button onClick={onLogout}>{t('nav.logout')}</button>
                    </>
                ) : (
                    <NavLink to="/login">{t('nav.login')}</NavLink>
                )}
            </div>
        </header>
    );
};

export default Header;
