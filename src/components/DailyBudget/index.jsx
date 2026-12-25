import styles from './daily-budget.module.css'

export const DailyBudget = ({ value }) => {
  const formater = Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })

  return <p className={styles.dailybudget}>{formater.format(value)}</p>
}
