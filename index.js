// ===== ДАННЫЕ =====

// Топ-25 игроков
const topPlayers = [
  {
    id: 1,
    name: "Лионель Месси",
    position: "Нападающий",
    country: "Аргентина",
    club: "Интер Майами",
    rating: 93,
    goals: 821,
    assists: 357,
    value: 35,
    image: "./1.png"
  },
  {
    id: 2,
    name: "Криштиану Роналду",
    position: "Нападающий",
    country: "Португалия",
    club: "Ан-Наср",
    rating: 92,
    goals: 879,
    assists: 268,
    value: 30,
    image: "./1.png"
  },
  {
    id: 3,
    name: "Килиан Мбаппе",
    position: "Нападающий",
    country: "Франция",
    club: "ПСЖ",
    rating: 91,
    goals: 298,
    assists: 143,
    value: 180,
    image: "./1.png"
  },
  {
    id: 4,
    name: "Эрлинг Холанн",
    position: "Нападающий",
    country: "Норвегия",
    club: "Манчестер Сити",
    rating: 91,
    goals: 214,
    assists: 53,
    value: 180,
    image: "./1.png"
  },
  {
    id: 5,
    name: "Кевин Де Брюйне",
    position: "Полузащитник",
    country: "Бельгия",
    club: "Манчестер Сити",
    rating: 91,
    goals: 165,
    assists: 282,
    value: 70,
    image: "./1.png"
  },
  {
    id: 6,
    name: "Винисиус Жуниор",
    position: "Нападающий",
    country: "Бразилия",
    club: "Реал Мадрид",
    rating: 89,
    goals: 83,
    assists: 75,
    value: 150,
    image: "./1.png"
  },
  {
    id: 7,
    name: "Роберт Левандовски",
    position: "Нападающий",
    country: "Польша",
    club: "Барселона",
    rating: 90,
    goals: 634,
    assists: 142,
    value: 30,
    image: "./1.png"
  },
  {
    id: 8,
    name: "Гарри Кейн",
    position: "Нападающий",
    country: "Англия",
    club: "Бавария",
    rating: 90,
    goals: 402,
    assists: 97,
    value: 110,
    image: "./1.png"
  },
  {
    id: 9,
    name: "Мохаммед Салах",
    position: "Нападающий",
    country: "Египет",
    club: "Ливерпуль",
    rating: 90,
    goals: 315,
    assists: 123,
    value: 65,
    image: "./1.png"
  },
  {
    id: 10,
    name: "Неймар",
    position: "Нападающий",
    country: "Бразилия",
    club: "Аль-Хиляль",
    rating: 88,
    goals: 437,
    assists: 258,
    value: 45,
    image: "./1.png"
  },
  {
    id: 11,
    name: "Тони Кроос",
    position: "Полузащитник",
    country: "Германия",
    club: "Реал Мадрид",
    rating: 88,
    goals: 84,
    assists: 189,
    value: 20,
    image: "./1.png"
  },
  {
    id: 12,
    name: "Лука Модрич",
    position: "Полузащитник",
    country: "Хорватия",
    club: "Реал Мадрид",
    rating: 88,
    goals: 109,
    assists: 143,
    value: 10,
    image: "./1.png"
  },
  {
    id: 13,
    name: "Виридиан ван Дейк",
    position: "Защитник",
    country: "Нидерланды",
    club: "Ливерпуль",
    rating: 89,
    goals: 52,
    assists: 19,
    value: 35,
    image: "./1.png"
  },
  {
    id: 14,
    name: "Карим Бензема",
    position: "Нападающий",
    country: "Франция",
    club: "Аль-Иттихад",
    rating: 89,
    goals: 453,
    assists: 195,
    value: 25,
    image: "./1.png"
  },
  {
    id: 15,
    name: "Букайо Сака",
    position: "Нападающий",
    country: "Англия",
    club: "Арсенал",
    rating: 87,
    goals: 68,
    assists: 52,
    value: 120,
    image: "./1.png"
  },
  {
    id: 16,
    name: "Фил Фоден",
    position: "Полузащитник",
    country: "Англия",
    club: "Манчестер Сити",
    rating: 87,
    goals: 78,
    assists: 51,
    value: 130,
    image: "./1.png"
  },
  {
    id: 17,
    name: "Ян Облак",
    position: "Вратарь",
    country: "Словения",
    club: "Атлетико Мадрид",
    rating: 90,
    cleanSheets: 218,
    saves: 1287,
    value: 35,
    image: "./1.png"
  },
  {
    id: 18,
    name: "Эдерсон",
    position: "Вратарь",
    country: "Бразилия",
    club: "Манчестер Сити",
    rating: 89,
    cleanSheets: 187,
    saves: 892,
    value: 40,
    image: "./1.png"
  },
  {
    id: 19,
    name: "Трент Александер-Арнольд",
    position: "Защитник",
    country: "Англия",
    club: "Ливерпуль",
    rating: 87,
    goals: 18,
    assists: 81,
    value: 70,
    image: "./1.png"
  },
  {
    id: 20,
    name: "Альфонсо Дэвис",
    position: "Защитник",
    country: "Канада",
    club: "Бавария",
    rating: 85,
    goals: 7,
    assists: 28,
    value: 70,
    image: "./1.png"
  },
  {
    id: 21,
    name: "Эдер Милитан",
    position: "Защитник",
    country: "Аргентина",
    club: "Реал Мадрид",
    rating: 86,
    goals: 12,
    assists: 8,
    value: 70,
    image: "./1.png"
  },
  {
    id: 22,
    name: "Джейдон Санчо",
    position: "Нападающий",
    country: "Англия",
    club: "Манчестер Юнайтед",
    rating: 85,
    goals: 89,
    assists: 102,
    value: 50,
    image: "./1.png"
  },
  {
    id: 23,
    name: "Златан Ибрагимович",
    position: "Нападающий",
    country: "Швеция",
    club: "Завершил карьеру",
    rating: 85,
    goals: 573,
    assists: 226,
    value: 5,
    image: "./1.png"
  },
  {
    id: 24,
    name: "Джеймс Родригес",
    position: "Полузащитник",
    country: "Колумбия",
    club: "Сан-Паулу",
    rating: 84,
    goals: 126,
    assists: 143,
    value: 12,
    image: "./1.png"
  },
  {
    id: 25,
    name: "Мануэль Нойер",
    position: "Вратарь",
    country: "Германия",
    club: "Бавария",
    rating: 88,
    cleanSheets: 245,
    saves: 1100,
    value: 8,
    image: "./1.png"
  },
];

