export type CatArtOptions = {
  bg: string;
  fur: string;
  fur2?: string;
  inner?: string;
  lid?: string;
  whisk?: string;
  eye?: string;
  ears?: "normal" | "tuft" | "big" | "none";
  eyes?: "round" | "half" | "angry" | "teary" | "happy" | "closed" | "polite" | "wide";
  mouth?: "w" | "frown" | "smile" | "open" | "polite" | "gasp";
  extra?: "mess" | "banana" | "long" | "hat" | "glass" | "salad" | "notes" | "question";
  anim?: "spin" | "bounce" | "nod";
  stripes?: boolean;
  wrinkles?: boolean;
  blaze?: boolean;
  bare?: boolean;
  tears?: boolean;
};

export type Cat = {
  /** Стабильный идентификатор: используется в /api/gif/[cat] */
  id: string;
  name: string;
  meme: string;
  about: string;
  power: string;
  /** Мем-подпись с именем пользователя */
  caption: (name: string) => string;
  /** Базовые значения: наглость, хаос, милота, усталость */
  stats: [number, number, number, number];
  /** Запрос для поиска гифки в GIPHY */
  giphy: string;
  /** Запрос для ссылки «найти оригинал» */
  search: string;
  art: CatArtOptions;
};

export const STAT_NAMES = ["Наглость", "Хаос", "Милота", "Усталость"] as const;

