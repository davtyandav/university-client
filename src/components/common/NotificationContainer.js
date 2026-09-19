import React from "react";
import "../../styles/common/NotificationContainer.css";
import {useTranslation} from "../../i18n/LanguageContext";

// Toast stack in the top-right corner. The description is green for a successful action and red for an error.
const NotificationContainer = ({items, onClose}) => {
    const {t} = useTranslation();

    return (
        <div className="notification-stack" aria-live="polite">
            {items.map(item => (
                <div key={item.id} className={`notification notification-${item.type}`} role="status">
                    <span className="notification-icon">{item.type === "success" ? "✓" : "✕"}</span>
                    <p className="notification-description">{item.message}</p>
                    <button
                        type="button"
                        className="notification-close"
                        onClick={() => onClose(item.id)}
                        aria-label={t('notify.close')}
                    >
                        ✕
                    </button>
                </div>
            ))}
        </div>
    );
};

export default NotificationContainer;
