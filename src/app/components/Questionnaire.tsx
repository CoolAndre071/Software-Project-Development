import { useState, useEffect, useRef, useCallback } from "react";
import { KoyashLogo } from "./KoyashLogo";

export interface QuestionnaireAnswers {
  skinType: string;
  budgetRange: string;
  ageRange: string;
  concerns: string[];
  morningFeel: string;
  lifestyle: string;
  stress: string;
  routinePreference: string;
  restrictions: string[];
  texturePreference: string;
  experienceLevel: string;
  valuePreference: string;
  storyMode?: "grandma";
  conversationSummary?: string;
}

interface QuestionnaireProps {
  onComplete: (answers: QuestionnaireAnswers) => void;
  onBack: () => void;
}

type Opt = { v: string; l: string };

type StageInput =
  | { kind: "prefill"; text: string; cta: string }
  | { kind: "choice"; id: string; opts: Opt[] }
  | { kind: "multi"; id: string; opts: Opt[] }
  | { kind: "end"; cta: string };

interface Stage {
  lines: string[];
  input: StageInput;
}

const stages: Stage[] = [
  // 0 — Opening
  {
    lines: [
      "Бабушка не стала доставать анкету. Она поставила на стол чай, подвинула к тебе старую тетрадку и сказала: «Ну-ка, милая, рассказывай всё по порядку».",
      "В этой тетрадке не бренды и не модные обещания, а маленькие истории про кожу: когда она устала, когда обиделась, когда ей просто дали слишком много всего сразу.",
    ],
    input: {
      kind: "prefill",
      text: "Бабуль, я опять купила средство для лица, а теперь не понимаю, зачем. Денег жалко, кожа всё равно ведёт себя как хочет, и я уже устала угадывать.",
      cta: "Ответить",
    },
  },
  // 1 — Emotional support
  {
    lines: [
      "Бабушка вздохнула не сердито, а понимающе: «Вот так многие и приходят — с красивой баночкой в руках и с ощущением, что кожа всё равно живёт своей жизнью».",
      "«Не будем сейчас искать виноватого. Ни тебя, ни очищалку, ни рекламу. Сначала разберёмся, какую историю рассказывает твоя кожа, а уже потом подберём ей спокойную косметичку».",
    ],
    input: {
      kind: "prefill",
      text: "Да, я будто собираю уход по чужим советам. Вроде покупаю хорошее, но в итоге не понимаю, что из этого правда моё.",
      cta: "Продолжить",
    },
  },
  // 2 — First choice: main concern
  {
    lines: [
      "Бабушка открыла первую страницу и провела пальцем по полям: «В любой истории есть то, с чего всё началось».",
      "«Если бы твоя кожа могла сама сесть с нами за чай, на что бы она пожаловалась первым делом?»",
    ],
    input: {
      kind: "choice",
      id: "concern",
      opts: [
        { v: "dry", l: "Она бы пожаловалась на сухость и стянутость" },
        { v: "oily", l: "Она бы пожаловалась на жирный блеск" },
        { v: "acne", l: "Она бы пожаловалась на высыпания" },
        { v: "redness", l: "Она бы пожаловалась на покраснение или раздражение" },
      ],
    },
  },
  // 3 — Skin behavior
  {
    lines: [
      "Бабушка кивнула и записала первую строчку. «Теперь посмотрим не на один случай, а на привычку кожи. Она ведь редко говорит один раз — обычно повторяет одно и то же разными способами».",
      "«Утром, после умывания, днём, вечером — у каждой кожи есть свой характер. Вспомни обычный день, не самый плохой и не самый праздничный».",
    ],
    input: {
      kind: "choice",
      id: "behavior",
      opts: [
        { v: "dry", l: "В обычный день она часто сухая и просит увлажнения" },
        { v: "oily", l: "В обычный день она больше жирнится, особенно днём" },
        { v: "combo", l: "В обычный день разные зоны лица ведут себя по-разному" },
        { v: "sensitive", l: "В обычный день она легко краснеет или реагирует" },
        { v: "unpredictable", l: "В обычный день она бывает непредсказуемой" },
        { v: "unsure", l: "В обычный день ничего такого не происходит" },
      ],
    },
  },
  // 4 — Age range
  {
    lines: [
      "Бабушка перевернула страницу и сразу улыбнулась: «Не пугайся, это не допрос про паспорт».",
      "«Просто кожа в разном возрасте просит разного ухода: где-то больше мягкости, где-то защиты, где-то аккуратнее с активами. Мне нужно понять, какую полку в тетрадке открыть».",
    ],
    input: {
      kind: "choice",
      id: "ageRange",
      opts: [
        { v: "18-24", l: "Открой страницу 18–24" },
        { v: "25-34", l: "Открой страницу 25–34" },
        { v: "35-44", l: "Открой страницу 35–44" },
        { v: "45+", l: "Открой страницу 45+" },
      ],
    },
  },
  // 4 — Story pause
  {
    lines: [
      "Пока чай остывал, бабушка рассказала свою любимую историю: «Одна девочка решила за один вечер стать очень ответственной и достала пенку, кислотный тоник, сыворотку, крем и маску».",
      "«А кожа сидела под этим пирогом из средств и думала: меня вообще спросили, хочу ли я всё это сразу?»",
    ],
    input: {
      kind: "prefill",
      text: "Да, это очень похоже на меня: хочется сделать всё правильно, а получается просто слишком много всего сразу.",
      cta: "Продолжить",
    },
  },
  // 5 — Routine style
  {
    lines: [
      "Бабушка закрыла тетрадку ладонью: «Запомни, уход должен помещаться в жизнь, а не только красиво выглядеть в чужом списке».",
      "«Если рутина слишком сложная, она быстро превращается в музей баночек. Поэтому выберем такой ритм, который ты правда сможешь повторять».",
    ],
    input: {
      kind: "choice",
      id: "routine",
      opts: [
        { v: "minimal", l: "Мне подойдёт минимальный уход на 2–3 средства" },
        { v: "basic", l: "Мне подойдёт базовый уход: очищение, увлажнение и защита" },
        { v: "full", l: "Я хочу собрать полноценный уход" },
        { v: "unsure", l: "Я пока не знаю, с чего начать" },
      ],
    },
  },
  // 6 — Care experience
  {
    lines: [
      "Потом бабушка прищурилась так, будто выбирала рецепт пирога: «Надо понять, насколько ты уже дружишь с уходом».",
      "«Одному человеку можно дать активы посмелее, а другому сначала нужен понятный базовый путь. Я не отправлю тебя сразу в лес, если ты только учишься держать карту».",
    ],
    input: {
      kind: "choice",
      id: "experienceLevel",
      opts: [
        { v: "beginner", l: "Я только начинаю разбираться в уходе" },
        { v: "middle", l: "Я уже немного разбираюсь в уходе" },
        { v: "advanced", l: "Я хорошо разбираюсь и не боюсь активов" },
      ],
    },
  },
  // 6 — Budget bridge prefill
  {
    lines: [
      "Бабушка достала из тетрадки маленькую закладку с надписью «деньги считать не стыдно».",
      "«Хороший уход не обязан стоить как отпуск. Я видела простые средства, которые честно работали, и дорогие баночки, где половина цены была за надежду».",
    ],
    input: {
      kind: "prefill",
      text: "Мне хочется собрать нормальную косметичку, но без ощущения, что ради крема я оставила в магазине половину бюджета на месяц.",
      cta: "Продолжить",
    },
  },
  // 7 — Budget choice
  {
    lines: [
      "«Вот поэтому бюджет — не мелочь», — сказала бабушка. «Если средство каждый раз напоминает о потраченных деньгах, радости от ухода не будет».",
      "«Выберем такой коридор, где косметичка остаётся заботой, а не подвигом».",
    ],
    input: {
      kind: "choice",
      id: "budget",
      opts: [
        { v: "low", l: "Мне спокойно выбирать средства до 1 000 ₽" },
        { v: "medium", l: "Мне комфортен бюджет 1 000–2 500 ₽" },
        { v: "high", l: "Я готова смотреть средства за 2 500–5 000 ₽" },
        { v: "any", l: "Бюджет для меня сейчас не главное" },
        { v: "unsure", l: "Я пока не знаю, какой бюджет выбрать" },
      ],
    },
  },
  // 8 — User values
  {
    lines: [
      "Бабушка не стала спрашивать, чего избегать. Сначала она посмотрела на пустую полку и решила понять, по какому принципу вообще собирать твою косметичку.",
      "Если представить, что на этой полке останутся только нужные средства, что для тебя важнее: разумная цена, минимум баночек, заметный результат, этичные бренды или приятный ритуал?",
    ],
    input: {
      kind: "choice",
      id: "valuePreference",
      opts: [
        { v: "balance", l: "Собирай её по балансу цены и качества" },
        { v: "minimal", l: "Собирай её минималистично: только необходимое" },
        { v: "result", l: "Собирай её с упором на результат" },
        { v: "ethics", l: "Собирай её с учётом vegan / cruelty-free" },
        { v: "luxury", l: "Собирай её как приятный люкс-ритуал" },
      ],
    },
  },
  // 8 — Education moment
  {
    lines: [
      "Бабушка постучала карандашом по тетрадке: «Есть одно правило, которое почти всегда спасает от лишних покупок».",
      "«Сначала три спокойных шага: мягко очистить, увлажнить, защитить. А уже потом, если кожа не спорит, можно добавлять активы и умные сыворотки».",
    ],
    input: {
      kind: "prefill",
      text: "То есть мне не нужно покупать всё из подборок, если у средства нет понятной роли в моей косметичке?",
      cta: "Продолжить",
    },
  },
  // 9 — Restrictions (multi-choice)
  {
    lines: [
      "Перед тем как что-то положить в косметичку, бабушка взяла красный карандаш: «Сначала вычеркнем то, что тебе не подходит».",
      "«У кого-то щёки горят от отдушки, кто-то избегает сильных кислот, кто-то выбирает vegan и cruelty-free. Это не капризы, а границы твоего ухода».",
      "«Отметь всё, чего лучше избегать. В хорошей косметичке важно не только то, что мы добавили, но и то, что вовремя не взяли».",
    ],
    input: {
      kind: "multi",
      id: "restrictions",
      opts: [
        { v: "allergens", l: "Лучше избегать аллергенов и раздражающих компонентов" },
        { v: "acids", l: "Лучше избегать сильных кислот" },
        { v: "fragrance", l: "Лучше избегать отдушек" },
        { v: "nonvegan", l: "Лучше избегать средств без vegan / cruelty-free" },
        { v: "unsure", l: "Я пока не знаю, чего лучше избегать" },
        { v: "none", l: "Ничего особенного избегать не нужно" },
      ],
    },
  },
  // 10 — Texture bridge prefill
  {
    lines: [
      "Бабушка уже почти закрыла тетрадку, но вдруг вспомнила: «Стой, есть ещё одна важная мелочь».",
      "«Средство может быть прекрасным по составу, но если оно липкое, тяжёлое или неприятное, рука к нему не потянется. А уход, которым не пользуешься, — это просто декор для ванной».",
    ],
    input: {
      kind: "prefill",
      text: "А ещё у меня бывает так: средство вроде хорошее, но ощущается так неприятно, что я потом просто перестаю им пользоваться.",
      cta: "Продолжить",
    },
  },
  // 11 — Texture choice
  {
    lines: [
      "«Текстура — это не каприз», — сказала бабушка и поставила рядом с тетрадкой крем для рук. «Это то, как средство будет жить с тобой каждый день».",
      "«Выберем ощущение, которое не будет раздражать ни кожу, ни настроение».",
    ],
    input: {
      kind: "choice",
      id: "texture",
      opts: [
        { v: "gel", l: "Мне приятнее лёгкие гели" },
        { v: "cream", l: "Мне приятнее кремовые текстуры" },
        { v: "serum", l: "Мне приятнее сыворотки" },
        { v: "nosticky", l: "Мне важно, чтобы не было липкости" },
        { v: "advice", l: "Я не знаю, посоветуй подходящую текстуру" },
      ],
    },
  },
  // 12 — Final story + end
  {
    lines: [
      "Бабушка посмотрела на записи и довольно кивнула: «Вот теперь это не набор случайных ответов, а история твоей кожи».",
      "«Я вижу, на что она жалуется, какой уход ты выдержишь в реальной жизни, какой бюджет не тревожит и что лучше не класть в корзину».",
      "«Сейчас соберём косметичку по этой истории — чтобы у каждого средства было своё место и понятная причина».",
    ],
    input: { kind: "end", cta: "Посмотреть мой уход" },
  },
];

