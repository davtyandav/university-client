import React, {useEffect, useState} from 'react';
import {getBirthdaysToday} from '../../services/api';
import SearchInput from '../common/SearchInput';
import Pagination from '../common/Pagination';
import BirthdaysTodayBanner from './BirthdaysTodayBanner';
import UserListItem from './UserListItem';
import useUserSearch from '../../hooks/useUserSearch';
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/user/UserList.css";

const UserList = () => {
    const {t} = useTranslation();
    const {users, totalPages, page, searchTerm, setPage, setSearchTerm} = useUserSearch();
    const [birthdayUsers, setBirthdayUsers] = useState([]);

    // Everyone whose birthday is today (loaded once, independent of paging/search)
    useEffect(() => {
        getBirthdaysToday()
            .then(setBirthdayUsers)
            .catch(err => console.error("Error loading birthdays:", err));
    }, []);

    return (
        <div className="user-list-page">
            <div className="user-list-scroll">
                <BirthdaysTodayBanner users={birthdayUsers}/>

                <div className="user-list-search">
                    <SearchInput value={searchTerm} onChange={setSearchTerm} placeholder={t('list.searchUsers')}/>
                </div>

                <div className="user-list-panel">
                    {/* Two rows of cards share the free height; pagination below stays pinned above the footer */}
                    <div className="card-list user-list-grid">
                        {users.length > 0 ? (
                            users.map(user => <UserListItem key={user.id} user={user}/>)
                        ) : (
                            <div className="user-list-empty">{t('list.noUsers')}</div>
                        )}
                    </div>
                </div>
            </div>

            {/* Pagination stays pinned at the bottom, outside the scrolling area */}
            <div className="user-list-pagination">
                <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage}/>
            </div>
        </div>
    );
};

export default UserList;
