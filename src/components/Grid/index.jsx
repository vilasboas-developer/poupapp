import styles from './grid.module.css'

export const Grid = ({ children }) => {
  return <section className={styles.grid}>{children}</section>
}
