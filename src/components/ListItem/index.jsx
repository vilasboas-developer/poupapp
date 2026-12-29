import styles from './list-item.module.css'

const formater = Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export const ListItem = ({ item, type }) => {
  const detailsAdditionalClassName =
    item.value > 0 ? styles.income : styles.expense

  return type === 'transaction' ? (
    <div className={styles['type-container']}>
      <div className={[styles.details, detailsAdditionalClassName].join(' ')}>
        <p className={styles.description}>{item.description}</p>
        <p>{formater.format(item.value)}</p>
      </div>
      <div className={styles.date}>
        {new Date(item.date).toLocaleDateString('pt-br')}
      </div>
    </div>
  ) : (
    <div className={[styles['type-container'], styles['account-container']].join(' ')}>
      <div className={styles.date}>{item.bank}</div>
      <div className={[styles.details]}>
        <p className={styles.description}>Saldo</p>
        <p>{formater.format(item.balance)}</p>
      </div>
    </div>
  )
}
