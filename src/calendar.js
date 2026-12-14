// China (mainland) public holiday & working-day calendar.
// Data transcribed from the official State Council General Office notices:
//   2025: 国办发明电〔2024〕12号 (2024-11-12)
//   2026: 国办发明电〔2025〕7号  (2025-11-04)
//   2027: 国办发明电〔2026〕10号 (2026-11-05)
// No scraping, no external API calls, no personal data.

export const SUPPORTED_YEARS = [2025, 2026, 2027];

export const HOLIDAYS = {
    2025: [
        { nameEn: "New Year's Day", nameZh: '元旦', start: '2025-01-01', end: '2025-01-01', makeupWorkdays: [] },
        { nameEn: 'Spring Festival (Chinese New Year)', nameZh: '春节', start: '2025-01-28', end: '2025-02-04', makeupWorkdays: ['2025-01-26', '2025-02-08'] },
        { nameEn: 'Qingming Festival (Tomb-Sweeping Day)', nameZh: '清明节', start: '2025-04-04', end: '2025-04-06', makeupWorkdays: [] },
        { nameEn: 'Labour Day', nameZh: '劳动节', start: '2025-05-01', end: '2025-05-05', makeupWorkdays: ['2025-04-27'] },
        { nameEn: 'Dragon Boat Festival', nameZh: '端午节', start: '2025-05-31', end: '2025-06-02', makeupWorkdays: [] },
        { nameEn: 'National Day & Mid-Autumn Festival (Golden Week)', nameZh: '国庆节、中秋节', start: '2025-10-01', end: '2025-10-08', makeupWorkdays: ['2025-09-28', '2025-10-11'] },
    ],
    2026: [
        { nameEn: "New Year's Day", nameZh: '元旦', start: '2026-01-01', end: '2026-01-03', makeupWorkdays: ['2026-01-04'] },
        { nameEn: 'Spring Festival (Chinese New Year)', nameZh: '春节', start: '2026-02-15', end: '2026-02-23', makeupWorkdays: ['2026-02-14', '2026-02-28'] },
        { nameEn: 'Qingming Festival (Tomb-Sweeping Day)', nameZh: '清明节', start: '2026-04-04', end: '2026-04-06', makeupWorkdays: [] },
        { nameEn: 'Labour Day', nameZh: '劳动节', start: '2026-05-01', end: '2026-05-05', makeupWorkdays: ['2026-05-09'] },
        { nameEn: 'Dragon Boat Festival', nameZh: '端午节', start: '2026-06-19', end: '2026-06-21', makeupWorkdays: [] },
        { nameEn: 'Mid-Autumn Festival', nameZh: '中秋节', start: '2026-09-25', end: '2026-09-27', makeupWorkdays: [] },
        { nameEn: 'National Day (Golden Week)', nameZh: '国庆节', start: '2026-10-01', end: '2026-10-07', makeupWorkdays: ['2026-09-20', '2026-10-10'] },
    ],
    2027: [
        { nameEn: "New Year's Day", nameZh: '元旦', start: '2027-01-01', end: '2027-01-03', makeupWorkdays: [] },
        { nameEn: 'Spring Festival (Chinese New Year)', nameZh: '春节', start: '2027-02-05', end: '2027-02-13', makeupWorkdays: ['2027-01-31', '2027-02-14'] },
        { nameEn: 'Qingming Festival (Tomb-Sweeping Day)', nameZh: '清明节', start: '2027-04-03', end: '2027-04-05', makeupWorkdays: [] },
        { nameEn: 'Labour Day', nameZh: '劳动节', start: '2027-05-01', end: '2027-05-05', makeupWorkdays: ['2027-05-08'] },
        { nameEn: 'Dragon Boat Festival', nameZh: '端午节', start: '2027-06-09', end: '2027-06-09', makeupWorkdays: [] },
        { nameEn: 'Mid-Autumn Festival', nameZh: '中秋节', start: '2027-09-15', end: '2027-09-15', makeupWorkdays: [] },
        { nameEn: 'National Day (Golden Week)', nameZh: '国庆节', start: '2027-10-01', end: '2027-10-07', makeupWorkdays: ['2027-09-26', '2027-10-09'] },
    ],
};

