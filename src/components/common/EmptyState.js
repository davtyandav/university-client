import React from 'react';
import "../../styles/common/EmptyState.css";

// Dashed box shown instead of a list that has nothing in it
const EmptyState = ({text}) => (
    <div className="empty-state">
        <p className="empty-state-text">{text}</p>
    </div>
);

export default EmptyState;
