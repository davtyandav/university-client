import React from 'react';
import UserCard from "./UserCard";

// Grid of user cards, or a text if there is nobody
const UserCardGrid = ({users, emptyText, className, emptyClassName, onOpen, onStatusChanged}) => (
    users.length > 0 ? (
        <div className={className}>
            {users.map(user => (
                <UserCard key={user.id} user={user} onClick={onOpen} onStatusChanged={onStatusChanged}/>
            ))}
        </div>
    ) : (
        <div className={emptyClassName}>{emptyText}</div>
    )
);

export default UserCardGrid;
