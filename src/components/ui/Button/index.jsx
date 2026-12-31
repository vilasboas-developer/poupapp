export const Button = ({ children }) => {
  return (
    <button className="border rounded-3xl py-2.5 px-6 flex items-center gap-2 hover:cursor-pointer">
      {children}
    </button>
  )
}
