import assert from 'node:assert';
import { checkDate, listHolidays, countWorkingDays, addWorkingDays, nextHoliday } from '../src/calendar.js';

// Make-up workday: Saturday 2026-02-14 is a working day (Spring Festival swap)
let r = checkDate('2026-02-14');
assert.equal(r.dayType, 'makeup_workday');
assert.equal(r.isWorkingDay, true);
assert.equal(r.holidayNameEn, null);

// Spring Festival 2026
r = checkDate('2026-02-17');
assert.equal(r.dayType, 'public_holiday');
assert.match(r.holidayNameEn, /Spring Festival/);

// Golden Week make-up Saturday
r = checkDate('2026-10-10');
assert.equal(r.dayType, 'makeup_workday');

// 2027 Dragon Boat: single Wednesday holiday
r = checkDate('2027-06-09');
assert.equal(r.dayType, 'public_holiday');
assert.equal(r.weekday, 'Wednesday');

// Ordinary Monday / weekend / unsupported / invalid
assert.equal(checkDate('2026-12-14').dayType, 'working_day');
assert.equal(checkDate('2026-12-13').dayType, 'weekend');
assert.equal(checkDate('2028-01-01').status, 'error');
assert.equal(checkDate('2026-02-30').status, 'error');
assert.equal(checkDate('not-a-date').status, 'error');

// 2027 list: 7 periods, Spring Festival 9 rest days, 5 make-up days total
const list = listHolidays(2027);
assert.equal(list.length, 7);
assert.equal(list[1].restDays, 9);
assert.equal(list.reduce((a, h) => a + h.makeupWorkdays.length, 0), 5);
// 2026: 33 rest days, 6 make-up days
const list26 = listHolidays(2026);
assert.equal(list26.reduce((a, h) => a + h.restDays, 0), 33);
assert.equal(list26.reduce((a, h) => a + h.makeupWorkdays.length, 0), 6);

// Count: 2026-09-25..2026-10-10 -> working: Sep 28,29,30 + Oct 8,9 + Oct 10 (make-up) = 6
r = countWorkingDays('2026-09-25', '2026-10-10');
assert.equal(r.workingDays, 6);
assert.equal(r.publicHolidayDays, 10); // Sep 25-27 (3) + Oct 1-7 (7)
assert.equal(r.makeupWorkdays, 1);

// Add: Fri 2026-02-13 +1 working day = Sat 2026-02-14 (make-up), +2 = Tue 2026-02-24 (after CNY)
assert.equal(addWorkingDays('2026-02-13', 1).resultDate, '2026-02-14');
assert.equal(addWorkingDays('2026-02-13', 2).resultDate, '2026-02-24');
assert.equal(addWorkingDays('2026-02-24', -2).resultDate, '2026-02-13');

// Next holiday from 2026-12-14 -> New Year 2027
r = nextHoliday('2026-12-14');
assert.equal(r.startDate, '2027-01-01');
assert.equal(r.daysUntilStart, 18);

console.log('All tests passed.');
