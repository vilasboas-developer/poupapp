import styles from './card.module.css'

export const Card = ({ children }) => {
  return <div className={styles.card}>{children}</div>
}

export const CardHeader = ({ children }) => {
  return <header className={styles.header}>{children}</header>
}

export const CardBody = ({ children }) => {
  return <div className={styles.body}>{children}</div>
}

Card.Header = CardHeader
Card.Body = CardBody

export default Card
