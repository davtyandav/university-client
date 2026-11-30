import React from "react";
import "../../styles/common/LinkifiedText.css";

const URL_REGEX = /((?:https?:\/\/|www\.)[^\s<]+[^\s<.,;:!?)"'\]])/gi;

const LinkifiedText = ({text}) => {
    if (!text) return null;

    const parts = String(text).split(URL_REGEX);

    return (
        <>
            {parts.map((part, i) => {
                if (i % 2 === 1) {
                    const href = /^https?:\/\//i.test(part) ? part : `https://${part}`;
                    return (
                        <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="linkified-link">
                            {part}
                        </a>
                    );
                }
                return <React.Fragment key={i}>{part}</React.Fragment>;
            })}
        </>
    );
};

export default LinkifiedText;
