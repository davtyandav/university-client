import React from 'react';
import {getInitials} from "../../services/format";
import "../../styles/common/InitialsBadge.css";

// Square badge with the initials of a person, "?" if there is nobody
const InitialsBadge = ({person}) => (
    <div className={`initials-badge ${person ? '' : 'initials-badge--empty'}`}>
        {person ? getInitials(person.name, person.lastName) : '?'}
    </div>
);

export default InitialsBadge;
