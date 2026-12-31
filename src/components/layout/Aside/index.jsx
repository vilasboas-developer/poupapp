import logo from '../../../assets/logo.svg'

export const Aside = () => {
  return (
    <aside className="bg-neutral-header max-w-70.5 py-20 px-10 flex flex-col gap-14">
      <img src={logo} alt="Logo Poupapp" width={202} height={39} />
      <p className="text-[13px] leading-[1.2] text-center">
        Desenvolvido por Alura. Projeto fictício sem fins comerciais.
      </p>
    </aside>
  )
}
