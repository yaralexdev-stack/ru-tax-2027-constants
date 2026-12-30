// Официальные налоговые, зарплатные и календарные константы РФ на 2027 год.
// Живые калькуляторы: https://toolka.ru/tools/

export const MROT_2027 = 28_935;
export const PM_RF_2027 = { perCapita: 20_227, working: 22_047, pensioner: 17_395, child: 19_620 } as const;
export const IP_FIXED_2027 = 61_154;
export const IP_MAX_1PCT_2027 = 342_923;
export const IP_MAX_TOTAL_2027 = 404_077;
export const PATENT_LIMIT_2027 = 15_000_000;
export const USN_2027 = {
  incomeLimit: 518_850_000,
  assetsLimit: 230_600_000,
  employeesLimit: 130,
  vatFreeThreshold: 20_000_000,
  vat5Limit: 288_250_000,
  baseVatRatePct: 22,
} as const;
export const CALENDAR_2027 = {
  calendarDays: 365,
  workingDays: 247,
  weekendAndHolidayDays: 118,
  hours40: 1972,
  hours36: 1774.4,
  hours24: 1181.6,
} as const;
export const SOCIAL_BASE_2027 = {
  base2025: 2_759_000,
  base2026: 2_979_000,
  base2027: 3_311_000,
  maxAvgDaily2027: 7_860.27,
  maternity140: 1_100_437.80,
  childcareMaxMonthly: 95_580.88,
} as const;
