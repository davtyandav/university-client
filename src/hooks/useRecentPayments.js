import {useCallback, useEffect, useState} from 'react';
import {getUserPaymentHistory} from '../services/api';

const COUNT = 5;

// The latest payments of a student
const useRecentPayments = (userId) => {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(false);

    const refresh = useCallback(() => {
        if (!userId) return;
        setLoading(true);
        getUserPaymentHistory(userId, 0, COUNT)
            .then(page => setPayments(page?.content || []))
            .catch(err => {
                console.error("Error loading payment history:", err);
                setPayments([]);
            })
            .finally(() => setLoading(false));
    }, [userId]);

    useEffect(() => {
        refresh();
    }, [refresh]);

    return {payments, loading, refresh};
};

export default useRecentPayments;
