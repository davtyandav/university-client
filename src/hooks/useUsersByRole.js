import {useCallback, useEffect, useState} from "react";
import {getUsersByRole} from "../services/api";

// Users with the given role. "refilter" is called after a card changed a user's status:
// a new array makes the lists filter again.
const useUsersByRole = (role) => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        getUsersByRole(role).then(setUsers).catch(error => console.error(error));
    }, [role]);

    const refilter = useCallback(() => setUsers(prev => [...prev]), []);

    return [users, refilter];
};

export default useUsersByRole;
