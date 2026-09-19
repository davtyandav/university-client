import React, {useState} from 'react';
import {getMentorById, getStudentByUserId} from '../../services/api';
import SearchInput from '../common/SearchInput';
import ProfileModal from "../common/ProfileModal";
import ArchiveSection from "./ArchiveSection";
import StudentInfo from "../student/StudentInfo";
import MentorInfo from "../mentor/MentorInfo";
import useUsersByRole from "../../hooks/useUsersByRole";
import useRecordDialog from "../../hooks/useRecordDialog";
import {matchesSearch} from "../../services/format";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/user/RoleUserList.css";

// Students and mentors with the ARCHIVE status
const ArchiveList = () => {
    const {t} = useTranslation();
    const [students, refilterStudents] = useUsersByRole("STUDENT");
    const [mentors, refilterMentors] = useUsersByRole("MENTOR");
    const [searchTerm, setSearchTerm] = useState('');
    const student = useRecordDialog(getStudentByUserId);
    const mentor = useRecordDialog(getMentorById);

    const archived = (users) =>
        users.filter(user => user.status === 'ARCHIVE' && matchesSearch(user, searchTerm));

    return (
        <div className="role-list">
            <div className="role-list-search">
                <SearchInput value={searchTerm} onChange={setSearchTerm} placeholder={t('list.searchArchive')}/>
            </div>

            {/* a restored user is filtered again, so the card leaves this tab */}
            <ArchiveSection title={t('admin.students')} users={archived(students)} emptyText={t('list.noStudents')}
                            onOpen={student.open} onStatusChanged={refilterStudents}/>
            <ArchiveSection title={t('admin.mentors')} users={archived(mentors)} emptyText={t('list.noMentors')}
                            onOpen={mentor.open} onStatusChanged={refilterMentors}/>

            <ProfileModal record={student.record} onClose={student.close}>
                <StudentInfo studentInfo={student.record}/>
            </ProfileModal>

            <ProfileModal record={mentor.record} onClose={mentor.close}>
                <MentorInfo mentorInfo={mentor.record}/>
            </ProfileModal>
        </div>
    );
};

export default ArchiveList;
