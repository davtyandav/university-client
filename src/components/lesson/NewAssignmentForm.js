import React, {useState} from "react";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/lesson/NewAssignmentForm.css";

const NewAssignmentForm = ({onAdd}) => {
    const {t} = useTranslation();
    const [title, setTitle] = useState("");
    const [deadline, setDeadline] = useState("");

    const handleAdd = async () => {
        if (!title.trim()) return;
        const added = await onAdd({title: title.trim(), deadline});
        if (added) {
            setTitle("");
            setDeadline("");
        }
    };

    return (
        <div className="new-assignment">
            <input
                type="text"
                placeholder={t('lesson.taskTitle')}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="new-assignment-input new-assignment-title"
            />
            <label className="new-assignment-deadline">
                {t('lesson.deadline')}
                <input
                    type="date"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="new-assignment-input"
                />
            </label>
            <button type="button" onClick={handleAdd} className="new-assignment-add">
                {t('lesson.addTask')}
            </button>
        </div>
    );
};

export default NewAssignmentForm;
