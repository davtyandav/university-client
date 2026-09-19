import React from 'react';
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/common/DetailsCard.css";

// Card with personal details. items: [{label, value, breakAll}]; children are shown under the list.
const DetailsCard = ({items, listClassName = '', children}) => {
    const {t} = useTranslation();

    return (
        <div className="soft-card">
            <div className={`details-list ${listClassName}`}>
                {items.map(({label, value, breakAll}) => (
                    <div key={label}>
                        <h3 className="details-label">{label}</h3>
                        <p className={`details-value ${breakAll ? 'details-value--break' : ''} strong-text`}>
                            {value || t('common.notSpecified')}
                        </p>
                    </div>
                ))}
            </div>
            {children}
        </div>
    );
};

export default DetailsCard;
