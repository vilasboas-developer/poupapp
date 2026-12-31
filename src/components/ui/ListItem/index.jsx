import formatCurrency from '../../../utils/formatCurrency'
import formatDate from '../../../utils/formatDate'
import { IconBank } from '../Icons'

export const ListItem = ({ item, type }) => {
  const isTransaction = type === 'transaction'
  const textColorClass =
    item.value < 0 ? 'text-secondary-expense' : 'text-secondary-income'

  return (
    <li className="not-last:border-b not-last:border-b-neutral-header not-last:pb-4 flex justify-between text-[0.9375rem] leading-[1.2]">
      {isTransaction ? (
        <>
          <div className={`flex flex-col gap-2 ${textColorClass}`}>
            <p className="font-bold">{item.description}</p>
            <p>{formatCurrency(item.value)}</p>
          </div>
          <p>{formatDate(item.date)}</p>
        </>
      ) : (
        <>
          <p className="flex items-center gap-2 font-bold">
            <IconBank /> {item.bank}
          </p>
          <div className="flex flex-col gap-2">
            <p className="font-bold">Saldo</p>
            <p>{formatCurrency(item.balance)}</p>
          </div>
        </>
      )}
    </li>
  )
}
