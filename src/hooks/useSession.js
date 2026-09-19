import {useCallback, useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import {ACCOUNT_NOT_ACTIVE_EVENT} from "../services/api";

const readSession = () => ({
    token: localStorage.getItem('token'),
    role: localStorage.getItem('role'),
    name: localStorage.getItem('userName') || "",
    lastName: localStorage.getItem('userLastName') || ""
});

// The signed in user, kept in localStorage and mirrored into state
const useSession = () => {
    const navigate = useNavigate();
    const [session, setSession] = useState(readSession);

    const refresh = useCallback(() => setSession(readSession()), []);

    const logout = useCallback(() => {
        const savedLang = localStorage.getItem('lang');
        localStorage.clear();
        if (savedLang) localStorage.setItem('lang', savedLang);
        setSession(readSession());
        navigate("/login");
    }, [navigate]);

    // the account was deactivated or archived while the user was signed in
    useEffect(() => {
        window.addEventListener(ACCOUNT_NOT_ACTIVE_EVENT, logout);
        return () => window.removeEventListener(ACCOUNT_NOT_ACTIVE_EVENT, logout);
    }, [logout]);

    return {...session, refresh, logout};
};

export default useSession;
