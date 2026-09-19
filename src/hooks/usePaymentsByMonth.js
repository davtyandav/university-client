import {useCallback, useEffect, useRef, useState} from 'react';
import {getAllPayments, getPaymentYears} from '../services/api';
import {useTranslation} from "../i18n/LanguageContext";

const PAGE_SIZE = 10;

// Payments of one month for the admin: the chosen year, month (0-11) and page, and the loaded list
const usePaymentsByMonth = () => {
    const {t} = useTranslation();
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [year, setYear] = useState(() => new Date().getFullYear());
    const [month, setMonth] = useState(() => new Date().getMonth());
    const [paymentYears, setPaymentYears] = useState([]);
    // only the answer to the latest request is shown when tabs are switched quickly
    const lastRequest = useRef(0);

    const years = [...new Set([new Date().getFullYear(), ...paymentYears])].sort((a, b) => b - a);

    const fetchPayments = useCallback(async () => {
        const request = ++lastRequest.current;
        setLoading(true);
        setError(null);

        try {
            const period = `${year}-${String(month + 1).padStart(2, '0')}`;
            const data = await getAllPayments(period, page, PAGE_SIZE);
            if (request !== lastRequest.current) return;

            setPayments(data.content || []);
            setTotalPages(data.totalPages || 0);
        } catch (err) {
            if (request !== lastRequest.current) return;
            console.error('Error fetching all payments:', err);
            setPayments([]);
            setTotalPages(0);
            setError(err.response?.data?.message || err.message || t('payments.loadFailed'));
        } finally {
            if (request === lastRequest.current) setLoading(false);
        }
    }, [year, month, page, t]);

    useEffect(() => {
        fetchPayments();
    }, [fetchPayments]);

    const fetchYears = useCallback(() => {
        getPaymentYears()
            .then(data => setPaymentYears(data || []))
            .catch(err => console.error('Error fetching payment years:', err));
    }, []);

    useEffect(() => {
        fetchYears();
    }, [fetchYears]);

    const selectYear = (value) => {
        setYear(value);
        setPage(0);
    };

    const selectMonth = (value) => {
        setMonth(value);
        setPage(0);
    };

    const refresh = () => {
        fetchYears();
        fetchPayments();
    };

    return {payments, loading, error, page, setPage, totalPages, year, years, month, selectYear, selectMonth, refresh};
};

export default usePaymentsByMonth;
