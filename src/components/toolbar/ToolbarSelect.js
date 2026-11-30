import React from 'react';

const ToolbarSelect = ({id, label, labelClassName, placeholder, value, onChange, children}) => (
    <div className="toolbar-field">
        <label htmlFor={id} className={labelClassName}>{label}</label>
        <select id={id} className="toolbar-select" value={value} onChange={(e) => onChange(e.target.value)}>
            <option value="">{placeholder}</option>
            {children}
        </select>
    </div>
);

export default ToolbarSelect;
