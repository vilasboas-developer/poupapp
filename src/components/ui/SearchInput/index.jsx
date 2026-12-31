import { IconSearch } from '../Icons'

export const SearchInput = (props) => {
  return (
    <div className="bg-neutral-surface rounded-lg py-3 px-4 flex items-center gap-4">
      <IconSearch />
      <input className="text-[1.375rem] w-full" type="text" {...props} />
    </div>
  )
}