// Топ-10 клубов
const topClubs = [
  {
    id: 1,
    name: "Реал Мадрид",
    country: "Испания",
    founded: 1902,
    stadium: "Сантьяго Бернабеу",
    capacity: "81,044",
    trophies: { ucl: 14, league: 35, cup: 20 },
    history:
      "Самый титулованный клуб в истории футбола. Основан в 1902 году. Доминировал в европейском футбле в 1950-х, выиграв первые 5 Кубков европейских чемпионов.",
    legends:
      "Альфредо Ди Стефано, Ференц Пушкаш, Зинедин Зидан, Криштиану Роналду",
  },
  {
    id: 2,
    name: "Барселона",
    country: "Испания",
    founded: 1899,
    stadium: "Камп Ноу",
    capacity: "99,354",
    trophies: { ucl: 5, league: 27, cup: 31 },
    history:
      "Легендарный каталонский клуб, известный философией 'тики-така' и академией Ла Масия. Символ каталонской идентичности.",
    legends: "Йохан Круифф, Лионель Месси, Андрес Иньеста, Роналдиньо",
  },
  {
    id: 3,
    name: "Манчестер Юнайтед",
    country: "Англия",
    founded: 1878,
    stadium: "Олд Траффорд",
    capacity: "74,310",
    trophies: { ucl: 3, league: 20, cup: 12 },
    history:
      "Самый популярный футбольный клуб в мире. Эпоха сэра Алекса Фергюсона - золотой век клуба с 38 трофеями.",
    legends: "Джордж Бест, Бобби Чарльтон, Эрик Кантона, Дэвид Бекхэм",
  },
  {
    id: 4,
    name: "Бавария",
    country: "Германия",
    founded: 1900,
    stadium: "Альянц Арена",
    capacity: "75,000",
    trophies: { ucl: 6, league: 33, cup: 20 },
    history:
      "Самый успешный клуб Германии. Установил рекорд, выиграв 11 чемпионских титулов Бундеслиги подряд.",
    legends: "Франц Беккенбауэр, Герд Мюллер, Лотар Маттеус, Мануэль Нойер",
  },
  {
    id: 5,
    name: "Ливерпуль",
    country: "Англия",
    founded: 1892,
    stadium: "Энфилд",
    capacity: "53,394",
    trophies: { ucl: 6, league: 19, cup: 8 },
    history:
      "Легендарный клуб с уникальной атмосферой. Известен песней 'You'll Never Walk Alone' и страстными болельщиками.",
    legends: "Кенни Далглиш, Стивен Джеррард, Иан Раш, Мохаммед Салах",
  },
  {
    id: 6,
    name: "Милан",
    country: "Италия",
    founded: 1899,
    stadium: "Сан-Сиро",
    capacity: "80,018",
    trophies: { ucl: 7, league: 19, cup: 5 },
    history:
      "Один из самых титулованных клубов Италии. Известен легендарными защитными линиями и звездными составами.",
    legends: "Франко Барези, Паоло Мальдини, Марко ван Бастен, Андрей Шевченко",
  },
  {
    id: 7,
    name: "Ювентус",
    country: "Италия",
    founded: 1897,
    stadium: "Альянц Стадиум",
    capacity: "41,507",
    trophies: { ucl: 2, league: 36, cup: 14 },
    history:
      "Самый успешный клуб Италии. Известен как 'Старая Синьора'. Выиграл 9 чемпионских титулов подряд в 2010-х.",
    legends:
      "Алессандро Дель Пьеро, Мишель Платини, Джанлуиджи Буффон, Зинедин Зидан",
  },
  {
    id: 8,
    name: "Манчестер Сити",
    country: "Англия",
    founded: 1880,
    stadium: "Этихад",
    capacity: "53,400",
    trophies: { ucl: 1, league: 9, cup: 7 },
    history:
      "Современная футбольная сверхдержава. После покупки клуба в 2008 году инвестиции превратили Сити в одну из сильнейших команд мира.",
    legends: "Серхио Агуэро, Дэвид Силва, Кевин Де Брюйне, Венсан Компани",
  },
  {
    id: 9,
    name: "Челси",
    country: "Англия",
    founded: 1905,
    stadium: "Стэмфорд Бридж",
    capacity: "40,343",
    trophies: { ucl: 2, league: 6, cup: 8 },
    history:
      "Один из самых успешных английских клубов 21 века. После покупки Романом Абрамовичем в 2003 году стал постоянным претендентом на трофеи.",
    legends: "Фрэнк Лэмпард, Джон Терри, Дидье Дрогба, Петер Чех",
  },
  {
    id: 10,
    name: "ПСЖ",
    country: "Франция",
    founded: 1970,
    stadium: "Парк де Пренс",
    capacity: "47,929",
    trophies: { ucl: 0, league: 11, cup: 14 },
    history:
      "Самый богатый клуб Франции. После покупки катарскими инвесторами в 2011 году стал одной из самых звездных команд мира.",
    legends: "Златан Ибрагимович, Килиан Мбаппе, Эдинсон Кавани, Неймар",
  },
];

