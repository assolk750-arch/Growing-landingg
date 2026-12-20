// ==========================================
// ЛАБОРАТОРНАЯ РАБОТА №12
// ==========================================

// Задание 01. Массив проектов
const projects = [
  {
    id: 1,
    title: "Growing Landing",
    description: "Адаптивный лендинг портфолио с динамическим интерфейсом на JavaScript.",
    category: "landing",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 5,
    year: 2026,
    image: "images/project-1.svg"
  },
  {
    id: 2,
    title: "Nordic Studio",
    description: "Минималистичный промо-сайт архитектурной студии с сеткой работ.",
    category: "landing",
    technologies: ["HTML", "CSS"],
    rating: 4,
    year: 2024,
    image: "images/project-2.svg"
  },
  {
    id: 3,
    title: "Nomad Travel",
    description: "Лендинг горных туров по Кыргызстану с маршрутами и расписанием.",
    category: "landing",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 5,
    year: 2025,
    image: "images/project-3.svg"
  },
  {
    id: 4,
    title: "Coffee Craft",
    description: "Одностраничный сайт спешелти-кофейни с меню и картой проезда.",
    category: "landing",
    technologies: ["HTML", "CSS"],
    rating: 4,
    year: 2023,
    image: "images/project-4.svg"
  },
  {
    id: 5,
    title: "Smart Shop",
    description: "Интернет-магазин электроники с фильтрацией каталога и корзиной.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    rating: 5,
    year: 2026,
    image: "images/project-5.svg"
  },
  {
    id: 6,
    title: "Green Market",
    description: "Онлайн-витрина фермерских продуктов с расчётом стоимости доставки.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2025,
    image: "images/project-6.svg"
  },
  {
    id: 7,
    title: "BookStore KG",
    description: "Книжный интернет-магазин с подборками новинок и избранным.",
    category: "shop",
    technologies: ["HTML", "CSS", "React"],
    rating: 5,
    year: 2025,
    image: "images/project-7.svg"
  },
  {
    id: 8,
    title: "Minimal Wear",
    description: "Каталог базовой одежды с выбором размеров и просмотром карточек.",
    category: "shop",
    technologies: ["HTML", "CSS"],
    rating: 3,
    year: 2024,
    image: "images/project-8.svg"
  },
  {
    id: 9,
    title: "Pulse Task Manager",
    description: "Веб-приложение для планирования учебных задач и дедлайнов.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    rating: 5,
    year: 2026,
    image: "images/project-9.svg"
  },
  {
    id: 10,
    title: "Weather Forecast App",
    description: "Приложение прогноза погоды по городам с сохранением избранного.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2025,
    image: "images/project-10.svg"
  },
  {
    id: 11,
    title: "Finance Tracker",
    description: "Трекер личных доходов и расходов с подсчётом баланса по категориям.",
    category: "app",
    technologies: ["JavaScript", "React"],
    rating: 5,
    year: 2026,
    image: "images/project-11.svg"
  },
  {
    id: 12,
    title: "Quiz Trainer",
    description: "Интерактивный тренажёр тестов по веб-разработке с подсчётом баллов.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2024,
    image: "images/project-12.svg"
  }
];

// Задание 04. Названия проектов (map)
const projectTitles = projects.map((project) => project.title);

console.log("--- ЛР №12: Задание 04 (map) ---");
console.log(projectTitles);

// Задание 05. Проект по ID (find)
console.log("--- ЛР №12: Задание 05 (find) ---");

const existingProject = projects.find((project) => project.id === 5);

if (existingProject) {
  console.log("Найден проект с id=5:", existingProject.title, existingProject);
}

const missingProject = projects.find((project) => project.id === 999);

console.log("Поиск несуществующего id=999:", missingProject);

// Задание 06. Проверка технологии (some + includes)
console.log("--- ЛР №12: Задание 06 (some и includes) ---");

const hasReactProject = projects.some((project) =>
  project.technologies.includes("React")
);

const hasAngularProject = projects.some((project) =>
  project.technologies.includes("Angular")
);

