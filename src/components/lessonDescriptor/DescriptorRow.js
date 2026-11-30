import React from 'react';
import {useTranslation} from "../../i18n/LanguageContext";
import {formatTime} from "../../services/utils";
import "../../styles/lessonDescriptor/DescriptorRow.css";

// One course in the list of a mentor's courses
const DescriptorRow = ({descriptor}) => {
    const {t, te} = useTranslation();
    const parity = descriptor.dayType === 'ODD_DAY' ? 'odd' : 'even';

    return (
        <div className="descriptor-row">
            <div className="descriptor-row-main">
                <h4 className="descriptor-row-title">{descriptor.title.toUpperCase()}</h4>
                <span className={`descriptor-row-days descriptor-row-days--${parity}`}>
                    {te('dayType', descriptor.dayType)}
                </span>
            </div>

            <div className="descriptor-row-side">
                <div className="descriptor-row-facts">
                    <p className="descriptor-row-students">
                        {t('descriptorsInfo.students')} <span
                        className="strong-text">{descriptor.studentResponses?.length || 0}</span>
                    </p>
                    <p className="descriptor-row-type">
                        {t('descriptorsInfo.type', {
                            type: te('lessonType', descriptor.type),
                            time: formatTime(descriptor.data) || '—'
                        })}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DescriptorRow;
