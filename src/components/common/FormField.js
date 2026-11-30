import React from 'react';

// Label with an input below it. Extra props go to the <input>; pass children to use another control.
const FormField = ({label, className, labelClassName, children, ...inputProps}) => (
    <div className={className}>
        <label className={labelClassName}>{label}</label>
        {children || <input {...inputProps}/>}
    </div>
);

export default FormField;
