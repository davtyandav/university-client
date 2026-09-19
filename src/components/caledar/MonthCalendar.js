import React from "react";
import CalendarDay from "./CalendarDay";
import {getMonthDays} from "../../services/utils";
import {getWeekdayNames} from "../../services/format";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/caledar/MonthCalendar.css";

const isSameDay = (date, year, month, day) =>
    date.getDate() === day && date.getMonth() === month && date.getFullYear() === year;

const MonthCalendar = ({month, year, lessons, onLessonClick}) => {
    const {locale} = useTranslation();
    const today = new Date();

    return (
        <div className="month-calendar">
            <table>
                <thead>
                <tr>
                    {getWeekdayNames(locale).map(name => <th key={name}>{name}</th>)}
                </tr>
                </thead>
                <tbody>
                {getMonthDays(month, year).map((week, weekIndex) => (
                    <tr key={weekIndex}>
                        {week.map((day, dayIndex) => (
                            <CalendarDay
                                key={dayIndex}
                                day={day}
                                lesson={day
                                    ? lessons.find(l => isSameDay(new Date(l.startDate), year, month, day))
                                    : null}
                                isWeekend={dayIndex >= 5}
                                isToday={isSameDay(today, year, month, day)}
                                onLessonClick={onLessonClick}
                            />
                        ))}
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};

export default MonthCalendar;
