import React, { useContext, useState } from "react";
import lightStyles from './Page8.module.css';
import darkStyles from './Page8Dark.module.css';
import { ThemeContext } from '../../components/context/ThemeContext';
import { AuthContext } from '../../components/context/AuthContext';
import { useNavigate } from "react-router-dom";

function Page8() {
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);
  const { setIsAuthenticated } = useContext(AuthContext);
  const styles = theme === 'dark' ? darkStyles : lightStyles; 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Пожалуйста, заполните все поля.");
      return;
    }

    try {
      const response = await fetch("/api/account/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error("Ошибка авторизации");
      }

      const data = await response.json();

      localStorage.setItem("userId", data.id);
      localStorage.setItem("email", email);
      localStorage.setItem("isAuthenticated", "true");

      setIsAuthenticated(true);
      setEmail("");
      setPassword("");
      setError("");

      // ✅ надёжный переход после входа
      window.location.href = "/";
    } catch (err) {
      setError("Неверный email или пароль.");
    }
  };

  return (
    <div className={styles.grid3}>
      <div className={`${styles.gridLogin} ${theme === 'dark' ? styles.dark : ''}`}>
        <div className={styles.closeButton} onClick={() => navigate("/")}>
          ✖
        </div>

        <h2 className={styles.gridHeader}>Вход</h2>

        <form onSubmit={handleSubmit} className={styles.gridForm}>
          <div className={styles.gridRow}>
            <label>Email:</label>
            <input
              type="email"
              className={styles.input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className={styles.gridRow}>
            <label>Пароль:</label>
            <input
              type="password"
              className={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <div className={styles.alert}>{error}</div>}

          <button type="submit" className={styles.button}>Войти</button>
        </form>

        <button
          type="button"
          className={styles.button}
          onClick={() => navigate("/Page9")}
        >
          Регистрация
        </button>

        <p className={styles.gridFooter}>Авторизация сохраняется автоматически.</p>
      </div>
    </div>
  );
}

export default Page8;
