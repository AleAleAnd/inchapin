import styles from './MenuBurger.module.scss'

export const MenuBurger = () => (
  <button className={styles.burger}>
    <div className={styles.burgerIcon}></div>
    <p className={styles.burgerText}>меню</p>
  </button>
)
