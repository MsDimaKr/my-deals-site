// Пробный каталог: 5 товаров. Один товар = один блок { ... }.
// asin   - код товара из ссылки Amazon США (amazon.com/dp/КОД)
// wall, floor - светлый и тёмный тон студии, photos - имена фото на сервере Amazon, первое идёт на витрину
const SHOP = { tag: "mywebsi046f70-20" };

const PRODUCTS = [
  { asin: "B0DLYZ4188", brand: "Calvin Klein", who: "Женщинам", name: "Сумка Bianca", wall: "#f1ece7", floor: "#dfd5cb",
    text: "Вместительная сумка на каждый день: всё лежит по своим местам.",
    facts: ["Три отделения", "Веганская кожа", "Съёмный ремень и кошелёк для мелочи"],
    photos: ["61zLHMNIclL", "61PzQZ-zQLL", "61QuxgGf+gL", "61beMxlYLEL", "51WZeIEQPUL"] },
  { asin: "B0CLWNSL19", brand: "Columbia", who: "Мужчинам", name: "Ботинки Expeditionist Shield", wall: "#edeee9", floor: "#d5d8cd",
    text: "Зимние ботинки для снега, слякоти и скользких троп.",
    facts: ["Непромокаемые и дышащие", "Подкладка Omni-Heat отражает тепло", "Цепкая подошва Adapt Trax"],
    photos: ["71dRs9ro2ML", "71ZJSNgcWyL", "614b9peoI+L", "71VGqO4XJML", "711N+x8Q1jL", "61raqJ1QSVL"] },
  { asin: "B0CDC6LH5W", brand: "Garmin", who: "", name: "Часы Venu 3", wall: "#ebeef1", floor: "#d2d9df",
    text: "Умные часы, которые следят за сном, энергией и тренировками.",
    facts: ["До 14 дней без зарядки", "Больше 30 видов спорта", "Звонки прямо с запястья"],
    photos: ["51jJq4+8vOL", "51csM+t5vTL", "51opHf7PTVL", "51Au8IHWDQL", "41sRtenRRBL"] },
  { asin: "B092MXJFNS", brand: "Contigo", who: "", name: "Бутылка Cortland Chill 2.0", wall: "#efecf2", floor: "#dad4e1",
    text: "Холодная вода весь день, и ни капли в сумке.",
    facts: ["Держит холод до 24 часов", "Пить можно одной рукой", "Кнопка блокируется, носик закрыт"],
    photos: ["41sjgqPAd1L", "41l8nPMuY+L", "41qIsRv5D+L", "41UXVTBMG8L", "41eOM+s9v1L"] },
  { asin: "B0C8KJ1JXT", brand: "Calvin Klein", who: "Мужчинам", name: "Кроссовки Falconi", wall: "#eceae7", floor: "#d3cfca",
    text: "Белые кожаные кроссовки, которые подходят почти ко всему.",
    facts: ["Гладкая кожа", "Тиснёный логотип", "Мягкая стелька, шнуровка"],
    photos: ["51p8c0On8KL", "61pYCpIhskL", "51t71iXTBuL", "61dunXXDqQL", "51znUB5F9HL", "619Pc9lHs2L"] },
];
