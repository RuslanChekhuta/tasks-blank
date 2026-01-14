import WelcomeMessage from "./Welcome";

// 1. Создание элементов (Задание 1)
const headerElement = <h1>...</h1>;
// TODO: Добавь остальные элементы

// 3. Компонент через стрелочную функцию (Задание 3)
const AppStatus = () => {
  // TODO: Верни разметку статуса
};

function App() {
  return (
    <>
      {/* TODO: Выведи переменные-элементы через фигурные скобки */}
      {headerElement}

      {/* TODO: Выведи компонент WelcomeMessage как HTML-тег */}
      <WelcomeMessage />
    </>
  );
}

export default App;
