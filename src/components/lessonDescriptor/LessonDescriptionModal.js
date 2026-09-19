import React, {useEffect, useState} from "react";
import {createLessonDescriptor, getCourses, getMentors} from "../../services/api";
import CoursePicker from "./CoursePicker";
import LessonDescriptionFields from "./LessonDescriptionFields";
import FormActions from "../common/FormActions";
import useFormFields from "../../hooks/useFormFields";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/lessonDescriptor/LessonDescriptionModal.css";

const INITIAL_FORM = {
    title: '',
    type: 'GROUP',
    lessonDayType: 'ODD_DAY',
    startDate: '',
    lessonTime: '',
    durationMinutes: '60',
    mentorId: ''
};

const LessonDescriptionModal = ({onClose}) => {
    const {t} = useTranslation();
    const [mentors, setMentors] = useState([]);
    const [courses, setCourses] = useState(null);
    const [formData, handleChange, setFormData] = useFormFields(INITIAL_FORM);

    useEffect(() => {
        getMentors()
            // an archived mentor cannot get a new course
            .then(data => setMentors(data.filter(mentor => mentor.user?.status !== 'ARCHIVE')))
            .catch(err => console.error("Failed to load mentors:", err));

        getCourses()
            .then(setCourses)
            .catch(err => {
                console.error("Failed to load courses:", err);
                setCourses([]);
            });
    }, []);

    const addToTitle = (titles) => {
        const added = titles.join(", ");
        setFormData(prev => ({...prev, title: prev.title ? `${prev.title}, ${added}` : added}));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const {title, type, lessonDayType, startDate, lessonTime, durationMinutes, mentorId} = formData;

        try {
            await createLessonDescriptor({
                title,
                type,
                lessonDayType,
                startDate: `${startDate}T${lessonTime}:00`,
                durationMinutes: Number(durationMinutes),
                mentorId: Number(mentorId)
            });
            onClose();
        } catch (error) {
            console.error(error); // the error toast (with the server message) comes from the API layer
        }
    };

    return (
        <div onClick={onClose}>
            <div className="lesson-form-container" onClick={(e) => e.stopPropagation()}>
                <h2 className="lesson-form-title">{t('descModal.title')}</h2>

                <form onSubmit={handleSubmit} className="lesson-form">
                    <label>{t('descModal.lessonTitle')}</label>
                    <input
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className="input-field"
                        required
                    />

                    <CoursePicker courses={courses} onApply={addToTitle}/>

                    <LessonDescriptionFields values={formData} onChange={handleChange} mentors={mentors}/>

                    <FormActions onCancel={onClose}/>
                </form>
            </div>
        </div>
    );
};

export default LessonDescriptionModal;
