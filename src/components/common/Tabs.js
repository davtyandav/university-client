import React from 'react';
import "../../styles/common/Tabs.css";

// Row of tab buttons. items: [{key, label}]; label may be any node.
const Tabs = ({items, activeKey, onSelect, className = ''}) => (
    <div role="tablist" className={`tabs ${className}`}>
        {items.map(({key, label}) => (
            <button
                key={key}
                type="button"
                role="tab"
                aria-selected={key === activeKey}
                onClick={() => onSelect(key)}
                className={`tab ${key === activeKey ? 'tab--active' : ''}`}
            >
                {label}
            </button>
        ))}
    </div>
);

export default Tabs;
