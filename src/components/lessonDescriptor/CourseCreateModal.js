import React, {useState} from 'react';
import {createCourse} from '../../services/api';
import FormActions from "../common/FormActions";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/lessonDescriptor/CourseCreateModal.css";

const CourseCreateModal = ({onClose, onRefresh}) => {
    const {t} = useTranslation();
    const [courseTitle, setCourseTitle] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!courseTitle.trim()) {
            setError(t('courseCreate.empty'));
            return;
        }

        setLoading(true);
        setError("");

        try {
            await createCourse({title: courseTitle.trim()});
            onRefresh?.();
            onClose();
        } catch (err) {
            console.error("Failed to create course:", err);
            setError(t('courseCreate.serverError'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="course-create">
            <div>
                <h3 className="course-create-title">{t('courseCreate.title')}</h3>
                <p className="course-create-hint">{t('courseCreate.hint')}</p>
            </div>

            <div className="course-create-field">
                <label htmlFor="course-title-input" className="strong-text">
                    {t('courseCreate.label')}
                </label>
                <input
                    id="course-title-input"
                    type="text"
                    disabled={loading}
                    value={courseTitle}
                    onChange={(e) => {
                        setCourseTitle(e.target.value);
                        setError("");
                    }}
                    placeholder={t('courseCreate.placeholder')}
                    className="course-create-input"
                />
                {error && <span className="course-create-error">⚠️ {error}</span>}
            </div>

            <FormActions
                className="course-create-actions"
                submitLabel={loading ? t('password.saving') : t('courseCreate.save')}
                onCancel={onClose}
                disabled={loading}
                cancelDisabled={loading}
                cancelFirst
            />
        </form>
    );
};

export default CourseCreateModal;
