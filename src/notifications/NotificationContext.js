import React, {createContext, useCallback, useContext, useEffect, useMemo, useRef, useState} from "react";
import {useTranslation} from "../i18n/LanguageContext";
import NotificationContainer from "../components/common/NotificationContainer";
import {setNotifierHandler} from "./notifier";

const NotificationContext = createContext(null);

const DURATION = {success: 4000, error: 6000};
const MAX_VISIBLE = 5;

export const NotificationProvider = ({children}) => {
    const {t} = useTranslation();
    const [items, setItems] = useState([]);
    const nextId = useRef(1);

    const dismiss = useCallback((id) => {
        setItems(prev => prev.filter(item => item.id !== id));
    }, []);

    const notify = useCallback((type, message, params) => {
        const text = t(message, params);
        const id = nextId.current++;
        // the same message shown again replaces the old toast instead of stacking duplicates
        setItems(prev => [...prev.filter(i => !(i.type === type && i.message === text)), {id, type, message: text}]
            .slice(-MAX_VISIBLE));
        setTimeout(() => dismiss(id), DURATION[type] || DURATION.success);
    }, [t, dismiss]);

    useEffect(() => {
        setNotifierHandler(notify);
        return () => setNotifierHandler(null);
    }, [notify]);

    const value = useMemo(() => ({
        notify,
        success: (message) => notify("success", message),
        error: (message) => notify("error", message),
    }), [notify]);

    return (
        <NotificationContext.Provider value={value}>
            {children}
            <NotificationContainer items={items} onClose={dismiss}/>
        </NotificationContext.Provider>
    );
};

export const useNotification = () => {
    const ctx = useContext(NotificationContext);
    if (!ctx) throw new Error("useNotification must be used inside <NotificationProvider>");
    return ctx;
};
