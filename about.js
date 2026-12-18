// ==========================================
// ЛАБОРАТОРНАЯ РАБОТА №12: МЕТОДЫ МАССИВОВ И ПОРТФОЛИО
// ==========================================

const themeToggleBtn = document.querySelector(".theme-toggle");

if (themeToggleBtn) {
  themeToggleBtn.disabled = false;
  themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
  });
}

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach((btn) => {
  btn.addEventListener("click", () => {
    const answer = btn.nextElementSibling;
    const icon = btn.querySelector(".faq-icon");
    const isExpanded = btn.getAttribute("aria-expanded") === "true";

    btn.setAttribute("aria-expanded", String(!isExpanded));

    if (answer) answer.hidden = isExpanded;
    if (icon) icon.textContent = isExpanded ? "+" : "−";
  });
});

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
  result = sortProjects(result, sortBy);

  renderProjects(result, limit);
  updateCounter(result.length);
  updateEmptyState(result);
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

    updateProjects();
  });
});

if (techSelect) {
  techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    limit = 4;
    updateProjects();
  });
}

if (sortSelect) {
  sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = 4;
    updateProjects();
  });
}

if (showMoreBtn) {
  showMoreBtn.addEventListener("click", showMore);
}

// Начальный вывод проектов
updateProjects();

// ==========================================
// ЛАБОРАТОРНАЯ РАБОТА №13
// ==========================================

// Задания 02–05. Поиск по названию, описанию и технологиям
const searchInput = document.getElementById("project-search");
const clearSearchButton = document.getElementById("clear-search");

if (searchInput) {
  searchInput.addEventListener("input", () => {
    query = searchInput.value;
    limit = 4;
    updateProjects();
  });
}

if (clearSearchButton && searchInput) {
  clearSearchButton.addEventListener("click", () => {
    searchInput.value = "";
    query = "";
    limit = 4;
    updateProjects();
    searchInput.focus();
  });
}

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
if (messageInput && messageCounter) {
  messageInput.addEventListener("input", () => {
    messageCounter.textContent =
      `${messageInput.value.length}/500`;
  });
}

// Задание 13. Проверка формы перед отправкой
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameValid = validateName();
    const emailValid = validateEmail();
    const phoneValid = validatePhone();
    const serviceValid = validateService();
    const messageValid = validateMessage();
    const agreementValid = validateAgreement();

    if (
      !(
        nameValid &&
        emailValid &&
        phoneValid &&
        serviceValid &&
        messageValid &&
        agreementValid
      )
    ) {
      if (formNote) {
        formNote.textContent =
          "Проверьте поля формы и исправьте ошибки.";

        formNote.classList.remove("success");
        formNote.classList.add("error");
      }

      return;
    }

    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData.entries());

    console.log("Данные формы:", data);

    if (formNote) {
      formNote.textContent =
        "Спасибо! Форма успешно проверена. Это учебная отправка без сервера.";

      formNote.classList.remove("error");
      formNote.classList.add("success");
    }

    contactForm.reset();

    [
      [nameInput, nameError],
      [emailInput, emailError],
      [phoneInput, phoneError],
      [serviceInput, serviceError],
      [messageInput, messageError]
    ].forEach(([input, error]) => {
      error.textContent = "";
      input.classList.remove("valid", "invalid");
      input.removeAttribute("aria-invalid");
    });

    agreementError.textContent = "";
    agreementInput.classList.remove("invalid");
    agreementInput.removeAttribute("aria-invalid");

    if (messageCounter) {
      messageCounter.textContent = "0/500";
    }
  });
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