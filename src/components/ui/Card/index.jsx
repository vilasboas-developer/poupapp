export const Card = ({ children }) => {
  return (
    <div className="bg-neutral-surface rounded-3xl overflow-clip flex flex-col">
      {children}
    </div>
  )
}

const CardHeader = ({ children }) => {
  return (
    <div className="bg-neutral-header p-4 text-center text-xl font-bold leading-[1.2]">
      {children}
    </div>
  )
}

const CardBody = ({ children }) => {
  return (
    <div className="flex-1 flex justify-center items-center pt-8 px-4 pb-6">
      {children}
    </div>
  )
}

Card.Header = CardHeader
Card.Body = CardBody
