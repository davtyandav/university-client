import {useEffect, useState} from "react";
import {getFileBlob} from "../services/api";

// Loads a user's photo (file id from user.photoFileId) as an object URL.
// The endpoint needs the auth header, so <img src> can't be used directly.
// Returns [photoUrl, setPhotoUrl]; photoUrl is null when the user has no photo.
export const useUserPhoto = (photoFileId) => {
    const [photoUrl, setPhotoUrl] = useState(null);

    useEffect(() => {
        if (!photoFileId) {
            setPhotoUrl(null);
            return;
        }
        let objectUrl = null;
        let cancelled = false;
        getFileBlob(photoFileId)
            .then(blob => {
                if (cancelled) return;
                objectUrl = URL.createObjectURL(blob);
                setPhotoUrl(objectUrl);
            })
            .catch(err => console.error("Failed to load photo:", err));
        return () => {
            cancelled = true;
            if (objectUrl) URL.revokeObjectURL(objectUrl);
        };
    }, [photoFileId]);

    return [photoUrl, setPhotoUrl];
};