console.log("Есть ли проект с React:", hasReactProject);
console.log("Есть ли проект с Angular:", hasAngularProject);

const topRatedTitles = projects
  .filter((project) => project.rating > 4)
  .map((project) => project.title);

console.log("Рейтинг > 4:", topRatedTitles);

// Задание 07. Создание карточки проекта
function createProjectCard(project) {
  const card = document.createElement("article");
  card.classList.add("project-card");

  const img = document.createElement("img");
  img.src = project.image;
  img.alt = project.title;
  img.classList.add("project-card__image");

  const body = document.createElement("div");
  body.classList.add("project-card__body");

  const topRow = document.createElement("div");
  topRow.classList.add("project-card__top");

  const rating = document.createElement("span");
  rating.classList.add("project-card__rating");
  rating.textContent = "★ " + project.rating + "/5";

  const year = document.createElement("span");
  year.classList.add("project-card__year");
  year.textContent = String(project.year);

  topRow.appendChild(rating);
  topRow.appendChild(year);

  const title = document.createElement("h3");
  title.classList.add("project-card__title");
  title.textContent = project.title;

  const desc = document.createElement("p");
  desc.classList.add("project-card__desc");
  desc.textContent = project.description;

  const techList = document.createElement("div");
  techList.classList.add("project-card__techs");

  project.technologies.forEach((tech) => {
    const tag = document.createElement("span");
    tag.classList.add("tech-tag");
    tag.textContent = tech;
    techList.appendChild(tag);
  });

  body.appendChild(topRow);
  body.appendChild(title);
  body.appendChild(desc);
  body.appendChild(techList);

  card.appendChild(img);
  card.appendChild(body);

  // ЛР №14, Задание 07. Кнопка «Избранное» (хранятся только ID проектов)
  const isFav = favorites.includes(project.id);
  const heart = document.createElement("button");
  heart.type = "button";
  heart.classList.add("favorite-btn");
  heart.dataset.favoriteId = String(project.id);
  heart.textContent = isFav ? "♥" : "♡";
  heart.setAttribute("aria-pressed", String(isFav));
  heart.setAttribute("aria-label", "Избранное: " + project.title);
  heart.addEventListener("click", () => toggleFavorite(project.id));
  card.appendChild(heart);

  return card;
}

// Задание 08. Динамический вывод проектов
function renderProjects(projectList, currentLimit = 4) {
  const listContainer = document.getElementById("projects-list");

  if (!listContainer) return;

  listContainer.textContent = "";

  const visibleProjects = projectList.slice(0, currentLimit);

  visibleProjects.forEach((project) => {
    const card = createProjectCard(project);
    listContainer.appendChild(card);
  });
}

// Задание 09. Фильтрация по категории
function filterProjects(projectList, selectedCategory = "all") {
  if (selectedCategory === "all") {
    return projectList;
  }

  return projectList.filter(
    (project) => project.category === selectedCategory
  );
}

// Задание 10. Фильтрация по технологии
function filterByTechnology(projectList, selectedTech = "all") {
  if (selectedTech === "all") {
    return projectList;
  }

  return projectList.filter((project) =>
    project.technologies.includes(selectedTech)
  );
}

// Задание 11. Сортировка
function sortProjects(projectList, selectedSort = "default") {
  const copy = [...projectList];

  switch (selectedSort) {
    case "name-asc":
      copy.sort((a, b) => a.title.localeCompare(b.title));
      break;

    case "name-desc":
      copy.sort((a, b) => b.title.localeCompare(a.title));
      break;

    case "rating-desc":
      copy.sort((a, b) => b.rating - a.rating);
      break;

    case "year-desc":
      copy.sort((a, b) => b.year - a.year);
      break;

    default:
      break;
  }

  return copy;
}

// Задание 15. Единое состояние приложения
let category = "all";
let technology = "all";
let sortBy = "default";
let query = "";
let limit = 4;

