import React, {useState} from 'react';
import SearchInput from '../common/SearchInput';
import ProfileModal from "../common/ProfileModal";
import UserCardGrid from "./UserCardGrid";
import useUsersByRole from "../../hooks/useUsersByRole";
import useRecordDialog from "../../hooks/useRecordDialog";
import {matchesSearch} from "../../services/format";
import "../../styles/user/RoleUserList.css";

// Searchable list of the students or mentors; a card opens the full profile in a dialog.
// loadProfile(userId) loads it and renderProfile(profile) shows it. Archived users are in the Archive tab.
const RoleUserList = ({role, searchPlaceholder, emptyText, cardsClassName = '', loadProfile, renderProfile}) => {
    const [users, refilter] = useUsersByRole(role);
    const [searchTerm, setSearchTerm] = useState('');
    const profile = useRecordDialog(loadProfile);

    const shown = users.filter(user => user.status !== 'ARCHIVE' && matchesSearch(user, searchTerm));

    return (
        <div className="role-list">
            <div className="role-list-search">
                <SearchInput value={searchTerm} onChange={setSearchTerm} placeholder={searchPlaceholder}/>
            </div>

            <div className="role-list-panel">
                <UserCardGrid
                    users={shown}
                    emptyText={emptyText}
                    className={`card-list ${cardsClassName}`}
                    emptyClassName="list-empty"
                    onOpen={profile.open}
                    onStatusChanged={refilter}
                />
            </div>

            <ProfileModal record={profile.record} onClose={profile.close}>
                {profile.record && renderProfile(profile.record)}
            </ProfileModal>
        </div>
    );
};

export default RoleUserList;
