import React, { useContext } from 'react';
import lightStyles from './Page7.module.css';
import darkStyles from './Page7Dark.module.css';
import { ThemeContext } from '../../components/context/ThemeContext';

function Page7() {
  const { theme, setTheme, showEmojis, setShowEmojis } = useContext(ThemeContext);
  const styles = theme === "dark" ? darkStyles : lightStyles;

  return (
    <div className={styles.grid3}>
      <h2>Настройки</h2>

      <div className={styles.grid31}>
        <label>Тема:</label>
        <select value={theme} onChange={(e) => setTheme(e.target.value)} className={styles.select}>
          <option value="light" className={styles.optionLight}>Светлая</option>
          <option value="dark" className={styles.optionDark}>Тёмная</option>
        </select>
      </div>

      <div className={styles.grid32}>
        <label>Отображать смайлики:</label>
        <input
          type="checkbox"
          checked={showEmojis}
          onChange={(e) => setShowEmojis(e.target.checked)}
          className={styles.checkbox}
        />
      </div>

      <p className={styles.grid33}>Изменения сохраняются автоматически.</p>
    </div>
  );
}

export default Page7;