// Задание 12. Счётчик проектов
function updateCounter(foundCount) {
  const counterEl = document.getElementById("count");

  if (!counterEl) return;

  const shownCount = Math.min(foundCount, limit);

  counterEl.textContent =
    "Найдено: " + foundCount + " из " + projects.length +
    " • Показано: " + shownCount;
}

// Задание 14. Empty State
function updateEmptyState(filteredList) {
  const emptyStateEl = document.getElementById("empty-state");
  const showMoreButton = document.getElementById("show-more");

  const isEmpty = filteredList.length === 0;

  const emptyTextEl = document.getElementById("empty-state-text");

  if (emptyTextEl && isEmpty) {
    emptyTextEl.textContent =
      onlyFavorites && favorites.length === 0
        ? "В избранном пока ничего нет. Нажмите ♡ на карточке проекта, чтобы добавить его."
        : "По выбранным условиям совпадений нет. Попробуйте изменить поиск, фильтры или выбрать «Все».";
  }

  if (emptyStateEl) {
    emptyStateEl.classList.toggle("hidden", !isEmpty);
  }

  if (showMoreButton) {
    showMoreButton.classList.toggle(
      "hidden",
      limit >= filteredList.length
    );
  }
}

// Поиск проектов
function searchProjects(projectList, searchQuery = "") {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  if (!normalizedQuery) return projectList;

  return projectList.filter((project) =>
    project.title.toLowerCase().includes(normalizedQuery) ||
    project.description.toLowerCase().includes(normalizedQuery) ||
    project.technologies.some((tech) =>
      tech.toLowerCase().includes(normalizedQuery)
    )
  );
}

// Единая функция обновления интерфейса
function updateProjects() {
  let result = searchProjects(projects, query);

  result = filterProjects(result, category);
  result = filterByTechnology(result, technology);
  result = filterFavorites(result);
  result = sortProjects(result, sortBy);

  renderProjects(result, limit);
  updateCounter(result.length);
  updateEmptyState(result);
  updateFavoritesUI();
}

// Задание 13. Кнопка «Показать ещё»
function showMore() {
  limit += 4;
  updateProjects();
}

// Подключение обработчиков событий
const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.getElementById("tech");
const sortSelect = document.getElementById("sort");
const showMoreBtn = document.getElementById("show-more");

categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach((b) => b.classList.remove("active"));

    btn.classList.add("active");
    category = btn.dataset.category;
    limit = 4;

    saveFilters(); // ЛР №14, Задание 04
    updateProjects();
  });
});

if (techSelect) {
  techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    limit = 4;
    saveFilters(); // ЛР №14, Задание 04
    updateProjects();
  });
}

if (sortSelect) {
  sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = 4;
    saveFilters(); // ЛР №14, Задание 04
    updateProjects();
  });
}

if (showMoreBtn) {
  showMoreBtn.addEventListener("click", showMore);
}

// ==========================================
// ЛАБОРАТОРНАЯ РАБОТА №13
// ==========================================

// Поиск проектов (с Debounce) подключён в ЛР №14, Задание 11.
// Отправка формы (async/await) подключена в ЛР №14, Задание 13.

// Задание 06. Элементы формы
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("contact-name");
const emailInput = document.getElementById("contact-email");
const phoneInput = document.getElementById("contact-phone");
const serviceInput = document.getElementById("contact-service");
const messageInput = document.getElementById("contact-message");
const agreementInput = document.getElementById("contact-agreement");

const nameError = document.getElementById("error-name");
const emailError = document.getElementById("error-email");
const phoneError = document.getElementById("error-phone");
const serviceError = document.getElementById("error-service");
const messageError = document.getElementById("error-message");
const agreementError = document.getElementById("error-agreement");

const messageCounter = document.getElementById("message-counter");
const formNote = document.getElementById("form-note");

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

// Общая функция показа ошибок
function showResult(input, error, message) {
  if (!input || !error) return false;

  error.textContent = message;

  input.classList.toggle("invalid", message !== "");
  input.classList.toggle("valid", message === "");

  input.setAttribute("aria-invalid", String(message !== ""));

  return message === "";
}

