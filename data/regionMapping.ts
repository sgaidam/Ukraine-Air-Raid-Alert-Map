/**
 * Mapping between alerts.in.ua numeric region UIDs and our SVG region IDs.
 * Source: https://devs.alerts.in.ua — region UID reference.
 */
export const REGION_UID_TO_SVG: Record<number, string> = {
  3:  "khmelnytskyi",
  4:  "vinnytsia",
  5:  "rivne",
  8:  "volyn",
  9:  "dnipropetrovsk",
  10: "zhytomyr",
  11: "zakarpattia",
  12: "zaporizhia",
  13: "ivano-frankivsk",
  14: "kyiv",
  15: "kirovohrad",
  16: "luhansk",
  17: "mykolaiv",
  18: "odessa",
  19: "poltava",
  20: "sumy",
  21: "ternopil",
  22: "kharkiv",
  23: "kherson",
  24: "cherkasy",
  25: "chernihiv",
  26: "chernivtsi",
  27: "lviv",
  28: "donetsk",
  29: "crimea",
  31: "kyiv-city",
};

/** Reverse lookup: SVG ID → alerts.in.ua UID */
export const SVG_TO_REGION_UID: Record<string, number> = Object.fromEntries(
  Object.entries(REGION_UID_TO_SVG).map(([uid, svgId]) => [svgId, Number(uid)]),
);

/**
 * Fallback: map the Ukrainian oblast name from the API's `location_oblast` field
 * to our SVG ID. Used when location_oblast_uid is unreliable (sub-region alerts).
 */
export const OBLAST_NAME_UK_TO_SVG: Record<string, string> = {
  "Автономна Республіка Крим": "crimea",
  "Вінницька область": "vinnytsia",
  "Волинська область": "volyn",
  "Дніпропетровська область": "dnipropetrovsk",
  "Донецька область": "donetsk",
  "Житомирська область": "zhytomyr",
  "Закарпатська область": "zakarpattia",
  "Запорізька область": "zaporizhia",
  "Івано-Франківська область": "ivano-frankivsk",
  "Київська область": "kyiv",
  "Кіровоградська область": "kirovohrad",
  "Луганська область": "luhansk",
  "Львівська область": "lviv",
  "Миколаївська область": "mykolaiv",
  "Одеська область": "odessa",
  "Полтавська область": "poltava",
  "Рівненська область": "rivne",
  "Сумська область": "sumy",
  "Тернопільська область": "ternopil",
  "Харківська область": "kharkiv",
  "Херсонська область": "kherson",
  "Хмельницька область": "khmelnytskyi",
  "Черкаська область": "cherkasy",
  "Чернівецька область": "chernivtsi",
  "Чернігівська область": "chernihiv",
  "місто Київ": "kyiv-city",
};
