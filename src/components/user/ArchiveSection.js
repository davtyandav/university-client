import React from 'react';
import UserCardGrid from "./UserCardGrid";
import "../../styles/user/ArchiveSection.css";

// Archived users of one role
const ArchiveSection = ({title, users, emptyText, onOpen, onStatusChanged}) => (
    <div className="archive-section">
        <h2 className="archive-title">{title} ({users.length})</h2>
        <UserCardGrid
            users={users}
            emptyText={emptyText}
            className="archive-cards"
            emptyClassName="list-empty"
            onOpen={onOpen}
            onStatusChanged={onStatusChanged}
        />
    </div>
);

export default ArchiveSection;
