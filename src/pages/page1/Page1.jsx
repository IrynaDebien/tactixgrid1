import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import lightStyles from './Page1.module.css';
import darkStyles from './Page1Dark.module.css';
import { ThemeContext } from '../../components/context/ThemeContext'; // путь зависит от расположения Page1.jsx

function Page1() {
  const { theme, showEmojis } = useContext(ThemeContext);
  const styles = theme === 'dark' ? darkStyles : lightStyles;
  const navigate = useNavigate();

  const handleAddClick = () => {
    navigate("/page10");
  };

  return (
    <div className={styles.grid3}>
      <div className={styles.grid31}>
        <h2 className={styles.grid31h}>список задач на сегодня</h2>
      </div>

      <div className={styles.grid32}>
        <div className={styles.taskScroll}>
          {/* Здесь будет список задач */}
        </div>
        <div className={styles.grid32a} onClick={handleAddClick}>+</div>
      </div>

      <div className={styles.grid33}>
        <div className={styles.scrollArea}>
          {Array.from({ length: 24 }, (_, i) => (
            <div key={i} className={styles.hour}>
              {i.toString().padStart(2, '0')}:00
            </div>
          ))}
          <div className={styles.hourEmpty}></div>
        </div>

        {showEmojis && (
          <div className={styles.grid33a}>
            {[5, 4, 3, 2, 1].map((level) => (
              <span key={level} className={styles.grid33b}>
                {['', '😭', '😞', '😐', '🙂', '😁'][level]}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Page1;
