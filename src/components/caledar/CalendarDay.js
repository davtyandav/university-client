import React from "react";
import {formatTime} from "../../services/utils";

const STATUS_ICONS = {completed: "✔", "not-completed": "_", cancelled: "✖"};

const getStatus = (lesson) => {
    if (!lesson) return "";
    if (lesson.cancelled) return "cancelled";
    return lesson.completed ? "completed" : "not-completed";
};

// One cell of the month table; day is null for the empty cells before and after the month
const CalendarDay = ({day, lesson, isWeekend, isToday, onLessonClick}) => {
    const status = getStatus(lesson);
    const lessonTime = formatTime(lesson?.startDate);
    const classes = [
        day && status,
        isWeekend && "weekend",
        isToday && "today",
        day && lesson && "clickable"
    ].filter(Boolean).join(" ");

    return (
        <td className={classes} onClick={() => day && lesson && onLessonClick(lesson)}>
            {day && (
                <div className="cell-content">
                    <span className="status-icon">{STATUS_ICONS[status] || ""}</span>
                    <span>{day}</span>
                </div>
            )}
            {lessonTime && <div className="lesson-time">{lessonTime}</div>}
        </td>
    );
};

export default CalendarDay;