type ChatSpeaker = "narrator" | "grandma" | "user";

interface ChatMsg {
  from: ChatSpeaker;
  text: string;
}

function lineToMessages(line: string): ChatMsg[] {
  const messages: ChatMsg[] = [];
  const quotePattern = /«([^»]+)»/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = quotePattern.exec(line)) !== null) {
    const before = line.slice(lastIndex, match.index).trim();
    if (before) {
      messages.push({ from: "narrator", text: before.replace(/[:—,.\s]+$/, "").trim() });
    }
    messages.push({ from: "grandma", text: match[1].trim() });
    lastIndex = match.index + match[0].length;
  }

  const after = line.slice(lastIndex).trim();
  if (after) {
    messages.push({ from: "narrator", text: after.replace(/^[-—,.\s]+/, "").trim() });
  }

  return messages.length > 0 ? messages.filter((message) => message.text.length > 0) : [{ from: "narrator", text: line }];
}

function linesToMessages(lines: string[]): ChatMsg[] {
  return lines.flatMap(lineToMessages);
}

function asSingleValue(val?: string | string[]): string {
  return Array.isArray(val) ? val.join(",") : String(val ?? "");
}

function getRestrictionStory(values: string[]): string[] {
  if (values.includes("none")) {
    return [
      "Бабушка отложила красный карандаш: «Хорошо, особых запретов нет. Значит, ничего специально вычёркивать не будем».",
      "«Но я всё равно не положу в косметичку средство только потому, что оно громко обещает чудо. Пусть каждое проходит через здравый смысл».",
      "Она почти закрыла тетрадку, но вдруг остановилась у маленькой пометки на полях: «Осталась одна важная бытовая вещь — ощущение на коже».",
    ];
  }

  if (values.includes("unsure")) {
    return [
      "Бабушка не стала качать головой: «Если не уверена, это тоже ответ. Тогда пойдём по более бережной дороге».",
      "«Я лучше не буду класть в корзину слишком спорные штуки. Сначала пусть кожа поживёт спокойно, а потом уже будем смотреть смелее».",
      "Она налила ещё немного чая и добавила: «Теперь вспомним не состав, а ощущение. Если средство неприятное, оно всё равно останется стоять без дела».",
    ];
  }

  const parts: string[] = [];
  if (values.includes("allergens")) parts.push("раздражающие компоненты");
  if (values.includes("acids")) parts.push("сильные кислоты");
  if (values.includes("fragrance")) parts.push("отдушки");
  if (values.includes("nonvegan")) parts.push("неподходящую этичность");

  return [
    `Бабушка взяла красный карандаш и аккуратно подписала: «Не кладём в косметичку ${parts.join(", ")}».`,
    "«Хорошая рекомендация — это не только что взять, но и что вовремя обойти стороной. Так кожа меньше спорит, а ты меньше жалеешь о покупке».",
    "Потом она поставила карандаш рядом с чашкой: «Теперь осталось понять, какие ощущения тебе приятны. Уход должен не только подходить, но и хотеться использовать».",
  ];
}

