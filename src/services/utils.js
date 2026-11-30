export const getAge = (birthDateString) => {
    if (!birthDateString) return null;
    const birthDate = new Date(birthDateString);
    if (isNaN(birthDate.getTime())) return null;
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    const dayDiff = today.getDate() - birthDate.getDate();
    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
        age--;
    }
    return age;
};

export const isBirthDate = (birthDateString) => {
    if (!birthDateString) {
        return ""
    }
    const birthDate = new Date(birthDateString);
    const today = new Date();

    if (isNaN(birthDate.getTime())) {
        return false;
    }

    return (
        birthDate.getDate() === today.getDate() &&
        birthDate.getMonth() === today.getMonth()
    );
};

export const getMonthDays = (month, year) => {
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let days = [];
    let week = new Array(7).fill(null);

    let startIndex = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

    for (let day = 1; day <= daysInMonth; day++) {
        week[startIndex] = day;
        startIndex++;

        if (startIndex === 7 || day === daysInMonth) {
            days.push(week);
            week = new Array(7).fill(null);
            startIndex = 0;
        }
    }

    return days;
};

export const PAYMENT_CURRENCIES = ['USD', 'EUR', 'AMD', 'RUB'];

export const formatMoney = (amount, currency, locale) =>
    new Intl.NumberFormat(locale, {style: 'currency', currency}).format(amount);

export const formatTime = (dateTime) => {
    const time = dateTime?.slice(11, 16);
    return time && time !== '00:00' ? time : null;
};

// "18:00–19:30" from a lesson's start and end; null if the time is not set
export const formatLessonTime = (lesson) => {
    const start = formatTime(lesson?.startDate);
    const end = lesson?.endDate?.slice(11, 16);
    return start && end ? `${start}–${end}` : start;
};

// lesson lengths in minutes (backend LessonDescriptorService.ALLOWED_DURATIONS)
export const LESSON_DURATIONS = [60, 90, 120];

// "18:00–19:30"; only the start time if the duration is unknown, null if the time is not set
export const formatTimeRange = (dateTime, durationMinutes) => {
    const start = formatTime(dateTime);
    if (!start || !durationMinutes) return start;
    const [hours, minutes] = start.split(':').map(Number);
    const end = hours * 60 + minutes + durationMinutes;
    const pad = (n) => String(n).padStart(2, '0');
    return `${start}–${pad(Math.floor(end / 60) % 24)}:${pad(end % 60)}`;
};

// currencies the salary reports can be generated in (backend CurrencyType)
export const CURRENCIES = ['AMD', 'USD', 'EUR', 'RUB'];

// only the currency name differs: dram is translated, other currencies are shown by their code
export const formatSalary = (amount, currency, t) =>
    `${amount.toFixed(0)} ${!currency || currency === 'AMD' ? t('common.dram') : currency}`;
