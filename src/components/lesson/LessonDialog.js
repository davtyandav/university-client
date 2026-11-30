import React from "react";
import Modal from "../common/Modal";
import LessonInfoModal from "./LessonInfoModal";
import LessonStatus from "./LessonStatus";
import {formatLessonTime} from "../../services/utils";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/lesson/LessonDialog.css";

// Dialog of one lesson: date, time and status, then the attendance and the tasks.
// lesson is null while the dialog is closed; the other props are passed to LessonInfoModal.
const LessonDialog = ({lesson, width, onClose, ...lessonProps}) => {
    const {t, formatDate} = useTranslation();
    const time = lesson && formatLessonTime(lesson);

    return (
        <Modal isOpen={!!lesson} onClose={onClose} width={width}>
            {lesson && (
                <div className="lesson-dialog">
                    <div className="lesson-dialog-header">
                        <h2 className="lesson-dialog-title">{t('lessonModal.title')}</h2>
                        <p className="lesson-dialog-line lesson-dialog-date">
                            {t('common.date')}: <b>{formatDate(lesson.startDate)}</b>
                        </p>
                        {time && (
                            <p className="lesson-dialog-line">
                                {t('descModal.time')}: <b>{time}</b>
                            </p>
                        )}
                        <p className="lesson-dialog-line">
                            {t('common.status')}:{' '}
                            <LessonStatus lesson={lesson}/>
                        </p>
                    </div>

                    <LessonInfoModal onClose={onClose} {...lessonProps}/>
                </div>
            )}
        </Modal>
    );
};

export default LessonDialog;
