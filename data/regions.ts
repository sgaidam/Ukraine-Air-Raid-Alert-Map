export type RegionMeta = {
  id: string;
  nameEn: string;
  nameUk: string;
};

/** All 26 oblasts — IDs must match SVG paths in `data/ukraine-map-data.js`. */
export const REGIONS: RegionMeta[] = [
  { id: "cherkasy", nameEn: "Cherkasy Oblast", nameUk: "Черкаська область" },
  { id: "chernihiv", nameEn: "Chernihiv Oblast", nameUk: "Чернігівська область" },
  { id: "chernivtsi", nameEn: "Chernivtsi Oblast", nameUk: "Чернівецька область" },
  { id: "crimea", nameEn: "Crimea (AR Crimea)", nameUk: "Автономна Республіка Крим" },
  {
    id: "dnipropetrovsk",
    nameEn: "Dnipropetrovsk Oblast",
    nameUk: "Дніпропетровська область",
  },
  { id: "donetsk", nameEn: "Donetsk Oblast", nameUk: "Донецька область" },
  {
    id: "ivano-frankivsk",
    nameEn: "Ivano-Frankivsk Oblast",
    nameUk: "Івано-Франківська область",
  },
  { id: "kharkiv", nameEn: "Kharkiv Oblast", nameUk: "Харківська область" },
  { id: "kherson", nameEn: "Kherson Oblast", nameUk: "Херсонська область" },
  { id: "khmelnytskyi", nameEn: "Khmelnytskyi Oblast", nameUk: "Хмельницька область" },
  { id: "kirovohrad", nameEn: "Kirovohrad Oblast", nameUk: "Кіровоградська область" },
  { id: "kyiv", nameEn: "Kyiv Oblast", nameUk: "Київська область" },
  { id: "kyiv-city", nameEn: "Kyiv City", nameUk: "місто Київ" },
  { id: "luhansk", nameEn: "Luhansk Oblast", nameUk: "Луганська область" },
  { id: "lviv", nameEn: "Lviv Oblast", nameUk: "Львівська область" },
  { id: "mykolaiv", nameEn: "Mykolaiv Oblast", nameUk: "Миколаївська область" },
  { id: "odessa", nameEn: "Odessa Oblast", nameUk: "Одеська область" },
  { id: "poltava", nameEn: "Poltava Oblast", nameUk: "Полтавська область" },
  { id: "rivne", nameEn: "Rivne Oblast", nameUk: "Рівненська область" },
  { id: "sumy", nameEn: "Sumy Oblast", nameUk: "Сумська область" },
  { id: "ternopil", nameEn: "Ternopil Oblast", nameUk: "Тернопільська область" },
  { id: "vinnytsia", nameEn: "Vinnytsia Oblast", nameUk: "Вінницька область" },
  { id: "volyn", nameEn: "Volyn Oblast", nameUk: "Волинська область" },
  { id: "zakarpattia", nameEn: "Zakarpattia Oblast", nameUk: "Закарпатська область" },
  {
    id: "zaporizhia",
    nameEn: "Zaporizhzhia Oblast",
    nameUk: "Запорізька область",
  },
  { id: "zhytomyr", nameEn: "Zhytomyr Oblast", nameUk: "Житомирська область" },
];

export const REGIONS_BY_ID: Record<string, RegionMeta> = Object.fromEntries(
  REGIONS.map((r) => [r.id, r]),
);
