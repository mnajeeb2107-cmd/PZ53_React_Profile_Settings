import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [notifications, setNotifications] = useState(false);

  const displayName = name.trim() ? name : "Гость";

  return (
    <main className="shell">
      <p className="eyebrow"></p>
      <h1>Настройки профиля</h1>
      <section className={darkMode ? "panel profile dark" : "panel profile"}>
        <h2>Здравствуйте, {displayName}!</h2>

        <div className="field">
          <label htmlFor="name">Ваше имя</label>

          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Например, Татьяна"
          />
        </div>
        <div className="field">
          <label>
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
            />{" "}
            Получать уведомления — {notifications ? "Включены" : "Выключены"}
          </label>
        </div>

        <div className="toolbar">
          <button onClick={() => setDarkMode((prev) => !prev)}>
            Сменить тему
          </button>
          <button
            className="secondary"
            onClick={() => setShowDetails((prev) => !prev)}
          >
            {showDetails ? "Скрыть" : "Подробнее"}
          </button>
        </div>
        {showDetails && (
          <p className="muted">
            Тема: {darkMode ? "тёмная" : "светлая"}
          </p>
        )}
      </section>
    </main>
  );
}
