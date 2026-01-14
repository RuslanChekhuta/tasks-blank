# Практическое задание: Архитектура и Стилизация

Коллега, пришло время разобрать твой `<монолит>` в `App.jsx` и превратить его в профессиональную структуру.

## Задача 1: Великое переселение (Folder Structure)
Твоя задача - создать структуру компонентов согласно правилу: "Одна папка - один компонент + один CSS файл".

Твое ТЗ:
- Создай папку `src/components`.
- Внутри создай две подпапки: `Header` и `ProfileCard`.
- Перенеси (или создай заново) логику компонентов из `App.jsx` в соответствующие файлы:
  - `src/components/Header/Header.jsx`
  - `src/components/ProfileCard/ProfileCard.jsx`
- В `App.jsx` должен остаться только импорт этих компонентов и их рендеринг.

## Задача 2: Изоляция стилей (CSS)
В React мы подключаем стили там, где они используются.

Твое ТЗ:
- Создай файл `src/components/ProfileCard/ProfileCard.css`.
- Напиши в нем класс `.profile-card`, который задает рамку, скругление углов (`border-radius`) и отступы.
- Импортируй этот CSS файл в `ProfileCard.jsx`.
- В файле `src/index.css` (глобальные стили) задай только базовый шрифт и цвет фона для всего `body`.

## Задача 3: Проверка на внимательность и настройка Git
Это критический момент для работы в команде.

Твое ТЗ:
- Переименуй файл `ProfileCard.jsx` в `profilecard.jsx` (с маленькой буквы).
- Выполни в терминале `git status`. Если Git пишет `nothing to commit`, значит, он игнорирует регистр.
- Решение проблемы (Senior Tip): чтобы Git начал замечать такие изменения, выполни команду:
  - `git config core.ignorecase false`
- Снова проверь `git status`. Теперь Git должен увидеть удаление старого файла и создание нового.
- Важно: исправь название обратно на `ProfileCard.jsx`, так как компоненты в React всегда именуются с большой буквы.

## Скелеты кода для работы

Файл `src/components/ProfileCard/ProfileCard.jsx`:
```jsx
// TODO: Импортируй стили ProfileCard.css
import "./ProfileCard.css";

function ProfileCard() {
    return (
        <div className="profile-card">
            <h2>Имя Пользователя</h2>
            <p>Статус: Активен</p>
        </div>
    );
}

export default ProfileCard;
```

Файл `src/App.jsx`:
```jsx
// TODO: Исправь пути импортов согласно новой структуре
import Header from "./components/Header/Header";
import ProfileCard from "./components/ProfileCard/ProfileCard";

function App() {
  return (
    <>
        <Header />
        <main>
            <ProfileCard />
        </main>
    </>
  );
}

export default App;
```

## Технический надзор (Критерии приемки)
- Пути импорта: в `App.jsx` пути должны быть относительными: `./components/Header/Header`.
- Именование CSS: названия CSS файлов совпадают с названиями компонентов.
- `className`: проверь, что нигде не остался атрибут `class`.
- Конфигурация: ты понимаешь, зачем нужна команда `git config core.ignorecase false`.
