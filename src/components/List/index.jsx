import styles from './list.module.css'

export const List = ({ children }) => {
  return (
    <ul className={styles.list}>
      {children}
    </ul>
  )
}
