import {useEffect, useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {getUsers} from '../services/api';

const DEBOUNCE_MS = 400;

// Page of users from the server; the page number and the search text are kept in the URL
const useUserSearch = () => {
    const [users, setUsers] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [searchParams, setSearchParams] = useSearchParams();

    const page = parseInt(searchParams.get('page')) || 1;
    const searchTerm = searchParams.get('search') || '';

    useEffect(() => {
        const delay = setTimeout(() => {
            getUsers(page, searchTerm)
                .then(response => {
                    setUsers(response.data || []);
                    setTotalPages(response.totalPages || 1);
                })
                .catch(err => console.error("Error loading users from server:", err));
        }, DEBOUNCE_MS);

        return () => clearTimeout(delay);
    }, [page, searchTerm]);

    const setSearchTerm = (value) => {
        const params = new URLSearchParams(searchParams);
        if (value) {
            params.set('search', value);
        } else {
            params.delete('search');
        }
        params.set('page', '1');
        setSearchParams(params);
    };

    const setPage = (value) => {
        const params = new URLSearchParams(searchParams);
        params.set('page', String(value));
        setSearchParams(params);
    };

    return {users, totalPages, page, searchTerm, setPage, setSearchTerm};
};

export default useUserSearch;
