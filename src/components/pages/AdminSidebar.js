import React from 'react';
import {NavLink} from "react-router-dom";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/pages/AdminSidebar.css";

// sections of the admin panel: the path under /admin and the translation key
const SECTIONS = ['students', 'mentors', 'archive', 'lessonDescriptors', 'payments', 'tuition', 'salaryReports', 'toolBar'];

const AdminSidebar = () => {
    const {t} = useTranslation();

    return (
        <aside className="navbar">
            {SECTIONS.map(section => (
                <NavLink key={section} to={`/admin/${section}`}>{t(`admin.${section}`)}</NavLink>
            ))}
        </aside>
    );
};

export default AdminSidebar;
