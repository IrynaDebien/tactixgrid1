import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import lightStyles from './Header.module.css';
import darkStyles from './HeaderDark.module.css';
import { ThemeContext } from '../../components/context/ThemeContext';

function Header() {
  const { theme } = useContext(ThemeContext);
  const styles = theme === 'dark' ? darkStyles : lightStyles;
  const navigate = useNavigate();

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const auth = localStorage.getItem('isAuthenticated') === 'true';
    const admin = localStorage.getItem('isAdmin') === 'true';
    const savedEmail = localStorage.getItem('email') || '';
    setIsAuthenticated(auth);
    setIsAdmin(admin);
    setEmail(savedEmail);
  }, []);

  function handleLogout() {
    setIsAuthenticated(false);
    setIsAdmin(false);
    setEmail('');
    localStorage.clear();
    console.log('Выход выполнен');
    navigate('/'); // возвращаем на главную
  }

  return (
    <div className={styles.grid1}>
      <div className={styles.grid11}>
        <h1 onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>TactixGrid</h1>
      </div>

      <div className={styles.grid12}>
        <input
          type="text"
          placeholder="Поиск..."
          className={styles.searchInput}
        />
      </div>

      <div className={styles.grid13}>
        <div className={styles.grid131}>
          <h4>{isAuthenticated ? email : 'ГОСТЬ'}</h4>
        </div>

        <div className={styles.grid132}>
          {isAuthenticated ? (
            <div className={styles.gridUserRow}>
              {isAdmin && <span className={styles.roleBadge}>А</span>}
              <button className={styles.miniButton1} onClick={handleLogout}>
                Выйти
              </button>
            </div>
          ) : (
            <div className={styles.gridUserRow}>
              <button
                className={styles.miniButton2}
                onClick={() => navigate('/Page8')}
              >
                Войти / Зарегистрироваться
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Header;
