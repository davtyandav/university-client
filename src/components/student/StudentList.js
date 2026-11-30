import React from 'react';
import {getStudentByUserId} from '../../services/api';
import RoleUserList from "../user/RoleUserList";
import StudentInfo from "./StudentInfo";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/student/StudentList.css";

const StudentList = () => {
    const {t} = useTranslation();

    return (
        <RoleUserList
            role="STUDENT"
            searchPlaceholder={t('list.searchStudents')}
            emptyText={t('list.noStudents')}
            cardsClassName="student-list-cards"
            loadProfile={getStudentByUserId}
            renderProfile={student => <StudentInfo studentInfo={student}/>}
        />
    );
};

export default StudentList;
