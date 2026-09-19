import React, {createContext, useCallback, useContext, useEffect, useMemo, useState} from "react";
import en from "./translations/en";
import ru from "./translations/ru";
import hy from "./translations/hy";

export const LANGUAGES = [
    {code: "en", label: "EN", name: "English", locale: "en-US"},
    {code: "ru", label: "RU", name: "Русский", locale: "ru-RU"},
    {code: "hy", label: "ARM", name: "Հայերեն", locale: "hy-AM"},
];

const DICTIONARIES = {en, ru, hy};
const STORAGE_KEY = "lang";

const getInitialLanguage = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved && DICTIONARIES[saved]) return saved;
    } catch (e) {
        // localStorage may be unavailable
    }
    return "en";
};

const LanguageContext = createContext(null);

export const LanguageProvider = ({children}) => {
    const [lang, setLangState] = useState(getInitialLanguage);

    const setLang = useCallback((code) => {
        if (!DICTIONARIES[code]) return;
        setLangState(code);
        try {
            // note: App's logout does localStorage.clear(), so the language is simply re-read from state
            localStorage.setItem(STORAGE_KEY, code);
        } catch (e) {
            // ignore
        }
    }, []);

    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    const locale = LANGUAGES.find(l => l.code === lang)?.locale || "en-US";

    // t("key", {name: "Anna"}) -> translated string, {{name}} placeholders are replaced.
    // Falls back to English, then to the key itself.
    const t = useCallback((key, params) => {
        let text = DICTIONARIES[lang][key] ?? DICTIONARIES.en[key] ?? key;
        if (params) {
            Object.keys(params).forEach(p => {
                text = text.split(`{{${p}}}`).join(params[p]);
            });
        }
        return text;
    }, [lang]);

    // Enum values coming from the backend (ROLE, STATUS, ODD_DAY...) -> translated label, or the raw value
    const te = useCallback((prefix, value) => {
        if (value === null || value === undefined || value === "") return "";
        const key = `${prefix}.${value}`;
        return DICTIONARIES[lang][key] ?? DICTIONARIES.en[key] ?? value;
    }, [lang]);

    const formatDate = useCallback((value, options) => {
        if (!value) return "";
        const date = new Date(value);
        if (isNaN(date.getTime())) return "";
        return date.toLocaleDateString(locale, options);
    }, [locale]);

    const value = useMemo(
        () => ({lang, setLang, locale, t, te, formatDate}),
        [lang, setLang, locale, t, te, formatDate]
    );

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useTranslation = () => {
    const ctx = useContext(LanguageContext);
    if (!ctx) throw new Error("useTranslation must be used inside <LanguageProvider>");
    return ctx;
};
