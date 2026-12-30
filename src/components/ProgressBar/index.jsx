export const ProgressBar = ({ percent }) => {
  return (
    <div className="bg-neutral-darker rounded-lg overflow-clip flex w-[69.5%] max-w-52.5 min-h-10">
      <div
        className="
        bg-primary-highlight 
        flex 
        justify-center 
        items-center
        text-neutral-darker 
        font-medium 
        leading-[1.2]
        transition-all
        duration-300
        ease-in-out
        "
        style={{ width: `${percent}%` }}
      >
        {percent}%
      </div>
    </div>
  )
}