// Задание 08. Проверка имени
function validateName() {
  const value = nameInput.value.trim();

  const valid =
    value.length >= 2 &&
    value.length <= 50 &&
    nameRe.test(value);

  return showResult(
    nameInput,
    nameError,
    valid ? "" : "Введите имя (2–50 букв), без цифр."
  );
}

// Задание 09. Проверка email
function validateEmail() {
  const valid = emailRe.test(emailInput.value.trim());

  return showResult(
    emailInput,
    emailError,
    valid ? "" : "Введите корректный email."
  );
}

// Задание 10. Проверка телефона
function validatePhone() {
  const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
  const valid = phoneRe.test(phone);

  return showResult(
    phoneInput,
    phoneError,
    valid ? "" : "Введите номер в формате +996 (700) 123-456."
  );
}

// Проверка выбранной услуги
function validateService() {
  const valid = serviceInput.value !== "";

  return showResult(
    serviceInput,
    serviceError,
    valid ? "" : "Выберите услугу."
  );
}

// Проверка сообщения
function validateMessage() {
  const value = messageInput.value.trim();

  const valid = value.length >= 10 && value.length <= 500;

  return showResult(
    messageInput,
    messageError,
    valid ? "" : "Сообщение должно содержать от 10 до 500 символов."
  );
}

// Проверка согласия
function validateAgreement() {
  const valid = agreementInput.checked;

  agreementError.textContent = valid ? "" : "Необходимо ваше согласие.";

  agreementInput.classList.toggle("invalid", !valid);

  agreementInput.setAttribute("aria-invalid", String(!valid));

  return valid;
}

// Задание 11. Маска телефона +996 (700) 123-456
if (phoneInput) {
  phoneInput.addEventListener("input", () => {
    let digits = phoneInput.value.replace(/\D/g, "");

    if (digits.startsWith("996")) {
      digits = digits.slice(3);
    }

    if (digits.startsWith("0")) {
      digits = digits.slice(1);
    }

    digits = digits.slice(0, 9);

    let formatted = digits ? `+996 (${digits.slice(0, 3)}` : "";

    if (digits.length > 3) {
      formatted += `) ${digits.slice(3, 6)}`;
    }

    if (digits.length > 6) {
      formatted += `-${digits.slice(6, 9)}`;
    }

    phoneInput.value = formatted;
  });
}

// Задание 12. Счётчик символов сообщения
function updateMessageCounter() {
  if (messageInput && messageCounter) {
    messageCounter.textContent = `${messageInput.value.length}/500`;
  }
}

if (messageInput && messageCounter) {
  messageInput.addEventListener("input", updateMessageCounter);
}

// Задание 14. Кнопки заказа услуг
const orderButtons = document.querySelectorAll(".service-order");

orderButtons.forEach((button) => {
  button.addEventListener("click", () => {
    serviceInput.value = button.dataset.service;

    document.getElementById("contact").scrollIntoView({
      behavior: "smooth"
    });

    nameInput.focus({ preventScroll: true });

    validateService();
  });
});

// ==========================================
// ЛАБОРАТОРНАЯ РАБОТА №14: JSON, STORAGE, ТАЙМЕРЫ И АСИНХРОННОСТЬ
// ==========================================

// Вспомогательные функции хранилища

// Вспомогательные функции хранилища. Обращение к Storage обёрнуто в try/catch:
// браузер может запретить доступ (приватный режим) или JSON может быть повреждён.
function storageGet(storage, key) {
  try {
    return storage.getItem(key);
  } catch (error) {
    console.warn("Хранилище недоступно:", error);
    return null;
  }
}

function storageSet(storage, key, value) {
  try {
    storage.setItem(key, value);
  } catch (error) {
    console.warn("Не удалось сохранить данные:", error);
  }
}

function storageRemove(storage, key) {
  try {
    storage.removeItem(key);
  } catch (error) {
    console.warn("Не удалось удалить данные:", error);
  }
}

