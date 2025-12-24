# Student Catalog SPA

**Student Catalog SPA** — это одностраничное веб-приложение (Single Page Application) на React для отображения, поиска и просмотра профилей студентов.

## 📋 Описание проекта

Приложение предоставляет:
- **Список студентов** с динамической пагинацией ("Показать еще")
- **Карточки студентов** с основной информацией (ФИО, группа, курс, GPA)
- **Страница профиля** студента со всеми деталями (контакты, адрес, курсы и оценки)
- **Плавная навигация** между списком и профилем через React Router
- **Адаптивный дизайн** на основе Bootstrap 5
- **Анимированные карточки** с эффектом fade-in и hover

## 🚀 Быстрый старт

### 1. Установка

Клонируйте репозиторий и установите зависимости:

```bash
git clone <your-repo-url>
cd student-catalog-spa
npm install
```

### 2. Запуск в режиме разработки

```bash
npm start
```

Приложение откроется в браузере по адресу `http://localhost:3000`.

### 3. Сборка для продакшена

```bash
npm run build
```

Собранные файлы будут в папке `build/`.

## 🏗️ Архитектура проекта

```
src/
├── components/
│   ├── StudentCard.jsx       # Компонент карточки студента
│   ├── StudentList.jsx       # Компонент списка с пагинацией
│   └── StudentDetail.jsx     # Компонент профиля студента
├── data/
│   └── students.js           # Массив данных 15 студентов
├── App.js                    # Главный компонент с Router
├── App.css                   # Стили приложения (минимальные)
├── index.css                 # Глобальные стили и анимации
└── index.js                  # Точка входа

public/
└── index.html                # HTML шаблон с Bootstrap CDN
```

## 📚 Ключевые компоненты

### StudentList.jsx — Пагинация

Реализована **динамическая пагинация** с использованием `useState` и `useEffect`:

```javascript
const [visibleCount, setVisibleCount] = useState(10); // Показывает первые 10
const [displayed, setDisplayed] = useState([]);

useEffect(() => {
  setDisplayed(students.slice(0, visibleCount)); // Срез массива
}, [visibleCount]);

const showMore = () => {
  setVisibleCount(prev => Math.min(prev + 10, students.length)); // +10 студентов
};
```

**Как это работает:**
- Начально отображаются первые 10 студентов
- Нажатие кнопки "Показать еще" увеличивает видимое количество на 10
- Кнопка скрывается, когда показаны все студенты
- Счётчик "Показано X из Y студентов" отслеживает прогресс

### StudentCard.jsx — Навигация и интерактивность

Использует `useNavigate` для перехода на профиль:

```javascript
import { useNavigate } from 'react-router-dom';

const StudentCard = ({ student }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/student/${student.id}`); // Переход на /student/:id
  };

  return <div onClick={handleClick}>...</div>;
};
```

**Особенности:**
- Клик на карточку навигирует на `/student/:id`
- Hover-эффект: карточка поднимается на 5px (`translateY(-5px)`)
- GPA отображается с цветовым кодом (зеленый ≥4, жёлтый ≥3, красный <3)

### StudentDetail.jsx — Маршруты и параметры

Получает ID студента из URL и отображает полный профиль:

```javascript
import { useParams, useNavigate } from 'react-router-dom';

