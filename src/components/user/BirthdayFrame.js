import React from "react";
import "../../styles/user/BirthdayFrame.css";

// Festive box shared by the birthday banners
const BirthdayFrame = ({className, emoji, children}) => (
    <div className={`birthday-frame ${className}`}>
        <span className="birthday-cake" aria-hidden="true">🎂</span>
        <div className="birthday-body">{children}</div>
        <span className="birthday-emoji" aria-hidden="true">{emoji}</span>
    </div>
);

export default BirthdayFrame;
