import React from "react";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/lesson/AssignmentList.css";

// Wrapper with the title and the task counter; the task cards (AssignmentItem) are passed as children.
const AssignmentList = ({count, children}) => {
    const {t} = useTranslation();

    return (
        <div className="assignment-list">
            <div className="assignment-list-header">
                <h3 className="assignment-list-title">
                    {t('tasks.title')}
                    <span className="assignment-count-badge">{count}</span>
                </h3>
            </div>

            <div className="assignment-items">{children}</div>
        </div>
    );
};

export default AssignmentList;
