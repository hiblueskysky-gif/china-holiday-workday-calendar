# Apify Store 上架文案 — China Public Holiday & Working Day Calendar

## 标题（Store title）
China Public Holiday & Working Day Calendar (Make-up Workdays)

## 一句话描述（Store description / SEO）
Official mainland China public holidays 2025–2027 with make-up working
Saturdays/Sundays (调休). Check dates, list holidays, count working days,
add working days, find next holiday. Bilingual EN/ZH output.

## 分类建议
Developer tools / Other（上架时按 Console 可选项选最接近的）

## 定价建议（pay-per-event，事件名已写进代码）
| 事件 | 价格 | 何时收费 |
|---|---|---|
| `date-checked` | $0.001 / 日期（$1/1000） | checkDates 每成功分类一个日期 |
| `holiday-period` | $0.001 / 假期段 | listHolidays 每返回一段假期 |
| `calculation` | $0.002 / 次 | countWorkingDays / addWorkingDays / nextHoliday 每次成功计算 |

依据：Store 通用节假日 Actor 按 $0.0005/假期条目收费；域名/SSL 等工具类
Actor 多为 $0.5–$5/1000 结果。本工具算力近乎为零（256MB、毫秒级），
$1/1000 日期在工具类中段，且中国专版 + 调休正确性是差异化卖点。
错误行（不支持年份、非法日期）不收费，代码已实现。
注意：开发者收益 = 80% 收入 − 平台运行成本；本工具运行成本极低，
但单量小的时候月结门槛（$20）可能要攒几个月，不承诺收益。

## 示例输入（prefill 已写入 input_schema）
```json
{ "mode": "checkDates", "dates": ["2026-02-14", "2026-02-17", "2026-10-10", "2027-06-09"] }
```

## 示例输出（本地实测，节选）
```json
{ "date": "2026-02-14", "weekday": "Saturday", "isWorkingDay": true,
  "isPublicHoliday": false, "isMakeupWorkday": true, "isWeekend": true,
  "dayType": "makeup_workday", "holidayNameEn": null, "holidayNameZh": null,
  "makeupForHolidayEn": "Spring Festival (Chinese New Year)",
  "makeupForHolidayZh": "春节", "status": "ok" }
```

## README
见同目录 README.md（即 Store 页面正文，含模式表、示例、定价、限制说明）。

## 维护承诺（写进页面也提醒自己）
- 每年秋天国务院公布下一年放假安排后，更新 src/calendar.js 数据并升版本。
- 只做中国大陆全国统一安排；港澳台日历不同，README 已注明。

## 用户注册后还需的步骤（见汇报）
1. 注册 Apify 账号（免费档即可），完成收款 KYC 与 PayPal/Wise 绑定。
2. 安装 Apify CLI 并登录，在本目录执行 `apify push`（或把代码推到 GitHub 后在 Console 里关联仓库构建）。
3. Console 里打开 Actor → Publication：填标题/描述/分类/图标，确认 README。
4. Monetization：选 pay-per-event，建上面 3 个事件并设定价。
5. 先自己试跑一次示例输入确认输出无误，再点 Publish 上架。
6. 身份验证（KYC）必须真通过，不只是填表：有开发者实测（dev.to，2026-11-27）验证被拒后 Actor 被 Store 搜索隐藏 5 天，推广全白做。账单姓名要用拉丁字母、与证件（护照拼音）逐字一致，不要填中文汉字，否则系统比对不一致会被拒。
7. 上架后立刻自查可见性：`https://api.apify.com/v2/store?username=<用户名>` 应能返回本 Actor；若只有加 `&includeUnrunnableActors=true` 才返回，说明被隐藏，先去 Console 的 Insights → Payouts 看验证状态，修好再推广。
