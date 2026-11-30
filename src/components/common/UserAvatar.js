import React from "react";
import defaultAvatar from "../../assets/user.png";
import {useUserPhoto} from "../../hooks/useUserPhoto";
import "../../styles/common/UserAvatar.css";

// Read-only round avatar: the user's photo, or the default picture if there is none.
const UserAvatar = ({photoFileId, size = 40}) => {
    const [photoUrl] = useUserPhoto(photoFileId);

    return (
        <img
            src={photoUrl || defaultAvatar}
            alt="avatar"
            style={{'--avatar-size': `${size}px`}}
            className="user-avatar"
        />
    );
};

export default UserAvatar;