// Чтение JSON из localStorage; если ключа нет или JSON повреждён — запасное значение
function loadJSON(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) ?? JSON.stringify(fallback));
  } catch (error) {
    console.warn(`Повреждённые данные в "${key}":`, error);
    return fallback;
  }
}

function saveJSON(key, value) {
  storageSet(localStorage, key, JSON.stringify(value));
}

// ----------------------------------------------------------
// ЛР №14 / ЗАДАНИЕ 01: JSON.stringify() и JSON.parse()
// ----------------------------------------------------------
// ЛР №14, Задание 01. Работа с JSON
console.log("--- ЛР №14: Задание 01 (JSON) ---");

const jsonProjects = JSON.stringify(projects);
const restored = JSON.parse(jsonProjects);

console.log(typeof jsonProjects, restored.length);
console.log("Тип JSON-строки:", typeof jsonProjects);
console.log("Тип после parse:", typeof restored, "Это массив:", Array.isArray(restored));
console.log("Проектов до stringify:", projects.length, "| после parse:", restored.length);

// ----------------------------------------------------------
// ЛР №14 / ЗАДАНИЕ 02: LocalStorage: все методы
// ----------------------------------------------------------

// ----------------------------------------------------------
// ЛР №14 / ЗАДАНИЕ 03: Сохранение темы
// ----------------------------------------------------------
// ЛР №14, Задание 03. Сохранение темы
const themeBtn = document.querySelector(".theme-toggle");
const themeIcon = themeBtn ? themeBtn.querySelector(".theme-icon") : null;

function applyTheme(dark) {
  document.body.classList.toggle("dark-theme", dark);

  if (themeIcon) themeIcon.textContent = dark ? "☀" : "☾";

  themeBtn.setAttribute("aria-pressed", String(dark));
}

if (themeBtn) {
  themeBtn.disabled = false;

  // Восстанавливаем тему при загрузке страницы
  applyTheme(storageGet(localStorage, "theme") === "dark");

  themeBtn.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark-theme");

    applyTheme(dark);
    storageSet(localStorage, "theme", dark ? "dark" : "light");
  });
}

// ----------------------------------------------------------
// ЛР №14 / ЗАДАНИЕ 04: Сохранение фильтров
// ----------------------------------------------------------
// ЛР №14, Задание 04. Сохранение фильтров одним объектом
function saveFilters() {
  saveJSON("filters", { category, technology, sortBy });
}

// Восстановление фильтров: допускаются только существующие значения
function restoreFilters() {
  const saved = loadJSON("filters", {});
  const filters = saved && typeof saved === "object" ? saved : {};

  const categories = [...categoryButtons].map((btn) => btn.dataset.category);
  const technologies = techSelect
    ? [...techSelect.options].map((option) => option.value)
    : [];
  const sorts = sortSelect
    ? [...sortSelect.options].map((option) => option.value)
    : [];

  if (categories.includes(filters.category)) category = filters.category;
  if (technologies.includes(filters.technology)) technology = filters.technology;
  if (sorts.includes(filters.sortBy)) sortBy = filters.sortBy;

  // Синхронизируем интерфейс с состоянием (State)
  categoryButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === category);
  });

  if (techSelect) techSelect.value = technology;
  if (sortSelect) sortSelect.value = sortBy;
}

restoreFilters();

// ----------------------------------------------------------
// ЛР №14 / ЗАДАНИЕ 05: Сохранение черновика
// ----------------------------------------------------------
// ЛР №14, Задание 05. Черновик сообщения (сохраняем только текст)
const DRAFT_KEY = "draft";

if (messageInput) {
  // Восстанавливаем текст и счётчик при загрузке
  messageInput.value = (storageGet(localStorage, DRAFT_KEY) ?? "").slice(0, 500);
  updateMessageCounter();

  // Сохраняем при каждом вводе
  messageInput.addEventListener("input", () => {
    storageSet(localStorage, DRAFT_KEY, messageInput.value);
  });
}