function getNextStageLines(
  nextIdx: number,
  raw: Record<string, string | string[]>,
  id?: string,
  val?: string | string[],
): string[] {
  const value = asSingleValue(val);

  if (id === "concern" && nextIdx === 3) {
    const stories: Record<string, string[]> = {
      dry: [
        "Бабушка сразу подвинула к тебе чашку поближе: «Если кожа тянет и просит мягкости, начнём не с активов, а с заботы о барьере».",
        "«Но сухость бывает разной: иногда она появляется после умывания, иногда держится весь день, а иногда кожа просто устала от слишком сильных средств».",
        "Она открыла страницу с пометкой «поведение кожи» и спросила: «В обычный день как она чаще всего себя ведёт?»",
      ],
      oily: [
        "Бабушка не испугалась слова «блеск»: «Жирность — это не враг, милая. Кожа просто слишком активно защищается».",
        "«Нам важно не высушить её до скрипа, а понять, когда и как появляется этот блеск: только днём, постоянно или вместе с другими сигналами».",
        "Она поставила блюдце с печеньем на середину стола: «Вспомни обычный день. Как кожа ведёт себя чаще всего?»",
      ],
      acne: [
        "Бабушка нахмурилась по-доброму: «С высыпаниями главное — не хватать всё подряд, будто тушишь пожар мокрым полотенцем».",
        "«Сначала посмотрим, есть ли рядом жирность, сухость, чувствительность или непредсказуемость. От этого зависит, какие средства не будут только злить кожу».",
        "Она перевернула страницу тетрадки: «Расскажи, какой характер у кожи в обычный день?»",
      ],
      redness: [
        "Бабушка сразу убрала подальше воображаемые «ядрёные» баночки: «Покраснение — это когда кожа просит говорить с ней тише».",
        "«Нам нужно понять, это постоянная чувствительность, реакция на уход или просто отдельные моменты. Тогда косметичка получится мягче».",
        "Она провела пальцем по строкам: «Как кожа чаще всего ведёт себя днём?»",
      ],
    };
    return stories[value] ?? stages[nextIdx].lines;
  }

  if (id === "behavior" && nextIdx === 4) {
    const stories: Record<string, string[]> = {
      dry: [
        "Бабушка записала: «Сухость не любит спешки. Ей нужны не подвиги, а вода, липиды и терпение».",
        "«Теперь я посмотрю, какая страница тетрадки подойдёт по возрасту. Не для оценок, а чтобы не дать коже совет из чужой главы жизни».",
      ],
      oily: [
        "Бабушка улыбнулась: «Если кожа жирнится днём, не будем её наказывать. Часто чем сильнее сушишь, тем громче она отвечает».",
        "«Теперь отметим возрастной диапазон — он поможет выбрать, насколько простой или активной делать косметичку».",
      ],
      combo: [
        "Бабушка рассмеялась: «Комбинированная кожа — это как дом, где на кухне жарко, а у окна прохладно. Одним одеялом всё не укрыть».",
        "«Посмотрим возрастную полку тетрадки, чтобы собрать уход гибко, но без лишних баночек».",
      ],
      sensitive: [
        "Бабушка стала говорить ещё тише: «Чувствительной коже нельзя приносить косметичку как шумный базар».",
        "«Я отмечу это жирно. А теперь выберем возрастной диапазон, чтобы аккуратно понять, какие задачи коже сейчас ближе».",
      ],
      unpredictable: [
        "Бабушка постучала ложечкой по чашке: «Если кожа непредсказуемая, начнём с простого, иначе мы не поймём, на что она реагирует».",
        "«Возрастная страница поможет не усложнить раньше времени. Откроем её?»",
      ],
      unsure: [
        "Бабушка довольно кивнула: «Ну и слава богу, что ничего такого. Спокойная кожа — это не повод набирать лишнее, а повод не мешать ей жить».",
        "«Тогда косметичка будет не спасательной операцией, а аккуратной поддержкой. Теперь посмотрим возрастную страницу, чтобы выбрать уместную базу».",
      ],
    };
    return stories[value] ?? stages[nextIdx].lines;
  }

  if (id === "ageRange" && nextIdx === 5) {
    const stories: Record<string, string[]> = {
      "18-24": [
        "Бабушка отметила возраст и достала печенье: «В этом возрасте часто хочется попробовать всё сразу, потому что вокруг слишком много советов».",
        "«Но кожа обычно благодарнее за мягкую базу, SPF и меньше экспериментов в один вечер. Сейчас расскажу, почему я не люблю косметические марафоны».",
      ],
      "25-34": [
        "Бабушка записала цифры и сказала: «Хороший возраст, чтобы перестать гоняться за чудом и собрать устойчивую базу».",
        "«Сейчас расскажу одну историю про девочку, которая решила стать очень ответственной и нанесла всё, что было в ванной».",
      ],
      "35-44": [
        "Бабушка кивнула: «Тут кожа часто уже ценит регулярность больше, чем случайные эксперименты».",
        "«Сейчас расскажу историю, почему даже хорошие средства могут мешать, если их слишком много и все сразу».",
      ],
      "45+": [
        "Бабушка мягко улыбнулась: «Здесь особенно важно не воевать с кожей, а поддерживать её — барьер, увлажнение, SPF, постепенность».",
        "«И потому сначала маленькая история про то, как слишком усердный уход иногда утомляет кожу сильнее, чем его отсутствие».",
      ],
    };
    return stories[value] ?? stages[nextIdx].lines;
  }

  if (id === "routine" && nextIdx === 7) {
    const stories: Record<string, string[]> = {
      minimal: [
        "Бабушка одобрительно поставила галочку: «Минимальный уход — это не мало. Это когда у каждого средства есть работа».",
        "«Теперь мне нужно понять, как давно ты в этом мире баночек. Тогда я не положу в маленькую косметичку слишком сложное средство».",
      ],
      basic: [
        "Бабушка улыбнулась: «Базовый уход — как хороший чайник: не кричит, но каждый день делает своё дело».",
        "«Теперь скажи, насколько ты уже привыкла к уходу. От этого зависит, будем ли мы добавлять что-то посмелее».",
      ],
      full: [
        "Бабушка подняла бровь: «Полноценную косметичку собрать можно, но я не разрешу ей превратиться в склад».",
        "«Сначала пойму твой опыт: если кожа уже знакома с активами, дам больше свободы, если нет — поведу осторожнее».",
      ],
      unsure: [
        "Бабушка мягко рассмеялась: «Не знать, с чего начать, — это честнее, чем купить десять средств наугад».",
        "«Тогда особенно важно понять твой опыт. Я начну с той ступеньки, на которой тебе будет спокойно».",
      ],
    };
    return stories[value] ?? stages[nextIdx].lines;
  }

  if (id === "experienceLevel" && nextIdx === 8) {
    const stories: Record<string, string[]> = {
      beginner: [
        "Бабушка сразу отодвинула дальнюю полку: «Начинающим не нужны косметические фейерверки. Сначала кожа должна привыкнуть к понятным шагам».",
        "Она достала закладку с надписью «бюджет»: «Теперь решим, сколько можно потратить без тревоги. Уход не должен оставлять тебя без ужина».",
      ],
      middle: [
        "Бабушка записала: «Средний опыт — значит, базу ты уже примерно понимаешь, но я всё равно не буду смешивать всё подряд».",
        "Она положила рядом с тетрадкой маленький кошелёк: «Теперь выберем спокойный бюджетный коридор».",
      ],
      advanced: [
        "Бабушка прищурилась: «Продвинутый опыт — это хорошо, только не будем путать смелость с перегрузом».",
        "Она открыла страницу про цены: «Если мы можем выбирать шире, всё равно будем выбирать разумно».",
      ],
    };
    return stories[value] ?? stages[nextIdx].lines;
  }

  if (id === "budget" && nextIdx === 10) {
    const stories: Record<string, string[]> = {
      low: [
        "Бабушка довольно кивнула: «Будем искать честные средства без переплаты за золотую крышечку».",
        "«Теперь решим, какой характер будет у косметички. Даже бюджетная полка может быть разной: минимальной, этичной, практичной или с упором на результат».",
      ],
      medium: [
        "Бабушка сказала: «Хороший коридор. Здесь часто можно найти и приятную текстуру, и рабочий состав, и не платить только за сказку на упаковке».",
        "«Теперь выберем главное правило косметички: что для тебя важнее всего, когда я буду ставить средства на полку?»",
      ],
      high: [
        "Бабушка не дала бюджету вскружить голову: «Если можем смотреть дороже, это не значит, что надо брать всё самое дорогое».",
        "«Теперь скажи, ради чего расширяем выбор: результата, приятного ритуала, этичности или просто лучшего баланса?»",
      ],
      any: [
        "Бабушка спрятала кошелёк обратно: «Раз бюджет не главный, главным станет смысл каждого средства».",
        "«Тогда выберем правило косметички: по чему мне решать, что достойно попасть на твою полку?»",
      ],
      unsure: [
        "Бабушка не стала торопить: «Если пока не знаешь, я буду держаться середины и не собирать корзину как для витрины».",
        "«А вот характер косметички выбрать всё равно нужно: она должна быть минимальной, результативной, этичной, приятной или сбалансированной?»",
      ],
    };
    return stories[value] ?? stages[nextIdx].lines;
  }

  if (id === "valuePreference" && nextIdx === 11) {
    const stories: Record<string, string[]> = {
      balance: [
        "Бабушка подписала на полке: «Цена и смысл должны дружить».",
        "«Тогда я не буду выбирать ни самое дешёвое просто потому, что дешёвое, ни самое дорогое просто потому, что красивое. А теперь — моё главное правило базы».",
      ],
      minimal: [
        "Бабушка убрала лишние воображаемые баночки обратно в буфет: «Минимализм любит порядок».",
        "«Тогда косметичка будет короткой, но не пустой. Сначала три спокойных шага — и только потом всё остальное».",
      ],
      result: [
        "Бабушка записала: «Результат — хорошо, но без обещаний превратить кожу в фарфор за одну ночь».",
        "«Чтобы результат не стал раздражением, начнём с базы, а активы будем добавлять только туда, где они правда нужны».",
      ],
      ethics: [
        "Бабушка поставила рядом маленький листочек: «Этичность тоже часть заботы. Уход должен подходить не только коже, но и твоим принципам».",
        "«Сейчас всё равно начнём с базы, а дальше будем смотреть на vegan и cruelty-free как на важный фильтр».",
      ],
      luxury: [
        "Бабушка улыбнулась: «Приятный ритуал — это тоже важно. Если средство радует, им легче пользоваться регулярно».",
        "«Но даже люкс должен работать, а не просто красиво стоять. Поэтому сначала база, потом удовольствие».",
      ],
    };
    return stories[value] ?? stages[nextIdx].lines;
  }

  if (id === "restrictions" && nextIdx === 13 && Array.isArray(val)) {
    return getRestrictionStory(val);
  }

  if (id === "texture" && nextIdx === 15) {
    const stories: Record<string, string[]> = {
      gel: [
        "Бабушка записала: «Лёгкие гели — значит, хочется свежести и чтобы средство быстро стало своим».",
        "Она посмотрела на все записи сразу: «Теперь я вижу не анкету, а твою историю — и могу собирать косметичку по ней».",
      ],
      cream: [
        "Бабушка кивнула: «Кремовые текстуры — это про уют и мягкость. Главное, чтобы уют не стал тяжёлым одеялом для кожи».",
        "Она собрала листы тетрадки в стопку: «Теперь из этой истории можно выбирать средства с понятной ролью».",
      ],
      serum: [
        "Бабушка подписала: «Сыворотки — точечный шаг, если хочется лёгкости и пользы без плотного слоя».",
        "Она провела пальцем по записям: «Теперь видно, какие средства должны попасть в косметичку и зачем».",
      ],
      nosticky: [
        "Бабушка понимающе поморщилась: «Липкость — это когда средство вроде хорошее, а пользоваться им не хочется. Такое на полку не просится».",
        "Она закрыла тетрадку: «Теперь соберём уход, который не будет спорить ни с кожей, ни с терпением».",
      ],
      advice: [
        "Бабушка сказала: «Тогда выберу текстуру как шарф на осень: чтобы было удобно, спокойно и по погоде».",
        "Она посмотрела на записи и улыбнулась: «История сложилась. Пора собирать косметичку».",
      ],
    };
    return stories[value] ?? stages[nextIdx].lines;
  }

  return stages[nextIdx].lines;
}

