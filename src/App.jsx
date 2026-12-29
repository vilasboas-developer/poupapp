import { Aside } from './components/Aside'
import { Container } from './components/Container'
import { Main } from './components/Main'
import { SearchInput } from './components/SearchInput'

function App() {
  return (
    <div className="min-h-screen flex justify-center">
      <Container>
        <Aside />
        <Main>
          <SearchInput placeholder="Procure seu dinheiro..." />
        </Main>
      </Container>
    </div>
  )
}

export default App
