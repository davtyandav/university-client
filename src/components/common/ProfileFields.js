import React from 'react';
import FormField from "./FormField";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/common/ProfileFields.css";

// Birth date, address and phone inputs of a student or mentor form
const ProfileFields = ({values, onChange}) => {
    const {t} = useTranslation();
    const fields = [
        {name: 'birthDate', type: 'date', label: t('form.birthDate'), required: true},
        {name: 'address', type: 'text', label: t('form.address'), placeholder: t('form.addressPlaceholder')},
        {name: 'phone', type: 'tel', label: t('form.phone'), placeholder: t('form.phonePlaceholder')}
    ];

    return fields.map(field => (
        <FormField
            key={field.name}
            {...field}
            value={values[field.name]}
            onChange={onChange}
            className="profile-field"
            labelClassName="profile-field-label"
        />
    ));
};

export default ProfileFields;
