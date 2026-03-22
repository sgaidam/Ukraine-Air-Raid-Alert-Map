export type AppLocale = "uk" | "en";

export type Messages = {
  appTitle: string;
  apiError: string;
  mapHint: string;
  mapAriaLabel: string;
  summaryTitle: string;
  summaryLine: string;
  sortLabel: string;
  sortByStatus: string;
  sortByName: string;
  regionsUnderAlert: string;
  preAlertWord: string;
  clearWord: string;
  typeLabel: string;
  probableTypeLabel: string;
  alertStartLabel: string;
  ongoingLabel: string;
  kyivTzNote: string;
  backToMap: string;
  regionNotFound: string;
  currentStatus: string;
  activeDurationLabel: string;
  historyTitle: string;
  historyEmptyWeek: string;
  loadMoreWeeks: string;
  historyColDate: string;
  historyColStart: string;
  historyColEnd: string;
  historyColDuration: string;
  historyColType: string;
  languageUk: string;
  languageEn: string;
  timezoneLabel: string;
  languageLabel: string;
  statusActive: string;
  statusPreAlert: string;
  statusClear: string;
  justNow: string;
  weekHeading: string;
  statActiveLabel: string;
  statPreLabel: string;
  statClearLabel: string;
  sectorActive: string;
  sectorPre: string;
  sectorClear: string;
  bottomNavMap: string;
  bottomNavAlerts: string;
  bottomNavSettings: string;
  tickerIdle: string;
  showAll: string;
  landingTitle: string;
  landingSubtitle: string;
  viewLiveMap: string;
};

export const messages: Record<AppLocale, Messages> = {
  uk: {
    appTitle: "Карта повітряних тривог",
    apiError: "Дані недоступні — показуємо останній відомий стан.",
    mapHint:
      "Наведіть на область для підказки · клацніть область для деталей · мобільна прокрутка для збільшення",
    mapAriaLabel: "Карта повітряних тривог України",
    summaryTitle: "Підсумок",
    summaryLine: "{active} у тривозі, {pre} попередження, {clear} спокійно",
    sortLabel: "Сортування:",
    sortByStatus: "Спочатку тривоги",
    sortByName: "За назвою (А-Я)",
    regionsUnderAlert: "у тривозі",
    preAlertWord: "попередження",
    clearWord: "спокійно",
    typeLabel: "Тип:",
    probableTypeLabel: "Ймовірний тип:",
    alertStartLabel: "Початок:",
    ongoingLabel: "Триває:",
    kyivTzNote: "",
    backToMap: "← До повної карти",
    regionNotFound: "Регіон не знайдено",
    currentStatus: "Поточний стан",
    activeDurationLabel: "Тривога триває",
    historyTitle: "Історія тривог",
    historyEmptyWeek: "За цей тиждень записів немає.",
    loadMoreWeeks: "Завантажити попередній тиждень",
    historyColDate: "Дата",
    historyColStart: "Початок",
    historyColEnd: "Кінець",
    historyColDuration: "Тривалість",
    historyColType: "Тип",
    languageUk: "Українська",
    languageEn: "English",
    timezoneLabel: "Часовий пояс",
    languageLabel: "Мова",
    statusActive: "Повітряна тривога",
    statusPreAlert: "Попередження",
    statusClear: "Без тривоги",
    justNow: "щойно",
    weekHeading: "Тиждень {from} — {to}",
    statActiveLabel: "Активні тривоги",
    statPreLabel: "Попередження",
    statClearLabel: "Спокійні регіони",
    sectorActive: "Активні тривоги ({count})",
    sectorPre: "Попередження ({count})",
    sectorClear: "Операційний штат / спокій ({count})",
    bottomNavMap: "Карта",
    bottomNavAlerts: "Тривоги",
    bottomNavSettings: "Налашт.",
    tickerIdle: "Усі сектори без активних загроз",
    showAll: "Показати всі",
    landingTitle: "КАРТА ПОВІТРЯНИХ ТРИВОГ УКРАЇНИ",
    landingSubtitle: "Моніторинг повітряних тривог у режимі реального часу по всіх регіонах України",
    viewLiveMap: "Переглянути карту",
  },
  en: {
    appTitle: "Air raid alert map",
    apiError: "Live data unavailable — showing last known status.",
    mapHint:
      "Hover a region for details · click for full history · scroll/pinch the map on mobile",
    mapAriaLabel: "Map of Ukraine air raid alerts",
    summaryTitle: "Summary",
    summaryLine: "{active} under alert, {pre} pre-alert, {clear} clear",
    sortLabel: "Sort:",
    sortByStatus: "Alerts first",
    sortByName: "By name (A–Z)",
    regionsUnderAlert: "under alert",
    preAlertWord: "pre-alert",
    clearWord: "clear",
    typeLabel: "Type:",
    probableTypeLabel: "Probable type:",
    alertStartLabel: "Started:",
    ongoingLabel: "Ongoing:",
    kyivTzNote: "",
    backToMap: "← Back to full map",
    regionNotFound: "Region not found",
    currentStatus: "Current status",
    activeDurationLabel: "Alert ongoing for",
    historyTitle: "Alert history",
    historyEmptyWeek: "No alerts recorded for this week.",
    loadMoreWeeks: "Load previous week",
    historyColDate: "Date",
    historyColStart: "Start",
    historyColEnd: "End",
    historyColDuration: "Duration",
    historyColType: "Type",
    languageUk: "Українська",
    languageEn: "English",
    timezoneLabel: "Time zone",
    languageLabel: "Language",
    statusActive: "Air raid alert",
    statusPreAlert: "Pre-alert",
    statusClear: "All clear",
    justNow: "just now",
    weekHeading: "Week of {from} — {to}",
    statActiveLabel: "Active alerts",
    statPreLabel: "Pre-alerts",
    statClearLabel: "Safe regions",
    sectorActive: "Active raids ({count})",
    sectorPre: "Pre-alerts / drone track ({count})",
    sectorClear: "Operational / clear ({count})",
    bottomNavMap: "Map",
    bottomNavAlerts: "Alerts",
    bottomNavSettings: "Settings",
    tickerIdle: "All sectors clear",
    showAll: "Show All",
    landingTitle: "UKRAINE AIR RAID ALERT MAP",
    landingSubtitle: "Real-time monitoring of air raid alerts across all regions of Ukraine",
    viewLiveMap: "View Live Map",
  },
};

export function statusLabelFromMessages(
  m: Messages,
  status: "active" | "pre_alert" | "clear",
): string {
  if (status === "active") return m.statusActive;
  if (status === "pre_alert") return m.statusPreAlert;
  return m.statusClear;
}

export function formatSummaryLine(
  m: Messages,
  active: number,
  pre: number,
  clear: number,
): string {
  return m.summaryLine
    .replace("{active}", String(active))
    .replace("{pre}", String(pre))
    .replace("{clear}", String(clear));
}
