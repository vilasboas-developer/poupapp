import formatCurrency from '../../../utils/formatCurrency'

export const DailyBudget = ({ value }) => {
  return (
    <p className="text-primary-highlight text-[2.4375rem] font-bold leading-tight">
      {formatCurrency(value)}
    </p>
  )
}