const DAY_MS = 86400000;
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function parseDate(str) {
    if (typeof str !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(str.trim())) return null;
    const [y, m, d] = str.trim().split('-').map(Number);
    const t = Date.UTC(y, m - 1, d);
    const dt = new Date(t);
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return null;
    return t;
}

export function formatDate(t) {
    return new Date(t).toISOString().slice(0, 10);
}

function holidayFor(t) {
    const year = new Date(t).getUTCFullYear();
    for (const h of HOLIDAYS[year] || []) {
        if (t >= parseDate(h.start) && t <= parseDate(h.end)) return h;
    }
    return null;
}

function makeupFor(t) {
    const ds = formatDate(t);
    for (const year of SUPPORTED_YEARS) {
        for (const h of HOLIDAYS[year]) {
            if (h.makeupWorkdays.includes(ds)) return h;
        }
    }
    return null;
}

export function checkDate(dateStr) {
    const t = parseDate(dateStr);
    if (t === null) {
        return { date: dateStr ?? null, status: 'error', error: 'Invalid date, expected YYYY-MM-DD' };
    }
    const year = new Date(t).getUTCFullYear();
    if (!SUPPORTED_YEARS.includes(year)) {
        return { date: formatDate(t), status: 'error', error: `Year ${year} not supported yet (supported: ${SUPPORTED_YEARS.join(', ')}). Official schedules are announced each autumn for the following year.` };
    }
    const dow = new Date(t).getUTCDay();
    const isWeekend = dow === 0 || dow === 6;
    const holiday = holidayFor(t);
    const makeup = makeupFor(t);
    let dayType;
    let isWorkingDay;
    if (holiday) { dayType = 'public_holiday'; isWorkingDay = false; }
    else if (makeup) { dayType = 'makeup_workday'; isWorkingDay = true; }
    else if (isWeekend) { dayType = 'weekend'; isWorkingDay = false; }
    else { dayType = 'working_day'; isWorkingDay = true; }
    return {
        date: formatDate(t),
        weekday: WEEKDAYS[dow],
        isWorkingDay,
        isPublicHoliday: Boolean(holiday),
        isMakeupWorkday: Boolean(makeup),
        isWeekend,
        dayType,
        holidayNameEn: holiday ? holiday.nameEn : null,
        holidayNameZh: holiday ? holiday.nameZh : null,
        makeupForHolidayEn: makeup ? makeup.nameEn : null,
        makeupForHolidayZh: makeup ? makeup.nameZh : null,
        status: 'ok',
    };
}

export function listHolidays(year) {
    if (!SUPPORTED_YEARS.includes(year)) {
        return [{ year: year ?? null, status: 'error', error: `Year ${year} not supported yet (supported: ${SUPPORTED_YEARS.join(', ')})` }];
    }
    return HOLIDAYS[year].map((h) => ({
        year,
        holidayNameEn: h.nameEn,
        holidayNameZh: h.nameZh,
        startDate: h.start,
        endDate: h.end,
        restDays: Math.round((parseDate(h.end) - parseDate(h.start)) / DAY_MS) + 1,
        makeupWorkdays: h.makeupWorkdays,
        status: 'ok',
    }));
}

function rangeError(startT, endT) {
    for (const t of [startT, endT]) {
        const y = new Date(t).getUTCFullYear();
        if (!SUPPORTED_YEARS.includes(y)) return `Range includes unsupported year ${y} (supported: ${SUPPORTED_YEARS.join(', ')})`;
    }
    return null;
}

