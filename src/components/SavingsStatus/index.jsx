import { IconSavings } from '../Icons'
import { ProgressBar } from '../ProgressBar'

export const SavingsStatus = () => {
  return (
    <div className='flex flex-col items-center gap-10 w-full'>
      <p className='text-secondary-income flex items-center gap-2 text-xl leading-tight'>
        <IconSavings /> Economizar
      </p>
      <ProgressBar percent={40} />
    </div>
  )
}
