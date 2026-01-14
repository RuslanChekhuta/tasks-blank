const AppStatus = () => {
  return <span>Статус: Обучение в процессе</span>;
};

function WelcomeMessage() {
  return (
    <div>
      <h2>Добро пожаловать!</h2>
      <hr />
      <AppStatus />
    </div>
  );
}

export default WelcomeMessage;