export function countWorkingDays(startStr, endStr) {
    const s = parseDate(startStr);
    const e = parseDate(endStr);
    if (s === null || e === null) return { status: 'error', error: 'startDate and endDate must be YYYY-MM-DD' };
    if (e < s) return { status: 'error', error: 'endDate is before startDate' };
    const err = rangeError(s, e);
    if (err) return { status: 'error', error: err };
    let working = 0; let holidays = 0; let makeup = 0; let weekends = 0;
    for (let t = s; t <= e; t += DAY_MS) {
        const r = checkDate(formatDate(t));
        if (r.isWorkingDay) working += 1;
        if (r.isPublicHoliday) holidays += 1;
        if (r.isMakeupWorkday) makeup += 1;
        if (r.dayType === 'weekend') weekends += 1;
    }
    return {
        startDate: formatDate(s),
        endDate: formatDate(e),
        calendarDays: Math.round((e - s) / DAY_MS) + 1,
        workingDays: working,
        publicHolidayDays: holidays,
        makeupWorkdays: makeup,
        weekendDays: weekends,
        status: 'ok',
    };
}

export function addWorkingDays(startStr, n) {
    const s = parseDate(startStr);
    if (s === null) return { status: 'error', error: 'startDate must be YYYY-MM-DD' };
    if (!Number.isInteger(n) || Math.abs(n) > 730) return { status: 'error', error: 'workingDays must be an integer between -730 and 730' };
    const err = rangeError(s, s);
    if (err) return { status: 'error', error: err };
    if (n === 0) {
        return { startDate: formatDate(s), workingDaysAdded: 0, resultDate: formatDate(s), result: checkDate(formatDate(s)), status: 'ok' };
    }
    const step = n > 0 ? DAY_MS : -DAY_MS;
    let remaining = Math.abs(n);
    let t = s;
    while (remaining > 0) {
        t += step;
        const y = new Date(t).getUTCFullYear();
        if (!SUPPORTED_YEARS.includes(y)) {
            return { status: 'error', error: `Result falls in unsupported year ${y} (supported: ${SUPPORTED_YEARS.join(', ')})` };
        }
        if (checkDate(formatDate(t)).isWorkingDay) remaining -= 1;
    }
    return { startDate: formatDate(s), workingDaysAdded: n, resultDate: formatDate(t), result: checkDate(formatDate(t)), status: 'ok' };
}

export function nextHoliday(fromStr) {
    const f = parseDate(fromStr);
    if (f === null) return { status: 'error', error: 'fromDate must be YYYY-MM-DD' };
    const err = rangeError(f, f);
    if (err) return { status: 'error', error: err };
    for (const year of SUPPORTED_YEARS) {
        for (const h of HOLIDAYS[year]) {
            if (parseDate(h.end) >= f) {
                return {
                    fromDate: formatDate(f),
                    holidayNameEn: h.nameEn,
                    holidayNameZh: h.nameZh,
                    startDate: h.start,
                    endDate: h.end,
                    restDays: Math.round((parseDate(h.end) - parseDate(h.start)) / DAY_MS) + 1,
                    makeupWorkdays: h.makeupWorkdays,
                    daysUntilStart: Math.max(0, Math.round((parseDate(h.start) - f) / DAY_MS)),
                    isOngoing: f >= parseDate(h.start) && f <= parseDate(h.end),
                    status: 'ok',
                };
            }
        }
    }
    return { fromDate: formatDate(f), status: 'error', error: 'No upcoming holiday in supported years; next official schedule not yet announced' };
}

export function runMode(input = {}) {
    const mode = input.mode || 'checkDates';
    switch (mode) {
        case 'checkDates': {
            const dates = Array.isArray(input.dates) ? input.dates.slice(0, 1000) : [];
            if (!dates.length) return { rows: [{ status: 'error', error: 'Provide at least one date in "dates"' }], eventName: null };
            return { rows: dates.map(checkDate), eventName: 'date-checked' };
        }
        case 'listHolidays':
            return { rows: listHolidays(Number(input.year)), eventName: 'holiday-period' };
        case 'countWorkingDays':
            return { rows: [countWorkingDays(input.startDate, input.endDate)], eventName: 'calculation' };
        case 'addWorkingDays':
            return { rows: [addWorkingDays(input.startDate, Number(input.workingDays))], eventName: 'calculation' };
        case 'nextHoliday':
            return { rows: [nextHoliday(input.fromDate)], eventName: 'calculation' };
        default:
            return { rows: [{ status: 'error', error: `Unknown mode "${mode}"` }], eventName: null };
    }
}
