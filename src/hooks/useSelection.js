import {useCallback, useState} from "react";

// A set of picked values (checkboxes): returns [selected, toggle]
const useSelection = () => {
    const [selected, setSelected] = useState([]);

    const toggle = useCallback((value) => {
        setSelected(prev => prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]);
    }, []);

    return [selected, toggle];
};

export default useSelection;