// История футбола
const footballHistory = [
  {
    year: 1863,
    title: "Основание Футбольной ассоциации",
    description:
      "В Лондоне основана первая Футбольная ассоциация, установившая единые правила игры.",
  },
  {
    year: 1904,
    title: "Основание ФИФА",
    description: "В Париже основана Международная федерация футбола (ФИФА).",
  },
  {
    year: 1930,
    title: "Первый чемпионат мира",
    description:
      "В Уругвае прошел первый чемпионат мира. Победила сборная Уругвая.",
  },
  {
    year: 1958,
    title: "Рождение Пеле",
    description:
      "17-летний Пеле выиграл свой первый чемпионат мира с Бразилией.",
  },
  {
    year: 1992,
    title: "Основание Лиги чемпионов",
    description:
      "Кубок европейских чемпионов реорганизован в Лигу чемпионов УЕФА.",
  },
  {
    year: 2005,
    title: "Чудо в Стамбуле",
    description:
      "Ливерпуль совершил одно из величайших камбэков, выиграв Лигу чемпионов после отставания 0:3.",
  },
  {
    year: 2022,
    title: "Триумф Месси",
    description: "Лионель Месси выиграл чемпионат мира с Аргентиной.",
  },
];

// ===== ИНИЦИАЛИЗАЦИЯ =====
document.addEventListener("DOMContentLoaded", function () {
  // Инициализация игроков
  initPlayers();

  // Инициализация клубов
  initClubs();

  // Инициализация поля
  initPitch();

  // Инициализация истории
  initHistory();

  // Инициализация фильтров
  initFilters();

  // Инициализация навигации
  initNavigation();
});