// ----------------------------------------------------------
// ЛР №14 / ЗАДАНИЕ 06: SessionStorage
// ----------------------------------------------------------
// Задание 06. Счётчик загрузок страницы в текущей вкладке (SessionStorage)
const storedVisits = Number(storageGet(sessionStorage, "visits") ?? 0);
const visits = (Number.isFinite(storedVisits) ? storedVisits : 0) + 1;

storageSet(sessionStorage, "visits", String(visits));
console.log("Загрузок страницы в этой вкладке:", visits);

const visitsEl = document.getElementById("visits-count");
if (visitsEl) visitsEl.textContent = String(visits);

// ----------------------------------------------------------
// ЛР №14 / ЗАДАНИЕ 07: Избранное: добавление и удаление
// ----------------------------------------------------------
// ЛР №14: избранное (только ID проектов) и режим «только избранные»
let onlyFavorites = false;

const projectIds = projects.map((project) => project.id);
let favorites = loadJSON("favorites", []);

favorites = Array.isArray(favorites)
  ? favorites.filter((id, index, list) =>
      projectIds.includes(id) && list.indexOf(id) === index
    )
  : [];

// ЛР №14, Задание 07. Добавление / удаление из избранного
function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter((item) => item !== id);
  } else {
    favorites.push(id);
  }

  saveJSON("favorites", favorites);
  updateProjects();

  // После перерисовки возвращаем фокус на сердечко (удобно для клавиатуры)
  const heartBtn = document.querySelector(`[data-favorite-id="${id}"]`);
  if (heartBtn) heartBtn.focus();
}

// ----------------------------------------------------------
// ЛР №14 / ЗАДАНИЕ 08: Избранное: фильтрация
// ----------------------------------------------------------
const favoritesBtn = document.getElementById("favorites-filter");
const favoritesCountEl = document.getElementById("favorites-count");

// ЛР №14, Задание 08. Фильтрация избранного (до подсчёта и renderProjects)
function filterFavorites(projectList) {
  return onlyFavorites
    ? projectList.filter((project) => favorites.includes(project.id))
    : projectList;
}

// Счётчик всех избранных ID и состояние кнопки «Избранное»
function updateFavoritesUI() {
  if (favoritesCountEl) {
    favoritesCountEl.textContent = String(favorites.length);
  }

  if (favoritesBtn) {
    favoritesBtn.classList.toggle("active", onlyFavorites);
    favoritesBtn.setAttribute("aria-pressed", String(onlyFavorites));
  }
}

// ЛР №14, Задание 08. Кнопка «Избранное»
if (favoritesBtn) {
  favoritesBtn.addEventListener("click", () => {
    onlyFavorites = !onlyFavorites;
    limit = 4;
    updateProjects();
  });
}

// ----------------------------------------------------------
// ЛР №14 / ЗАДАНИЕ 09–10: Автоматический слайдер и управление таймером
// ----------------------------------------------------------
// Данные отзывов (первый отзыв совпадает с разметкой в index.html)
const reviews = [
  {
    author: "Алексей Ковалёв",
    role: "Учебный ревьюер",
    initials: "АК",
    rating: 5,
    quote: "«Аккуратная вёрстка, внимательное отношение к деталям и понятная коммуникация на каждом этапе.»"
  },
  {
    author: "Мария Иванова",
    role: "Куратор курса",
    initials: "МИ",
    rating: 5,
    quote: "«Код читается легко, а интерфейс ведёт себя предсказуемо на экранах любого размера.»"
  },
  {
    author: "Данияр Сеитов",
    role: "Наставник по JavaScript",
    initials: "ДС",
    rating: 4,
    quote: "«Проект развивается шаг за шагом: от статичной вёрстки до живого интерфейса с данными.»"
  }
];

const reviewsSlider = document.getElementById("reviews-slider");
const reviewQuote = document.getElementById("review-quote");
const reviewAuthor = document.getElementById("review-author");
const reviewRole = document.getElementById("review-role");
const reviewAvatar = document.getElementById("review-avatar");
const reviewCounter = document.getElementById("review-counter");
const reviewStars = reviewsSlider ? reviewsSlider.querySelector(".review-stars") : null;
const prevReviewBtn = document.getElementById("prev-review");
const nextReviewBtn = document.getElementById("next-review");

