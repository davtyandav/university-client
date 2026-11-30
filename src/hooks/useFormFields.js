import {useCallback, useState} from "react";

// State of a form whose inputs have a "name": returns [values, handleChange, setValues]
const useFormFields = (initialValues) => {
    const [values, setValues] = useState(initialValues);

    const handleChange = useCallback((e) => {
        const {name, value} = e.target;
        setValues(prev => ({...prev, [name]: value}));
    }, []);

    return [values, handleChange, setValues];
};

export default useFormFields;
