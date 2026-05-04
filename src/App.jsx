import Vitrine from "./componets/Vitrine.jsx";
import styles from  "./componets/Vitrine.module.css";

function app() {
    return(
        <>
        <div>
        <div className={styles.app} />
        <div className={styles.container} />
        <Vitrine />
        </div>
        </>
    )
}
export default app;