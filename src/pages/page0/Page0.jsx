import React, { useContext } from "react";
import lightStyles from "./Page0.module.css";
import darkStyles from "./Page0Dark.module.css";
import { ThemeContext } from "../../components/context/ThemeContext";
import ServerStatus from "../../components/ServerStatus";

function Page0() {
  const { theme } = useContext(ThemeContext);
  const styles = theme === "dark" ? darkStyles : lightStyles;

  return (
    <>
        <div className={styles.grid3}>
            <div className={styles.grid31}>Добро пожаловать в TactixGrid
            </div>
            <div className={styles.grid32}>
                <img src="/images/1a.png" alt="Фото 1" className={styles.imageCard} />
            </div>
            <div className={styles.grid33}>
                <img src="/images/1b.png" alt="Фото 2" className={styles.imageCard} />
            </div>
            <div className={styles.grid34}>Вы можете выбрать светлый или темный фон своего блокнота. 
                Функция "смайлики настроения" можно включить и отключить
                <ServerStatus />
            </div>
        </div>
    </>
  );
}

export default Page0;