function mapToAnswers(raw: Record<string, string | string[]>): QuestionnaireAnswers {
  const concern = (raw.concern as string) ?? "";
  const behavior = (raw.behavior as string) ?? "";
  const restrictions = Array.isArray(raw.restrictions) ? raw.restrictions : [];

  let skinType = "normal";
  if (behavior === "dry" || concern === "dry") skinType = "dry";
  else if (behavior === "oily" || concern === "oily") skinType = "oily";
  else if (behavior === "combo") skinType = "combination";
  else if (behavior === "sensitive" || concern === "redness") skinType = "sensitive";

  let morningFeel = "comfortable";
  if (behavior === "dry" || concern === "dry") morningFeel = "tight";
  else if (behavior === "oily" || concern === "oily") morningFeel = "shiny";
  else if (behavior === "sensitive" || concern === "redness") morningFeel = "irritated";

  const concerns: string[] = [];
  if (skinType === "dry" || morningFeel === "tight") concerns.push("dryness");
  if (skinType === "oily") concerns.push("oiliness");
  if (concern === "acne") concerns.push("acne");
  if (concern === "redness" || behavior === "sensitive") concerns.push("redness");
  if (behavior === "unpredictable") concerns.push("dullness");

  const stress =
    behavior === "unpredictable" || concern === "acne"
      ? "high"
      : behavior === "sensitive" || concern === "redness"
      ? "moderate"
      : "low";

  const readableRestrictions =
    restrictions.length > 0 ? restrictions.join(", ") : "без отдельных ограничений";
  const conversationSummary = [
    "История пользователя: пришла за советом после неудачных покупок ухода и хочет спокойный подбор без ощущения лотереи.",
    `Сигналы кожи: concern=${concern || "unsure"}, behavior=${behavior || "unsure"}, skinType=${skinType}.`,
    `Комфорт ухода: routine=${(raw.routine as string) ?? "basic"}, experience=${(raw.experienceLevel as string) ?? "beginner"}, budget=${(raw.budget as string) ?? "unsure"}.`,
    `Ограничения и предпочтения: restrictions=${readableRestrictions}, texture=${(raw.texture as string) ?? "advice"}, value=${(raw.valuePreference as string) ?? "balance"}.`,
  ].join(" ");

  return {
    skinType,
    budgetRange: (raw.budget as string) ?? "",
    ageRange: (raw.ageRange as string) ?? "25-34",
    concerns: concerns.length > 0 ? concerns : ["balance"],
    morningFeel,
    lifestyle: "mixed",
    stress,
    routinePreference: (raw.routine as string) ?? "basic",
    restrictions,
    texturePreference: (raw.texture as string) ?? "advice",
    experienceLevel: (raw.experienceLevel as string) ?? "beginner",
    valuePreference: (raw.valuePreference as string) ?? "balance",
    storyMode: "grandma",
    conversationSummary,
  };
}

