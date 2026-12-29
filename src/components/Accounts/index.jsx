import { Button } from '../Button'
import { IconBank } from '../icons'
import { List } from '../List'
import { ListItem } from '../ListItem'
import styles from './accounts.module.css'

export const Account = () => {
  const accounts = [
    { bank: 'Anybank', balance: 1200 },
    { bank: 'Bytebank', balance: 800 },
    { bank: 'Switch Bank', balance: 1800 },
  ]

  const type = 'account'

  return (
    <div className={styles['card-wrapper']}>
      <List>
        {accounts.map((accountItem, index) => (
          <li key={index}>
            <ListItem item={accountItem} type={type} />
          </li>
        ))}
      </List>
      <footer className={styles.actions}>
        <Button>
          <IconBank />
          Adicionar conta
        </Button>
      </footer>
    </div>
  )
}