// ===== ИГРОКИ =====
function initPlayers() {
  const container = document.getElementById("players-container");

  topPlayers.forEach((player, index) => {
    const playerCard = document.createElement("div");
    playerCard.className = "player-card";
    playerCard.dataset.position = player.position;

    // Определяем, что показывать для вратарей
    const statsValue =
      player.position === "Вратарь" ? player.cleanSheets || "0" : player.goals;
    const statsLabel = player.position === "Вратарь" ? "Сухие матчи" : "Голы";
    const secondStatsValue =
      player.position === "Вратарь" ? player.saves || "0" : player.assists;
    const secondStatsLabel =
      player.position === "Вратарь" ? "Сейвы" : "Передачи";

    playerCard.innerHTML = `
            <div class="player-rank">${index + 1}</div>
            <div class="player-image">
                <img src="${player.image}" alt="image" />
            </div>
            <div class="player-info">
                <h3>${player.name}</h3>
                <div class="player-position">${player.position}</div>
                <div class="player-details">
                    <div><i class="fas fa-flag"></i> ${player.country}</div>
                    <div><i class="fas fa-shield-alt"></i> ${player.club}</div>
                    <div><i class="fas fa-star"></i> Рейтинг: ${player.rating}</div>
                </div>
                <div class="player-stats">
                    <div class="stat">
                        <div class="stat-value">${statsValue}</div>
                        <div class="stat-name">${statsLabel}</div>
                    </div>
                    <div class="stat">
                        <div class="stat-value">${secondStatsValue}</div>
                        <div class="stat-name">${secondStatsLabel}</div>
                    </div>
                    <div class="stat">
                        <div class="stat-value">${player.value}M</div>
                        <div class="stat-name">Стоимость</div>
                    </div>
                </div>
            </div>
        `;

    container.appendChild(playerCard);
  });
}

