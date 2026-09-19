import React from 'react';
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/common/SearchInput.css";

const SearchInput = ({value, onChange, placeholder}) => {
    const {t} = useTranslation();

    return (
        <div className="search-input">
            <input
                type="text"
                placeholder={placeholder || t('search.placeholder')}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="search-input-field"
            />
        </div>
    );
};

export default SearchInput;
