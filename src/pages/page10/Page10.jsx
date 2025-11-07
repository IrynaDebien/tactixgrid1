import React, { useContext } from "react";
import lightStyles from "./Page10.module.css";
import darkStyles from "./Page10Dark.module.css";
import { ThemeContext } from "../../components/context/ThemeContext";

function Page10() {
      const { theme } = useContext(ThemeContext);
      const styles = theme === "dark" ? darkStyles : lightStyles;
    return (
        <>
            <div className={styles.grid3}>
                <div className={styles.grid31}><h2>задачи без дат</h2>
                </div>
                <div className={styles.grid32}>и10
                </div>
                <div className={styles.grid33}>р10
                </div>
                <div className={styles.grid34}>а10
                </div>
            </div>
        </>
    )
}

export default Page10