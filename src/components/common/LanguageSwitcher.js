import React from "react";
import {LANGUAGES, useTranslation} from "../../i18n/LanguageContext";
import "../../styles/common/LanguageSwitcher.css";

// EN | RU | HY switch for the header
const LanguageSwitcher = () => {
    const {lang, setLang} = useTranslation();

    return (
        <div className="language-switcher" role="group" aria-label="Language">
            {LANGUAGES.map(l => (
                <button
                    key={l.code}
                    type="button"
                    title={l.name}
                    onClick={() => setLang(l.code)}
                    className={`language-button ${lang === l.code ? "language-button--active" : ""}`}
                >
                    {l.label}
                </button>
            ))}
        </div>
    );
};

export default LanguageSwitcher;
