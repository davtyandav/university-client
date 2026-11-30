import React from 'react';
import {fullName} from "../../services/format";
import "../../styles/lessonDescriptor/StudentChecklist.css";

// Title, list of students with checkboxes and the form buttons ("children")
const StudentChecklist = ({title, students, selected, onToggle, onSubmit, placeholder, children}) => (
    <div className="student-select">
        <h2 className="dialog-title">{title}</h2>

        <form onSubmit={onSubmit}>
            <div className="student-select-list">
                {placeholder
                    ? <p className="student-select-placeholder">{placeholder}</p>
                    : students.map(student => (
                        <label key={student.id} className="student-select-item">
                            <input
                                type="checkbox"
                                checked={selected.includes(student.id)}
                                onChange={() => onToggle(student.id)}
                            />
                            <span>{fullName(student.user)}</span>
                        </label>
                    ))}
            </div>
            {children}
        </form>
    </div>
);

export default StudentChecklist;