// ─── Sub-components ─────────────────────────────────────────────────────────

function NarratorAvatar() {
  return (
    <div
      style={{
        width: 32,
        height: 32,
        borderRadius: "50%",
        background: "rgba(143,168,130,0.25)",
        border: "1px solid rgba(45,80,22,0.2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden>
        <path d="M10 3 C10 3 6 6 6 9.5 C6 12.5 7.8 15 10 15 C12.2 15 14 12.5 14 9.5 C14 6 10 3 10 3Z" fill="#2D5016" fillOpacity="0.5" />
        <path d="M7 9 C8 7.5 9 7 10 7 C11 7 12 7.5 13 9" stroke="#2D5016" strokeWidth="0.8" strokeLinecap="round" fill="none" />
      </svg>
    </div>
  );
}

function GrandmaAvatar() {
  return (
    <div
      style={{
        width: 34,
        height: 34,
        borderRadius: "50%",
        background: "rgba(216,189,194,0.28)",
        border: "1px solid rgba(107,58,42,0.18)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        fontSize: "1.15rem",
      }}
      aria-hidden
    >
      👵🏻
    </div>
  );
}

function NarratorBubble({ text }: { text: string }) {
  return (
    <div className="flex items-end gap-2 mb-3">
      <NarratorAvatar />
      <div
        style={{
          background: "rgba(255,255,255,0.5)",
          border: "1px solid rgba(58,31,15,0.08)",
          borderRadius: "18px 18px 18px 4px",
          padding: "11px 15px",
          maxWidth: "78%",
          fontFamily: "'Inter', sans-serif",
          fontSize: "0.86rem",
          fontWeight: 400,
          lineHeight: 1.65,
          color: "var(--muted-foreground)",
          boxShadow: "0 1px 3px rgba(58,31,15,0.04)",
        }}
      >
        {text}
      </div>
    </div>
  );
}

function GrandmaBubble({ text }: { text: string }) {
  return (
    <div className="flex items-end gap-2 mb-3">
      <GrandmaAvatar />
      <div
        style={{
          background: "var(--card)",
          borderRadius: "4px 18px 18px 18px",
          padding: "12px 16px",
          maxWidth: "78%",
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "1.05rem",
          fontStyle: "normal",
          fontWeight: 400,
          lineHeight: 1.65,
          color: "var(--foreground)",
          boxShadow: "0 1px 3px rgba(58,31,15,0.07)",
        }}
      >
        {text}
      </div>
    </div>
  );
}

function UserBubble({ text }: { text: string }) {
  return (
    <div className="flex justify-end mb-3">
      <div
        style={{
          background: "var(--primary)",
          borderRadius: "18px 4px 18px 18px",
          padding: "10px 16px",
          maxWidth: "72%",
          fontFamily: "'Inter', sans-serif",
          fontSize: "0.875rem",
          fontWeight: 400,
          lineHeight: 1.6,
          color: "var(--primary-foreground)",
        }}
      >
        {text}
      </div>
    </div>
  );
}

function TypingIndicator({ speaker }: { speaker: Exclude<ChatSpeaker, "user"> }) {
  return (
    <div className="flex items-end gap-2 mb-3">
      {speaker === "grandma" ? <GrandmaAvatar /> : <NarratorAvatar />}
      <div
        style={{
          background: "var(--card)",
          borderRadius: "4px 18px 18px 18px",
          padding: "14px 18px",
          display: "flex",
          gap: "5px",
          alignItems: "center",
          boxShadow: "0 1px 3px rgba(58,31,15,0.07)",
        }}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "rgba(58,31,15,0.3)",
              display: "block",
              animation: `typingDot 1.2s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Main component ──────────────────────────────────────────────────────────

export function Questionnaire({ onComplete, onBack }: QuestionnaireProps) {
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [stageIdx, setStageIdx] = useState(0);
  const [pendingLines, setPendingLines] = useState<ChatMsg[]>(linesToMessages(stages[0].lines));
  const [inputReady, setInputReady] = useState(stages[0].lines.length === 0);
  const [isTyping, setIsTyping] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [multiSel, setMultiSel] = useState<string[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const isProcessing = useRef(false);

  // Auto-reveal grandma lines one by one
  useEffect(() => {
    if (inputReady || isProcessing.current) return;
    if (pendingLines.length === 0) {
      setInputReady(true);
      return;
    }

    isProcessing.current = true;
    setIsTyping(true);

    const delay = messages.length === 0 ? 500 : 750;
    const t = setTimeout(() => {
      const [first, ...rest] = pendingLines;
      setMessages((prev) => [...prev, first]);
      setIsTyping(false);
      setPendingLines(rest);
      isProcessing.current = false;
    }, delay);

    return () => {
      clearTimeout(t);
      isProcessing.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingLines, inputReady]);

  // Auto-scroll on every change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, inputReady]);

  const advance = useCallback(
    (userText: string, id?: string, val?: string | string[]) => {
      setMessages((prev) => [...prev, { from: "user", text: userText }]);
      const newAnswers = id ? { ...answers, [id]: val! } : answers;
      setAnswers(newAnswers);
      setMultiSel([]);

      const nextIdx = stageIdx + 1;
      if (nextIdx >= stages.length) {
        setTimeout(() => onComplete(mapToAnswers(newAnswers)), 400);
        return;
      }

      const nextLines = getNextStageLines(nextIdx, newAnswers, id, val);
      setStageIdx(nextIdx);
      isProcessing.current = false;

      if (nextLines.length === 0) {
        setPendingLines([]);
        setInputReady(true);
      } else {
        setPendingLines(linesToMessages(nextLines));
        setInputReady(false);
      }
    },
    [stageIdx, answers, onComplete]
  );

  const currentInput = inputReady ? stages[stageIdx].input : null;
  const progressPct = ((stageIdx + 1) / stages.length) * 100;

  return (
    <div
      style={{
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        background: "var(--background)",
        fontFamily: "'Inter', sans-serif",
        color: "var(--foreground)",
      }}
    >
      {/* Keyframe for typing dots */}
      <style>{`
        @keyframes typingDot {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.35; }
          30% { transform: translateY(-5px); opacity: 1; }
        }
      `}</style>

      {/* ── Header ─────────────────────────────────── */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 16px",
          borderBottom: "1px solid rgba(58,31,15,0.07)",
          background: "var(--background)",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <button
          onClick={onBack}
          style={{
            background: "none",
            border: "none",
            color: "var(--muted-foreground)",
            cursor: "pointer",
            fontSize: "0.8rem",
            fontFamily: "'Inter', sans-serif",
            padding: "4px 0",
            display: "flex",
            alignItems: "center",
            gap: 4,
          }}
        >
          ← Назад
        </button>

        <KoyashLogo height={52} />

        <div style={{ width: 52 }} /> {/* balance spacer */}
      </header>

      {/* Progress bar */}
      <div style={{ height: 2, background: "rgba(58,31,15,0.07)" }}>
        <div
          style={{
            height: "100%",
            width: `${progressPct}%`,
            background: "var(--primary)",
            transition: "width 0.5s ease",
          }}
        />
      </div>

      {/* ── Chat area ──────────────────────────────── */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "20px 16px 8px",
          maxWidth: 620,
          width: "100%",
          margin: "0 auto",
          boxSizing: "border-box",
        }}
      >
        {messages.map((msg, i) =>
          msg.from === "narrator" ? (
            <NarratorBubble key={i} text={msg.text} />
          ) : msg.from === "grandma" ? (
            <GrandmaBubble key={i} text={msg.text} />
          ) : (
            <UserBubble key={i} text={msg.text} />
          )
        )}

        {isTyping && <TypingIndicator speaker={pendingLines[0]?.from === "grandma" ? "grandma" : "narrator"} />}

        <div ref={bottomRef} style={{ height: 8 }} />
      </div>

      {/* ── Input area ─────────────────────────────── */}
      {currentInput && (
        <div
          style={{
            borderTop: "1px solid rgba(58,31,15,0.08)",
            background: "var(--background)",
            padding: "14px 16px 20px",
            maxWidth: 620,
            width: "100%",
            margin: "0 auto",
            boxSizing: "border-box",
          }}
        >
          {/* PREFILL */}
          {currentInput.kind === "prefill" && (
            <div>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.78rem",
                  color: "var(--muted-foreground)",
                  marginBottom: 8,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  fontWeight: 500,
                }}
              >
                Ваш ответ
              </p>
              <button
                onClick={() => advance(currentInput.text)}
                style={{
                  width: "100%",
                  textAlign: "left",
                  background: "rgba(45,80,22,0.07)",
                  border: "1px solid rgba(45,80,22,0.2)",
                  borderRadius: "16px 4px 16px 16px",
                  padding: "12px 16px",
                  cursor: "pointer",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.88rem",
                  color: "var(--foreground)",
                  lineHeight: 1.55,
                  fontWeight: 400,
                  marginBottom: 10,
                  transition: "background 0.15s, border-color 0.15s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(45,80,22,0.13)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(45,80,22,0.07)";
                }}
              >
                {currentInput.text}
              </button>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button
                  onClick={() => advance(currentInput.text)}
                  style={{
                    background: "var(--primary)",
                    color: "var(--primary-foreground)",
                    border: "none",
                    borderRadius: "2rem",
                    padding: "9px 22px",
                    fontSize: "0.85rem",
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    cursor: "pointer",
                    letterSpacing: "0.01em",
                  }}
                >
                  {currentInput.cta} →
                </button>
              </div>
            </div>
          )}

          {/* SINGLE CHOICE */}
          {currentInput.kind === "choice" && (
            <div>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.78rem",
                  color: "var(--muted-foreground)",
                  marginBottom: 10,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  fontWeight: 500,
                }}
              >
                Выберите один вариант
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {currentInput.opts.map((opt) => (
                  <button
                    key={opt.v}
                    onClick={() => advance(opt.l, currentInput.id, opt.v)}
                    style={{
                      textAlign: "left",
                      background: "var(--card)",
                      border: "1px solid rgba(58,31,15,0.1)",
                      borderRadius: "10px",
                      padding: "9px 14px",
                      cursor: "pointer",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.87rem",
                      color: "var(--foreground)",
                      lineHeight: 1.4,
                      fontWeight: 400,
                      transition: "background 0.12s, border-color 0.12s",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background = "rgba(45,80,22,0.08)";
                      (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(45,80,22,0.3)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background = "var(--card)";
                      (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(58,31,15,0.1)";
                    }}
                  >
                    {opt.l}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* MULTI CHOICE */}
          {currentInput.kind === "multi" && (
            <div>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.78rem",
                  color: "var(--muted-foreground)",
                  marginBottom: 10,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  fontWeight: 500,
                }}
              >
                Можно выбрать несколько
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 12 }}>
                {currentInput.opts.map((opt) => {
                  const selected = multiSel.includes(opt.v);
                  return (
                    <button
                      key={opt.v}
                      onClick={() =>
                        setMultiSel((prev) =>
                          prev.includes(opt.v)
                            ? prev.filter((v) => v !== opt.v)
                            : [...prev, opt.v]
                        )
                      }
                      style={{
                        background: selected ? "rgba(45,80,22,0.12)" : "var(--card)",
                        border: selected
                          ? "1px solid rgba(45,80,22,0.4)"
                          : "1px solid rgba(58,31,15,0.1)",
                        borderRadius: "20px",
                        padding: "7px 14px",
                        cursor: "pointer",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.82rem",
                        color: selected ? "var(--foreground)" : "var(--muted-foreground)",
                        fontWeight: selected ? 600 : 400,
                        transition: "all 0.12s",
                      }}
                    >
                      {selected ? "✓ " : ""}{opt.l}
                    </button>
                  );
                })}
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button
                  disabled={multiSel.length === 0}
                  onClick={() => {
                    const labels = multiSel
                      .map((v) => currentInput.opts.find((o) => o.v === v)?.l ?? v)
                      .join(", ");
                    advance(labels, currentInput.id, multiSel);
                  }}
                  style={{
                    background: multiSel.length > 0 ? "var(--primary)" : "rgba(58,31,15,0.15)",
                    color: multiSel.length > 0 ? "var(--primary-foreground)" : "var(--muted-foreground)",
                    border: "none",
                    borderRadius: "2rem",
                    padding: "9px 22px",
                    fontSize: "0.85rem",
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    cursor: multiSel.length > 0 ? "pointer" : "not-allowed",
                    transition: "all 0.15s",
                  }}
                >
                  Готово →
                </button>
              </div>
            </div>
          )}

          {/* END */}
          {currentInput.kind === "end" && (
            <div style={{ textAlign: "center", paddingTop: 4 }}>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "0.95rem",
                  fontStyle: "italic",
                  color: "var(--muted-foreground)",
                  marginBottom: 14,
                  lineHeight: 1.5,
                }}
              >
                KOYASH бережно собирает твой уход…
              </p>
              <button
                onClick={() => onComplete(mapToAnswers(answers))}
                style={{
                  background: "var(--primary)",
                  color: "var(--primary-foreground)",
                  border: "none",
                  borderRadius: "2rem",
                  padding: "12px 28px",
                  fontSize: "0.95rem",
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  cursor: "pointer",
                  letterSpacing: "0.01em",
                }}
              >
                {currentInput.cta}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
