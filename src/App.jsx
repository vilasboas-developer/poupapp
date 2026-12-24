import logo from './assets/logo.svg'
import { Container } from './components/Container'

function App() {
  return (
    <Container>
      <aside>
        <img src={logo} alt="" />
        <p>Desenvolvido por Alura. Projeto fictício sem fins comerciais.</p>
      </aside>
    </Container>
  )
}

export default App
