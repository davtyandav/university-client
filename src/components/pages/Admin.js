import React, {useCallback, useEffect, useState} from 'react';
import {Navigate, Route, Routes} from "react-router-dom";
import StudentList from "../student/StudentList";
import LessonDescriptorsInfo from "../lessonDescriptor/LessonDescriptorsInfo";
import MentorList from "../mentor/MentorList";
import DescriptorToolbar from "../toolbar/DescriptorToolbar";
import {getLessonDescriptors} from "../../services/api";
import StudentPaymentHistory from "../payment/StudentPaymentHistory";
import SalaryReportsInfo from "../reports/SalaryReportsInfo";
import ArchiveList from "../user/ArchiveList";
import TuitionOverview from "../payment/TuitionOverview";
import AdminSidebar from "./AdminSidebar";
import Footer from "./Footer";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/pages/Admin.css";

const Admin = () => {
    const {t} = useTranslation();
    const [lessonsDescriptor, setLessonsDescriptor] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchLessons = useCallback(() => {
        setLoading(true);
        getLessonDescriptors()
            .then(setLessonsDescriptor)
            .catch(err => console.error("Error loading lesson descriptors:", err))
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        fetchLessons();
    }, [fetchLessons]);

    if (loading) return <div className="admin-loading">{t('admin.loading')}</div>;

    return (
        <div className="admin">
            <AdminSidebar/>
            <section className="panel">
                <div className="content">
                    <div className="admin-page">
                        <Routes>
                            <Route index element={<Navigate to="students"/>}/>
                            <Route path="students" element={<StudentList/>}/>
                            <Route path="lessonDescriptors"
                                   element={<LessonDescriptorsInfo descriptors={lessonsDescriptor}/>}/>
                            <Route path="payments" element={<StudentPaymentHistory/>}/>
                            <Route path="tuition" element={<TuitionOverview/>}/>
                            <Route path="salaryReports" element={<SalaryReportsInfo/>}/>
                            <Route path="mentors" element={<MentorList/>}/>
                            <Route path="archive" element={<ArchiveList/>}/>
                            <Route path="toolBar" element={
                                <DescriptorToolbar descriptors={lessonsDescriptor} onRefresh={fetchLessons}/>
                            }/>
                        </Routes>
                    </div>
                    <Footer/>
                </div>
            </section>
        </div>
    );
};

export default Admin;