let reviewIndex = 0;
let intervalId = null; // ID таймера автопрокрутки

function showReview(index) {
  const review = reviews[index];

  reviewIndex = index;
  reviewQuote.textContent = review.quote;
  reviewAuthor.textContent = review.author;
  reviewRole.textContent = review.role;
  reviewAvatar.textContent = review.initials;
  reviewCounter.textContent = `${index + 1} / ${reviews.length}`;

  reviewStars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
  reviewStars.setAttribute("aria-label", `Оценка ${review.rating} из 5`);
}

// Задание 09. Переход к следующему отзыву (после последнего — первый)
function nextSlide() {
  showReview((reviewIndex + 1) % reviews.length);
}

function prevSlide() {
  showReview((reviewIndex - 1 + reviews.length) % reviews.length);
}

// Задание 10. Управление таймером: интервал создаётся только один раз
function startSlider() {
  if (intervalId !== null) return;
  intervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
  clearInterval(intervalId);
  intervalId = null;
}

if (
  reviewsSlider && reviewQuote && reviewAuthor && reviewRole &&
  reviewAvatar && reviewCounter && reviewStars
) {
  showReview(0);

  if (nextReviewBtn) {
    nextReviewBtn.disabled = false;
    nextReviewBtn.addEventListener("click", nextSlide);
  }

  if (prevReviewBtn) {
    prevReviewBtn.disabled = false;
    prevReviewBtn.addEventListener("click", prevSlide);
  }

  // Пауза при наведении курсора и продолжение после ухода
  reviewsSlider.addEventListener("mouseenter", stopSlider);
  reviewsSlider.addEventListener("mouseleave", startSlider);

  startSlider();
}
// ----------------------------------------------------------
// ЛР №14 / ЗАДАНИЕ 11: Debounce для поиска
// ----------------------------------------------------------
// Задания 02–05. Поиск по названию, описанию и технологиям
const searchInput = document.getElementById("project-search");
const clearSearchButton = document.getElementById("clear-search");

// ЛР №14, Задание 11. Debounce: Rest собирает аргументы, Spread передаёт их в функцию
function debounce(fn, delay = 300) {
  let timerId;

  const debounced = (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);
  };

  // Отмена отложенного вызова (нужна при очистке поиска)
  debounced.cancel = () => clearTimeout(timerId);

  return debounced;
}

// Создаём один раз, а не при каждом input
const delayedUpdate = debounce(updateProjects, 300);

if (searchInput) {
  searchInput.addEventListener("input", () => {
    query = searchInput.value; // State обновляем сразу
    limit = 4;

    if (query.trim() === "") {
      // Поле очищено — результаты обновляем сразу, без задержки
      delayedUpdate.cancel();
      updateProjects();
      return;
    }

    delayedUpdate(); // откладываем только рендер
  });
}

if (clearSearchButton && searchInput) {
  clearSearchButton.addEventListener("click", () => {
    searchInput.value = "";
    query = "";
    limit = 4;
    delayedUpdate.cancel();
    updateProjects();
    searchInput.focus();
  });
}

// ----------------------------------------------------------
// ЛР №14 / ЗАДАНИЕ 12: Promise
// ----------------------------------------------------------
// ЛР №14, Задание 12. Promise: имитация отправки формы (без сервера и Fetch)
function sendForm(success = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (success) resolve("Заявка принята!");
      else reject(new Error("Ошибка отправки"));
    }, 2000);
  });
}

// Проверка обоих сценариев через then / catch / finally (смотрите консоль)
console.log("--- ЛР №14: Задание 12 (Promise) ---");

sendForm(true)
  .then((result) => console.log("[success=true] then:", result))
  .catch((err) => console.log("[success=true] catch:", err.message))
  .finally(() => console.log("[success=true] finally: завершено"));

sendForm(false)
  .then((result) => console.log("[success=false] then:", result))
  .catch((err) => console.log("[success=false] catch:", err.message))
  .finally(() => console.log("[success=false] finally: завершено"));