const StudentDetail = () => {
  const { id } = useParams(); // Извлекает :id из URL
  const navigate = useNavigate();
  
  const student = students.find(s => String(s.id) === String(id));
  
  return (
    <div>
      {/* Двухколоночный макет с информацией и курсами */}
      <button onClick={() => navigate('/')}>Вернуться к списку</button>
    </div>
  );
};
```

**Функциональность:**
- Извлекает `id` из URL параметра
- Поиск студента в массиве данных
- Двухколоночный макет Bootstrap (слева изображение, справа информация)
- Таблица курсов с оценками и цветными бейджами
- Обработка случая, когда студент не найден

### App.js — React Router

Главный компонент с маршрутизацией:

```javascript
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <header>
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
          <Link className="navbar-brand" to="/">Student Catalog SPA</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<StudentList />} />
          <Route path="/student/:id" element={<StudentDetail />} />
        </Routes>
      </main>

      <footer>...</footer>
    </BrowserRouter>
  );
}
```

**Маршруты:**
- `/` — главная страница со списком студентов
- `/student/:id` — профиль студента по ID

## 🎨 Стили и анимации

### index.css — Глобальные стили

- **Box-sizing reset** — все элементы считают padding в ширину
- **Анимация fadeIn** — плавное появление карточек за 280ms
- **Утилиты:**
  - `.cursor-pointer` — cursor: pointer
  - `.shadow-sm` — лёгкая тень
  - `.fade-in` — применяет анимацию fadeIn
- **Адаптивные изображения** — responsive images для мобильных устройств

### Bootstrap 5

Приложение использует **Bootstrap 5.3.2** через CDN:
- Компоненты: navbar, card, button, table, badge, grid (row/col)
- Bootstrap Icons для иконок
- Утилиты: spacing, text colors, alignment

## 📦 Технологии

| Технология | Версия | Назначение |
|-----------|--------|-----------|
| **React** | 18.x | UI фреймворк |
| **React Router** | 6.x | Клиентская маршрутизация |
| **Bootstrap** | 5.3.2 | CSS фреймворк и компоненты |
| **Bootstrap Icons** | 1.10.5 | Иконки |
| **Create React App** | 5.x | Сборщик (Webpack) |

## 🌐 Деплой на Vercel

### Способ 1: Git интеграция (рекомендуется)

1. Создайте репозиторий на GitHub и загрузите код:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/your-username/student-catalog-spa.git
   git push -u origin main
   ```

2. Перейдите на [vercel.com](https://vercel.com)

3. Нажмите **"New Project"** и выберите ваш репозиторий

4. Vercel автоматически определит Create React App и настроит деплой:
   - **Framework**: React
   - **Build Command**: `npm run build`
   - **Output Directory**: `build/`

5. Нажмите **Deploy** — приложение будет доступно по URL типа `https://student-catalog-spa.vercel.app`

### Способ 2: Vercel CLI

```bash
npm install -g vercel
vercel
```

Следуйте инструкциям мастера деплоя.

### Переменные окружения

Если потребуются API ключи, добавьте их в Vercel Dashboard:
1. Project Settings → Environment Variables
2. Добавьте переменные (например, `REACT_APP_API_KEY`)
3. Пересоберите приложение

## 📝 Структура данных студента

Каждый студент содержит:

```javascript
{
  id: 1,
  fullName: "Алексей Смирнов",
  image: "https://randomuser.me/api/portraits/men/12.jpg",
  group: "ПИ-21-1",
  year: 2,
  gpa: 3.8,
  email: "a.smirnov21@university.example",
  phone: "+7 (495) 123-45-67",
  address: "Москва, ул. Тверская, д. 7, кв. 12",
  birthDate: "2002-04-18",
  courses: [
    { name: "Алгоритмы и структуры данных", grade: "A-" },
    { name: "Дискретная математика", grade: "B+" }
  ]
}
```

## 🎯 Возможные улучшения

- [ ] Добавить поиск и фильтрацию по группе/GPA
- [ ] Интеграция с REST API вместо локальных данных
- [ ] Сортировка студентов по имени, GPA, году
- [ ] Экспорт профиля в PDF
- [ ] Темная тема (Dark Mode)
- [ ] Аутентификация и личный кабинет
- [ ] Unit и E2E тесты (Jest, React Testing Library)

## 📄 Лицензия

MIT License — свободен для использования и модификации.

## 👤 Автор

Создано как учебный проект для демонстрации React и React Router.

---

**Запустить локально:** `npm install && npm start`  
**Собрать для продакшена:** `npm run build`  
**Задеплоить на Vercel:** Свяжите GitHub репозиторий с Vercel
