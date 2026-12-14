# China Public Holiday & Working Day Calendar (Make-up Workdays)

Official **mainland China** public holidays for **2025–2027**, including the part
generic holiday APIs get wrong: **make-up working Saturdays and Sundays (调休补班)** —
weekend days that are normal working days in China.

Data is transcribed from the official State Council General Office notices
(国办发明电〔2024〕12号 for 2025, 国办发明电〔2025〕7号 for 2026,
国办发明电〔2026〕10号 for 2027). No scraping, no external API calls,
no personal data — answers are computed locally in milliseconds.
Output is bilingual (English + 中文).

## Why this exists

- **Supply chain / sourcing**: Chinese New Year 2027 closes factories
  5–13 Feb officially (longer in practice); Golden Week 1–7 Oct stops production.
  Plan order deadlines around real working days, not weekdays.
- **HR & payroll**: know exactly which Saturdays are working days
  (e.g. Sat 14 Feb 2026 and Sat 10 Oct 2026 are normal workdays).
- **Logistics, finance, support rotas**: due dates and SLAs in China working days.

## Modes

| Mode | Input | Output |
|---|---|---|
| `checkDates` | `dates`: list of `YYYY-MM-DD` (max 1000) | One row per date: working day? public holiday? make-up workday? weekend? holiday name EN/ZH |
| `listHolidays` | `year`: 2025, 2026 or 2027 | One row per official holiday period, with rest days and make-up workdays |
| `countWorkingDays` | `startDate`, `endDate` (inclusive) | Working / holiday / make-up / weekend day counts in the range |
| `addWorkingDays` | `startDate`, `workingDays` (−730…730) | The date N China working days after (or before) the start; start date itself is not counted |
| `nextHoliday` | `fromDate` | Next official holiday period, days until it starts, make-up workdays |

## Example

Input:

```json
{ "mode": "checkDates", "dates": ["2026-02-14", "2026-02-17"] }
```

Output rows:

```json
[
  { "date": "2026-02-14", "weekday": "Saturday", "isWorkingDay": true,
    "isMakeupWorkday": true, "dayType": "makeup_workday",
    "makeupForHolidayEn": "Spring Festival (Chinese New Year)", "status": "ok" },
  { "date": "2026-02-17", "weekday": "Tuesday", "isWorkingDay": false,
    "isPublicHoliday": true, "dayType": "public_holiday",
    "holidayNameEn": "Spring Festival (Chinese New Year)", "holidayNameZh": "春节", "status": "ok" }
]
```

## Pricing

Pay per event, only for successful rows (errors are free):

- `date-checked` — $0.001 per date classified ($1 per 1,000 dates)
- `holiday-period` — $0.001 per holiday period returned
- `calculation` — $0.002 per count / add / next-holiday calculation

## Notes & limits

- Covers **mainland China national** schedule only. Hong Kong, Macau and Taiwan
  have different calendars; some employers/factories set their own shutdown dates —
  always confirm supplier shutdowns in writing.
- Supported years are 2025–2027. The State Council announces each following
  year's schedule in autumn; this Actor is updated after each announcement.
  Dates outside supported years return an error row and are not charged.
- This Actor reads no websites and collects no personal data.