// ===== КЛУБЫ =====
function initClubs() {
  const tabsContainer = document.getElementById("clubs-tabs");
  const contentContainer = document.getElementById("clubs-content");

  topClubs.forEach((club, index) => {
    // Создаем вкладку
    const tab = document.createElement("button");
    tab.className = `club-tab ${index === 0 ? "active" : ""}`;
    tab.textContent = club.name;
    tab.dataset.clubId = club.id;
    tabsContainer.appendChild(tab);

    // Создаем контент
    const content = document.createElement("div");
    content.className = `club-content ${index === 0 ? "active" : ""}`;
    content.id = `club-${club.id}`;

    content.innerHTML = `
            <div class="club-header">
                <div class="club-logo">
                    <i class="fas fa-shield-alt"></i>
                </div>
                <div class="club-info">
                    <h3>${club.name}</h3>
                    <div class="club-details">
                        <div class="club-detail">
                            <i class="fas fa-flag"></i>
                            <span>${club.country}</span>
                        </div>
                        <div class="club-detail">
                            <i class="fas fa-calendar-alt"></i>
                            <span>Основан в ${club.founded}</span>
                        </div>
                        <div class="club-detail">
                            <i class="fas fa-stadium"></i>
                            <span>${club.stadium} (${club.capacity} мест)</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="club-history">
                <h4>История клуба</h4>
                <p>${club.history}</p>
                <h4>Легенды клуба</h4>
                <p>${club.legends}</p>
            </div>
            <div class="club-trophies">
                <div class="trophy">
                    <div class="trophy-count">${club.trophies.ucl}</div>
                    <div class="trophy-name">Лига Чемпионов</div>
                </div>
                <div class="trophy">
                    <div class="trophy-count">${club.trophies.league}</div>
                    <div class="trophy-name">Чемпионств</div>
                </div>
                <div class="trophy">
                    <div class="trophy-count">${club.trophies.cup}</div>
                    <div class="trophy-name">Кубков</div>
                </div>
            </div>
        `;

    contentContainer.appendChild(content);

    // Добавляем обработчик клика на вкладку
    tab.addEventListener("click", function () {
      // Убираем активный класс у всех вкладок и контента
      document
        .querySelectorAll(".club-tab")
        .forEach((t) => t.classList.remove("active"));
      document
        .querySelectorAll(".club-content")
        .forEach((c) => c.classList.remove("active"));

      // Добавляем активный класс текущей вкладке и контенту
      this.classList.add("active");
      document
        .getElementById(`club-${this.dataset.clubId}`)
        .classList.add("active");
    });
  });
}

