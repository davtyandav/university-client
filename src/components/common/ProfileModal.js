import React from 'react';
import Modal from "./Modal";

// Wide dialog for the card of a student or a mentor; open while "record" is set
const ProfileModal = ({record, onClose, children}) => (
    <Modal isOpen={!!record} onClose={onClose} width="min(1200px, 95vw)">
        {children}
    </Modal>
);

export default ProfileModal;
