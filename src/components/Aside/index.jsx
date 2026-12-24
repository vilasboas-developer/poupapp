import styles from './aside.module.css'
import logo from '../../assets/logo.svg'

export const Aside = () => {
  return (
    <aside className={styles.aside}>
      <img src={logo} alt="Logo Poupapp" width={202} height={40} />
      <footer className={styles.footer}>
        Desenvolvido por Alura. Projeto fictício sem fins comerciais.
      </footer>
    </aside>
  )
}
