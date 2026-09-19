// Small pure helpers for names, dates and texts.
export const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

// month names in the given language, January first
export const getMonthNames = (locale) => Array.from({length: 12}, (_, i) =>
    capitalize(new Date(2026, i, 1).toLocaleDateString(locale, {month: 'long'})));

// short weekday names, Monday first (2026-01-05 is a Monday)
export const getWeekdayNames = (locale) => Array.from({length: 7}, (_, i) =>
    capitalize(new Date(2026, 0, 5 + i).toLocaleDateString(locale, {weekday: 'short'})));

// "AP" for Anna Petrova; an empty string if both names are missing
export const getInitials = (name, lastName) => `${name?.[0] || ''}${lastName?.[0] || ''}`.toUpperCase();

export const fullName = (person) => `${person?.name || ''} ${person?.lastName || ''}`.trim();

// "2026-11-02" from an ISO date and time
export const datePart = (dateTime) => dateTime?.split('T')[0];

export const matchesSearch = (user, searchTerm) => {
    const search = searchTerm.toLowerCase();
    return [user.name, user.lastName, user.email].some(value => value?.toLowerCase().includes(search));
};
