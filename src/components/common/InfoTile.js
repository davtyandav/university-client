import React from 'react';
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/common/InfoTile.css";

// Small tile with a caption and a value; "compact" is the tighter variant
const InfoTile = ({label, value, compact = false}) => {
    const {t} = useTranslation();

    return (
        <div className={`info-tile ${compact ? 'info-tile--compact' : ''}`}>
            <div className="info-tile-label">{label}</div>
            <div className={`info-tile-value ${compact ? '' : 'info-tile-value--wrap'} strong-text`}>
                {value || t('common.notSpecified')}
            </div>
        </div>
    );
};

export default InfoTile;
