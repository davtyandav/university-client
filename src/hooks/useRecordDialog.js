import {useCallback, useState} from "react";

// Loads a record by id to show it in a dialog: the dialog is open while "record" is set.
const useRecordDialog = (loadById) => {
    const [record, setRecord] = useState(null);

    const open = useCallback((id) => {
        loadById(id).then(setRecord).catch(error => console.error(error));
    }, [loadById]);

    const close = useCallback(() => setRecord(null), []);

    return {record, open, close};
};

export default useRecordDialog;
