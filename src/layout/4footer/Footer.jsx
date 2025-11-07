import React, { useContext } from 'react';
import lightStyles from './Footer.module.css';
import darkStyles from './FooterDark.module.css';
import { ThemeContext } from '../../components/context/ThemeContext';

function Footer() {
  const { theme } = useContext(ThemeContext);
  const styles = theme === 'dark' ? darkStyles : lightStyles;

  return (
    <div className={styles.grid4}>
      <div className={styles.grid41}>© TactixGrid, 2025</div>
      <div className={styles.grid42}></div>
      <div className={styles.grid43}>Связаться: tactixgrid@gmail.com</div>
    </div>
  );
}

export default Footer;
