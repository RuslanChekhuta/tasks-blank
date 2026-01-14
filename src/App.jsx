import WelcomeMessage from "./Welcome";

// 1. Создание элементов (Задание 1)
const headerElement = <h1>Мой учебный проект</h1>;
const descriptionElement = <p>Я учусь создавать компоненты</p>;
const footerElement = <footer>2024 (c) React Mentor</footer>;

function App() {
  return (
    <>
      {headerElement}
      {descriptionElement}
      {footerElement}

      <WelcomeMessage />
    </>
  );
}

export default App;
