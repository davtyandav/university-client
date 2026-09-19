import React from "react";
import {createPortal} from "react-dom";
import "../../styles/common/Modal.css";

const Modal = ({isOpen, onClose, children, width = "400px"}) => {
    if (!isOpen) return null;

    // Rendered into document.body so a parent that creates its own stacking context (sticky, transform, ...)
    // can never put page elements such as the footer on top of the modal.
    return createPortal(
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-panel" style={{'--modal-width': width}} onClick={(e) => e.stopPropagation()}>
                <button onClick={onClose} className="modal-close">✕</button>
                <div className="modal-body">{children}</div>
            </div>
        </div>,
        document.body
    );
};

export default Modal;