// ===== ФУТБОЛЬНОЕ ПОЛЕ =====
function initPitch() {
  const pitch = document.getElementById("football-pitch");
  let showLines = true;
  let playerCount = 0;

  // Создаем элементы поля
  function createFieldElements() {
    const elements = [
      { class: "center-circle" },
      { class: "penalty-area left" },
      { class: "penalty-area right" },
      { class: "goal-area left" },
      { class: "goal-area right" },
      { class: "center-line" },
    ];

    elements.forEach((el) => {
      const element = document.createElement("div");
      element.className = el.class;
      pitch.appendChild(element);
    });
  }

  // Создаем игрока
  function createPlayer(x, y, type = "player") {
    playerCount++;
    const player = document.createElement("div");
    player.className = "field-player";

    // Выбираем цвет в зависимости от позиции
    let backgroundColor;
    switch (type) {
      case "goalkeeper":
        backgroundColor = "#ff3366";
        break;
      case "defender":
        backgroundColor = "#3366ff";
        break;
      case "midfielder":
        backgroundColor = "#33cc33";
        break;
      case "forward":
        backgroundColor = "#ffcc00";
        break;
      default:
        backgroundColor = "#1e3c72";
    }

    player.style.backgroundColor = backgroundColor;
    player.style.left = x + "%";
    player.style.top = y + "%";
    player.textContent = playerCount;

    // Делаем игрока перетаскиваемым
    makeDraggable(player);

    pitch.appendChild(player);
    return player;
  }

  // Делаем элемент перетаскиваемым
  function makeDraggable(element) {
    let isDragging = false;
    let offsetX, offsetY;

    element.addEventListener("mousedown", startDrag);
    element.addEventListener("touchstart", startDrag);

    function startDrag(e) {
      isDragging = true;
      const rect = element.getBoundingClientRect();

      if (e.type === "mousedown") {
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;
        document.addEventListener("mousemove", drag);
        document.addEventListener("mouseup", stopDrag);
      } else {
        const touch = e.touches[0];
        offsetX = touch.clientX - rect.left;
        offsetY = touch.clientY - rect.top;
        document.addEventListener("touchmove", drag);
        document.addEventListener("touchend", stopDrag);
      }

      e.preventDefault();
    }

    function drag(e) {
      if (!isDragging) return;

      let x, y;
      if (e.type === "mousemove") {
        x = e.clientX;
        y = e.clientY;
      } else {
        const touch = e.touches[0];
        x = touch.clientX;
        y = touch.clientY;
      }

      const pitchRect = pitch.getBoundingClientRect();
      const newX = ((x - offsetX - pitchRect.left) / pitchRect.width) * 100;
      const newY = ((y - offsetY - pitchRect.top) / pitchRect.height) * 100;

      // Ограничиваем движение в пределах поля
      if (newX >= 0 && newX <= 100 && newY >= 0 && newY <= 100) {
        element.style.left = newX + "%";
        element.style.top = newY + "%";
      }
    }

    function stopDrag() {
      isDragging = false;
      document.removeEventListener("mousemove", drag);
      document.removeEventListener("mouseup", stopDrag);
      document.removeEventListener("touchmove", drag);
      document.removeEventListener("touchend", stopDrag);
    }
  }

  // Инициализация поля
  createFieldElements();

  // Добавляем начальных игроков
  createPlayer(50, 10, "goalkeeper"); // Вратарь
  createPlayer(20, 30, "defender"); // Защитник
  createPlayer(80, 30, "defender"); // Защитник
  createPlayer(50, 50, "midfielder"); // Полузащитник
  createPlayer(40, 70, "forward"); // Нападающий
  createPlayer(60, 70, "forward"); // Нападающий

  // Обработчики кнопок
  document
    .getElementById("toggle-lines")
    .addEventListener("click", function () {
      showLines = !showLines;
      const lines = pitch.querySelectorAll(
        ".center-circle, .penalty-area, .goal-area, .center-line",
      );
      lines.forEach((line) => {
        line.style.display = showLines ? "block" : "none";
      });
      this.textContent = showLines ? "Скрыть линии" : "Показать линии";
    });

  document.getElementById("add-player").addEventListener("click", function () {
    const x = Math.floor(Math.random() * 70) + 15;
    const y = Math.floor(Math.random() * 70) + 15;
    const types = ["goalkeeper", "defender", "midfielder", "forward"];
    const type = types[Math.floor(Math.random() * types.length)];
    createPlayer(x, y, type);
  });

  document
    .getElementById("clear-players")
    .addEventListener("click", function () {
      const players = pitch.querySelectorAll(".field-player");
      players.forEach((player) => player.remove());
      playerCount = 0;

      // Добавляем начальных игроков обратно
      createPlayer(50, 10, "goalkeeper");
      createPlayer(20, 30, "defender");
      createPlayer(80, 30, "defender");
      createPlayer(50, 50, "midfielder");
      createPlayer(40, 70, "forward");
      createPlayer(60, 70, "forward");
    });

  document
    .getElementById("change-formation")
    .addEventListener("click", function () {
      // Очищаем поле
      const players = pitch.querySelectorAll(".field-player");
      players.forEach((player) => player.remove());
      playerCount = 0;

      // Выбираем случайную формацию
      const formations = [
        // 4-4-2
        [
          { x: 50, y: 10, type: "goalkeeper" },
          { x: 20, y: 30, type: "defender" },
          { x: 40, y: 30, type: "defender" },
          { x: 60, y: 30, type: "defender" },
          { x: 80, y: 30, type: "defender" },
          { x: 20, y: 50, type: "midfielder" },
          { x: 40, y: 50, type: "midfielder" },
          { x: 60, y: 50, type: "midfielder" },
          { x: 80, y: 50, type: "midfielder" },
          { x: 40, y: 70, type: "forward" },
          { x: 60, y: 70, type: "forward" },
        ],

        // 4-3-3
        [
          { x: 50, y: 10, type: "goalkeeper" },
          { x: 20, y: 30, type: "defender" },
          { x: 40, y: 30, type: "defender" },
          { x: 60, y: 30, type: "defender" },
          { x: 80, y: 30, type: "defender" },
          { x: 30, y: 50, type: "midfielder" },
          { x: 50, y: 50, type: "midfielder" },
          { x: 70, y: 50, type: "midfielder" },
          { x: 30, y: 70, type: "forward" },
          { x: 50, y: 70, type: "forward" },
          { x: 70, y: 70, type: "forward" },
        ],

        // 4-2-3-1
        [
          { x: 50, y: 10, type: "goalkeeper" },
          { x: 20, y: 30, type: "defender" },
          { x: 40, y: 30, type: "defender" },
          { x: 60, y: 30, type: "defender" },
          { x: 80, y: 30, type: "defender" },
          { x: 40, y: 50, type: "midfielder" },
          { x: 60, y: 50, type: "midfielder" },
          { x: 30, y: 60, type: "midfielder" },
          { x: 50, y: 60, type: "midfielder" },
          { x: 70, y: 60, type: "midfielder" },
          { x: 50, y: 80, type: "forward" },
        ],
      ];

      const randomFormation = Math.floor(Math.random() * formations.length);
      const formation = formations[randomFormation];
      formation.forEach((pos) => {
        createPlayer(pos.x, pos.y, pos.type);
      });

      // Обновляем текст кнопки с названием формации
      const formationNames = ["4-4-2", "4-3-3", "4-2-3-1"];
      this.textContent = `Схема: ${formationNames[randomFormation]}`;
    });

  // Добавляем игрока по клику на поле
  pitch.addEventListener("click", function (e) {
    if (
      e.target === pitch ||
      e.target.classList.contains("center-circle") ||
      e.target.classList.contains("penalty-area") ||
      e.target.classList.contains("goal-area") ||
      e.target.classList.contains("center-line")
    ) {
      const rect = pitch.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      createPlayer(x, y, "player");
    }
  });
}

