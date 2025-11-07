import React, { useContext } from 'react';
import lightStyles from './Aside.module.css';
import darkStyles from './AsideDark.module.css';
import { ThemeContext } from '../../components/context/ThemeContext';
import { Link } from 'react-router-dom';

function Aside() {
  const { theme } = useContext(ThemeContext);
  const styles = theme === 'dark' ? darkStyles : lightStyles;

  return (
    <aside className={styles.grid2}>
      <div className={styles.grid2a}>СОДЕРЖАНИЕ</div>

      <Link to="/Page0" className={styles.grid20}>Home</Link>
      <Link to="/Page1" className={styles.grid21}>Мой день</Link>
      <Link to="/Page2" className={styles.grid22}>Важно</Link>
      <Link to="/Page3" className={styles.grid23}>Запланировано</Link>
      <Link to="/Page4" className={styles.grid24}>Задачи</Link>
      <Link to="/Page5" className={styles.grid25}>Мои списки</Link>

      <div className={styles.divider1}></div>

      <Link to="/Page6" className={styles.grid26}>Статистика</Link>

      <div className={styles.divider2}></div>

      <Link to="/Page7" className={styles.grid27}>⚙️ Настройки</Link>
    </aside>
  );
}

export default Aside;