// ----------------------------------------------------------
// ЛР №14 / ЗАДАНИЕ 13: Асинхронная отправка формы
// ----------------------------------------------------------
// Для проверки на защите: true — всегда успех, false — всегда ошибка,
// null — случайный результат (примерно 70% успеха).
const FORCE_SEND_RESULT = null;

const FORM_NOTE_DEFAULT = formNote ? formNote.textContent : "";

function showFormNote(message, type) {
  if (!formNote) return;

  formNote.textContent = message;
  formNote.classList.remove("success", "error");

  if (type) formNote.classList.add(type);
}

// Сброс сообщений об ошибках и подсветки полей
function clearValidation() {
  [
    [nameInput, nameError],
    [emailInput, emailError],
    [phoneInput, phoneError],
    [serviceInput, serviceError],
    [messageInput, messageError]
  ].forEach(([input, error]) => {
    if (!input || !error) return;

    error.textContent = "";
    input.classList.remove("valid", "invalid");
    input.removeAttribute("aria-invalid");
  });

  if (agreementError) agreementError.textContent = "";

  if (agreementInput) {
    agreementInput.classList.remove("invalid");
    agreementInput.removeAttribute("aria-invalid");
  }
}

// ЛР №14, Задание 13. Асинхронная отправка формы (async/await, try/catch/finally)
let sending = false;

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    // Флаг отправки защищает от повторного submit
    if (sending) return;

    // Шесть проверок из лабораторной №13 (выполняются все, чтобы показать все ошибки)
    const checks = [
      validateName(),
      validateEmail(),
      validatePhone(),
      validateService(),
      validateMessage(),
      validateAgreement()
    ];

    if (!checks.every(Boolean)) {
      hideState();
      showFormNote("Проверьте поля формы и исправьте ошибки.", "error");
      return;
    }

    showFormNote(FORM_NOTE_DEFAULT, "");

    // FormData собираем до блокировки кнопки
    const data = Object.fromEntries(new FormData(contactForm).entries());
    console.log("Данные формы:", data);

    sending = true;
    setState("loading", "Отправляем...");

    try {
      const result = await sendForm(FORCE_SEND_RESULT ?? Math.random() > 0.3);

      // Успех: очищаем форму, ошибки, счётчик и черновик
      contactForm.reset();
      clearValidation();
      updateMessageCounter();
      storageRemove(localStorage, DRAFT_KEY);

      setState("success", result);
    } catch (err) {
      // Ошибка: данные и черновик остаются, повторная отправка доступна
      setState("error", err.message);
    } finally {
      sending = false;
      if (sendBtn) sendBtn.disabled = false;
    }
  });
}

// ----------------------------------------------------------
// ЛР №14 / ЗАДАНИЕ 14: Состояния интерфейса (Loading, Success, Error)
// ----------------------------------------------------------
// ЛР №14, Задание 14. Состояния интерфейса формы: Loading, Success, Error
const formStatus = document.getElementById("form-status");
const statusSpinner = formStatus ? formStatus.querySelector(".spinner") : null;
const statusText = document.getElementById("status-text");
const sendBtn = document.getElementById("send-btn");

function setState(type, message = "") {
  if (!formStatus) return;

  formStatus.classList.remove("loading", "success", "error");
  formStatus.classList.add(type);
  formStatus.hidden = false;

  if (statusSpinner) statusSpinner.hidden = type !== "loading";
  if (statusText) statusText.textContent = message;
  if (sendBtn) sendBtn.disabled = type === "loading";
}

function hideState() {
  if (formStatus) formStatus.hidden = true;
}

// ----------------------------------------------------------
// ЛР №14 / ЗАДАНИЕ 15: Финальное объединение и GitHub
// ----------------------------------------------------------
// git status → git add . → git commit -m "Complete laboratory work 14" → git push

// ==========================================
// ЗАПУСК: начальный вывод проектов (после восстановления всех данных)
// ==========================================
updateProjects();
