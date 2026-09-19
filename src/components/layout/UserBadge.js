import React from "react";
import {getInitials} from "../../services/format";
import "../../styles/layout/UserBadge.css";

const COLORS = ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#6366F1', '#8B5CF6', '#EC4899'];

// the same name always gets the same colour
const getColor = (seed) => {
    const charCodeSum = [...seed].reduce((sum, char) => sum + char.charCodeAt(0), 0);
    return COLORS[charCodeSum % COLORS.length];
};

// Round badge with the initials of the signed in user
const UserBadge = ({name, lastName}) => (
    <div className="avatar-badge" style={{'--avatar-bg': getColor(name + lastName)}}>
        {getInitials(name, lastName)}
    </div>
);

export default UserBadge;
