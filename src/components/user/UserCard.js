import React, {useState} from "react";
import ChangeStatusForm from "./ChangeStatusForm";
import UserAvatar from "../common/UserAvatar";
import Modal from "../common/Modal";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/user/UserCard.css";

// Card of a student or mentor with the status buttons; a click on the card opens the person
const UserCard = ({user, onClick, onStatusChanged}) => {
    const {t, te} = useTranslation();
    const [pendingStatus, setPendingStatus] = useState(null);
    const status = user.status || 'DISABLE';
    const canArchive = ['STUDENT', 'MENTOR'].includes(user.role) && user.status !== 'ARCHIVE';

    // the buttons must not open the card
    const askStatus = (nextStatus) => (e) => {
        e.stopPropagation();
        setPendingStatus(nextStatus);
    };

    const handleUpdateSuccess = () => {
        user.status = pendingStatus;
        onStatusChanged?.(); // the list moves the card between its tab and the archive
    };

    const closeModal = (e) => {
        e?.stopPropagation();
        setPendingStatus(null);
    };

    return (
        <div className="card" onClick={() => onClick(user.id)}>
            <div className="card-avatar">
                <UserAvatar photoFileId={user.photoFileId} size={64}/>
            </div>

            <div className="card-info">
                <h3 className="card-name">{user.name} {user.lastName}</h3>
            </div>
            <div className="card-actions">
                {/* active -> inactive; inactive or archived -> active */}
                <button
                    onClick={askStatus(user.status === "ACTIVE" ? "DISABLE" : "ACTIVE")}
                    className={`card-status card-status--${status}`}
                >
                    {te('status', status)}
                </button>

                {canArchive && (
                    <button onClick={askStatus("ARCHIVE")} className="card-archive">
                        {t('changeStatus.toArchive')}
                    </button>
                )}
            </div>

            <Modal isOpen={!!pendingStatus} onClose={closeModal}>
                <ChangeStatusForm
                    user={user}
                    newStatus={pendingStatus}
                    onClose={closeModal}
                    onSuccess={handleUpdateSuccess}
                />
            </Modal>
        </div>
    );
};

export default UserCard;