// ===== ИСТОРИЯ =====
function initHistory() {
  const timeline = document.getElementById("history-timeline");

  footballHistory.forEach((event) => {
    const item = document.createElement("div");
    item.className = "timeline-item";

    item.innerHTML = `
            <div class="timeline-year">${event.year}</div>
            <div class="timeline-content">
                <h3>${event.title}</h3>
                <p>${event.description}</p>
            </div>
        `;

    timeline.appendChild(item);
  });
}

// ===== ФИЛЬТРЫ ИГРОКОВ =====
function initFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const playerCards = document.querySelectorAll(".player-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Убираем активный класс у всех кнопок
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      // Добавляем активный класс текущей кнопке
      this.classList.add("active");

      const filter = this.dataset.filter;

      // Показываем/скрываем игроков в зависимости от фильтра
      playerCards.forEach((card) => {
        if (filter === "all" || card.dataset.position === filter) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}

// ===== НАВИГАЦИЯ =====
function initNavigation() {
  // Плавная прокрутка
  document.querySelectorAll("nav a").forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        // Прокручиваем к секции
        window.scrollTo({
          top: targetSection.offsetTop - 80,
          behavior: "smooth",
        });

        // Обновляем активную ссылку
        document
          .querySelectorAll("nav a")
          .forEach((a) => a.classList.remove("active"));
        this.classList.add("active");
      }
    });
  });

  // Обновление активной ссылки при прокрутке
  window.addEventListener("scroll", function () {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll("nav a");

    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollY >= sectionTop - 100) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  });
}
