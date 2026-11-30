import React from 'react';

// color: "green" or "red"; without it the default green is used
const ToolbarButton = ({color, children, ...props}) => (
    <button type="button" className={`toolbar-button ${color ? `toolbar-button--${color}` : ''}`} {...props}>
        {children}
    </button>
);

export default ToolbarButton;