export const CATS: Cat[] = [
  {
    id: "floppa",
    name: "Шлёпа",
    meme: "Каракал с тяжёлым взглядом, он же Big Floppa.",
    about: "Ты не суетишься. Заходишь в комнату, и все понимают, кто тут главный, хотя цель визита обычно еда.",
    power: "Смотреть так, что вопросы отпадают сами.",
    caption: (n) => `${n} — большой Шлёпа`,
    stats: [88, 35, 60, 55],
    giphy: "big floppa",
    search: "Big Floppa caracal",
    art: { bg: "#9BE3B0", fur: "#C98B5A", fur2: "#F0D9C0", ears: "tuft", eyes: "half", eye: "#D9C24A" },
  },
  {
    id: "table-cat",
    name: "Кот за столом",
    meme: "Белый кот перед тарелкой салата, на которого кричат.",
    about: "На тебя могут кричать сколько угодно. У тебя есть место за столом и лицо, которое ничего не признаёт.",
    power: "Невозмутимость в любом споре.",
    caption: (n) => `${n} не заказывает салат`,
    stats: [80, 30, 55, 40],
    giphy: "smudge cat salad",
    search: "Smudge cat salad meme",
    art: { bg: "#FF9EC4", fur: "#F7F4EE", fur2: "#fff", eyes: "half", eye: "#E2C94B", mouth: "frown", extra: "salad" },
  },
  {
    id: "natasha",
    name: "Кот из «Наташ, вставай»",
    meme: "Коты будят хозяйку, потому что уронили вообще всё.",
    about: "Там, где ты, что-то падает. Зато ты сообщаешь об этом честно, сразу и приводишь свидетелей.",
    power: "Ронять вещи и докладывать об этом вслух.",
    caption: (n) => `${n}, вставай, мы всё уронили`,
    stats: [70, 97, 65, 15],
    giphy: "cat knocking things over",
    search: "Наташ вставай мы всё уронили",
    art: { bg: "#8FD3FF", fur: "#9A9AA6", fur2: "#E3E3EA", eyes: "round", eye: "#F2C230", stripes: true, extra: "mess" },
  },
  {
    id: "vzhuh",
    name: "Вжух",
    meme: "Кот в колпаке волшебника: одно движение лапой, и готово.",
    about: "Ты решаешь проблемы одним движением. Иногда после этого появляются новые, но это уже следующий вжух.",
    power: "Вжух.",
    caption: (n) => `Вжух — и ты ${n}`,
    stats: [65, 75, 60, 20],
    giphy: "wizard cat",
    search: "Вжух кот мем",
    art: { bg: "#C4B5FF", fur: "#C9BFB2", fur2: "#F2ECE4", eyes: "round", eye: "#F2A43A", extra: "hat" },
  },
  {
    id: "yuy",
    name: "Ъуъ",
    meme: "Хмурый кот, который выражает недовольство одним звуком.",
    about: "Мир несовершенен, и ты это замечаешь первым делом. Ворчишь по делу, а внутри мягче, чем кажется.",
    power: "Одним «ъуъ» сказать больше, чем другие абзацем.",
    caption: (n) => `Ъуъ, ${n}, ъуъ`,
    stats: [60, 40, 35, 80],
    giphy: "angry cat",
    search: "ъуъ кот мем",
    art: { bg: "#FFAA6B", fur: "#7B6A5C", fur2: "#A89684", eyes: "angry", eye: "#E2C94B", mouth: "frown", whisk: "#fff" },
  },
  {
    id: "crying",
    name: "Плачущий котик",
    meme: "Кот с блестящими от слёз глазами, реакция на всё трогательное.",
    about: "Ты чувствуешь всё на полной громкости. Реклама про щенка, последняя пельмешка, добрый комментарий, и глаза уже мокрые.",
    power: "Растопить кого угодно одним взглядом.",
    caption: (n) => `${n} в порядке. Честно`,
    stats: [15, 30, 98, 60],
    giphy: "crying cat meme",
    search: "crying cat meme",
    art: { bg: "#8FD3FF", fur: "#EFE9DF", fur2: "#fff", eyes: "teary", eye: "#7A5A3A", mouth: "frown", tears: true },
  },
  {
    id: "polite",
    name: "Вежливый кот",
    meme: "Кот с натянутой, почти человеческой улыбкой.",
    about: "Ты улыбаешься, киваешь и говоришь «да, конечно». Что ты при этом думаешь, знает только эта улыбка.",
    power: "Пережить любое совещание с тем же лицом.",
    caption: (n) => `${n} вежливо улыбается`,
    stats: [35, 20, 70, 75],
    giphy: "polite cat",
    search: "polite cat Ollie",
    art: { bg: "#FFD84A", fur: "#B48A64", fur2: "#EAD7C0", eyes: "polite", mouth: "polite", stripes: true },
  },
  {
    id: "maxwell",
    name: "Максвелл",
    meme: "Чёрно-белый кот, который бесконечно крутится под музыку.",
    about: "Ты просто крутишься, и всем от этого спокойнее. Объяснить это невозможно, остановить тоже.",
    power: "Вращаться и ни о чём не думать.",
    caption: (n) => `${n} крутится как может`,
    stats: [40, 70, 80, 10],
    giphy: "maxwell cat spinning",
    search: "Maxwell spinning cat",
    art: { bg: "#9BE3B0", fur: "#2B2833", fur2: "#fff", eyes: "round", eye: "#B7D84A", blaze: true, whisk: "#fff", anim: "spin" },
  },
  {
    id: "happy",
    name: "Happy Happy Happy",
    meme: "Кот подпрыгивает под песенку «happy, happy, happy».",
    about: "Тебе хватает хорошей новости размером с крошку. Радуешься всем телом и заражаешь остальных.",
    power: "Прыгать от радости без видимой причины.",
    caption: (n) => `${n}: happy happy happy`,
    stats: [45, 80, 90, 5],
    giphy: "happy happy happy cat",
    search: "happy happy happy cat",
    art: { bg: "#FF9EC4", fur: "#E9A04B", fur2: "#FBE3C2", eyes: "happy", mouth: "smile", stripes: true, anim: "bounce" },
  },
  {
    id: "banana",
    name: "Банановый кот",
    meme: "Кот в костюме банана, который горько плачет.",
    about: "Ты выглядишь нелепо и страдаешь красиво. Костюм при этом не снимаешь из принципа.",
    power: "Оставаться бананом, когда тяжело.",
    caption: (n) => `${n} в костюме банана`,
    stats: [25, 55, 92, 65],
    giphy: "banana cat crying",
    search: "banana cat crying",
    art: { bg: "#C4B5FF", fur: "#F7F4EE", fur2: "#fff", ears: "none", eyes: "teary", eye: "#7A5A3A", mouth: "frown", tears: true, extra: "banana" },
  },
  {
    id: "huh",
    name: "Huh-кот",
    meme: "Кот, который оборачивается и говорит «huh?».",
    about: "Ты ничего не понимаешь и не скрываешь этого. Половина чата чувствует то же самое, просто молчит.",
    power: "Задать вопрос, который все боялись задать.",
    caption: (n) => `${n}: huh?`,
    stats: [30, 60, 70, 45],
    giphy: "huh cat",
    search: "huh cat meme",
    art: { bg: "#FFD84A", fur: "#8E8B94", fur2: "#D9D6DE", eyes: "wide", mouth: "gasp", extra: "question" },
  },
  {
    id: "bingus",
    name: "Бингус",
    meme: "Лысый сфинкс, которого интернет полюбил таким, какой есть.",
    about: "В тебе нет ничего лишнего, даже шерсти. Тебя либо обожают сразу, либо сначала привыкают, а потом обожают.",
    power: "Нравиться людям вопреки первому впечатлению.",
    caption: (n) => `${n}, мой любимый бингус`,
    stats: [50, 45, 75, 50],
    giphy: "bingus",
    search: "Bingus cat",
    art: { bg: "#9BE3B0", fur: "#E7B9A8", fur2: "#E7B9A8", inner: "#D9938A", ears: "big", eyes: "round", eye: "#6FB7E8", bare: true, wrinkles: true },
  },
  {
    id: "stepan",
    name: "Кот Степан",
    meme: "Полосатый кот, устало сидящий за столом с бокалом.",
    about: "Ты многое повидал и перестал удивляться. Сидишь, смотришь в одну точку, и в этой точке уместилась вся неделя.",
    power: "Вздыхать без единого звука.",
    caption: (n) => `${n} после понедельника`,
    stats: [45, 10, 55, 99],
    giphy: "stepan cat",
    search: "кот Степан",
    art: { bg: "#FFAA6B", fur: "#A6917A", fur2: "#E6DACB", eyes: "half", eye: "#B7C24A", stripes: true, extra: "glass" },
  },
  {
    id: "longcat",
    name: "Лонгкэт",
    meme: "Очень длинный белый кот, классика старого интернета.",
    about: "Тебя всегда больше, чем ожидали. Дотягиваешься и до верхней полки, и до сути вопроса.",
    power: "Быть длинным.",
    caption: (n) => `${n} длиннее, чем кажется`,
    stats: [35, 25, 72, 50],
    giphy: "longcat",
    search: "Longcat",
    art: { bg: "#FF9EC4", fur: "#F7F4EE", fur2: "#fff", eyes: "round", eye: "#6FB7E8", extra: "long" },
  },
  {
    id: "pop",
    name: "Pop Cat",
    meme: "Кот, который открывает рот с громким «поп».",
    about: "У тебя два состояния: рот закрыт и рот открыт. Переключаешься быстро и с удовольствием.",
    power: "Сказать «поп» в нужный момент.",
    caption: (n) => `${n} делает поп`,
    stats: [55, 85, 68, 10],
    giphy: "pop cat",
    search: "Pop Cat",
    art: { bg: "#8FD3FF", fur: "#D9C7B0", fur2: "#fff", eyes: "round", eye: "#4A3A2A", mouth: "open", blaze: true },
  },
  {
    id: "catjam",
    name: "CatJam",
    meme: "Белый кот, который качает головой в такт любой музыке.",
    about: "Ритм находит тебя везде: в наушниках, в стиральной машине, в дедлайне. Голова качается сама.",
    power: "Попадать в бит без подготовки.",
    caption: (n) => `${n} качает под бит`,
    stats: [40, 50, 78, 20],
    giphy: "catjam",
    search: "catJAM",
    art: { bg: "#C4B5FF", fur: "#F7F4EE", fur2: "#fff", eyes: "closed", extra: "notes", anim: "nod" },
  },
];

export const CAT_BY_ID = new Map(CATS.map((cat) => [cat.id, cat]));

export const searchUrl = (cat: Cat) =>
  "https://www.google.com/search?udm=2&q=" + encodeURIComponent(cat.search);
