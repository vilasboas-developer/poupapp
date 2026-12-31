import { ActionList } from '../../ui/ActionList'
import { IconWallet } from '../../ui/Icons'

const accounts = [
  {
    bank: 'Anybank',
    balance: 1200,
  },
  {
    bank: 'Bytebank',
    balance: 800,
  },
  {
    bank: 'Switch Bank',
    balance: 1800,
  },
]

export const Accounts = () => {
  return (
    <ActionList list={accounts} variant="account">
      <IconWallet /> Adicionar Conta
    </ActionList>
  )
}
