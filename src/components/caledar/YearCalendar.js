import React, {useState} from "react";
import MonthCalendar from "./MonthCalendar";
import {getMonthNames} from "../../services/format";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/caledar/YearCalendar.css";

const YearCalendar = ({lessons, onLessonClick}) => {
    const {locale} = useTranslation();
    const currentYear = new Date().getFullYear();
    // the current year and every year that has lessons
    const years = [...new Set([currentYear, ...lessons.map(l => new Date(l.startDate).getFullYear())])].sort();

    const [month, setMonth] = useState(() => new Date().getMonth());
    const [year, setYear] = useState(currentYear);

    return (
        <div className="year-calendar">
            <select onChange={(e) => setMonth(Number(e.target.value))} value={month}>
                {getMonthNames(locale).map((name, index) => <option key={name} value={index}>{name}</option>)}
            </select>
            {years.length > 1 && (
                <select onChange={(e) => setYear(Number(e.target.value))} value={year}>
                    {years.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
            )}
            <MonthCalendar month={month} year={year} lessons={lessons} onLessonClick={onLessonClick}/>
        </div>
    );
};

export default YearCalendar;
