import React from 'react';
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/pages/Footer.css";

const QUICK_LINKS = ['nav.home', 'footer.programs', 'footer.admissions', 'footer.contact'];

export default function Footer() {
    const {t} = useTranslation();

    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-about">
                    <h2 className="footer-title">{t('footer.title')}</h2>
                    <p className="footer-text">
                        {t('footer.text')}
                    </p>
                </div>
                <div className="footer-quick">
                    <h2 className="footer-title">{t('footer.quickLinks')}</h2>
                    <ul className="footer-links">
                        {QUICK_LINKS.map(key => <li key={key}>{t(key)}</li>)}
                    </ul>
                </div>
                <div className="footer-contact">
                    <h2 className="footer-title">{t('footer.contact')}</h2>
                    <p className="footer-text">info@college.com | +374 00 000000</p>
                    <p className="footer-text">{t('footer.city')}</p>
                </div>
            </div>

            <div className="footer-bottom">
                {t('footer.rights', {year: new Date().getFullYear()})}
            </div>
        </footer>
    );
}
