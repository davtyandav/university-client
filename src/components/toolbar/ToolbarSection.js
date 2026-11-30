import React from 'react';

// White box of the toolbar with a title and a row of controls
const ToolbarSection = ({title, children}) => (
    <div className="toolbar-section">
        {title && <h3 className="section-title-admin">{title}</h3>}
        <div className="flex-container">{children}</div>
    </div>
);

export default ToolbarSection;
