import { Aside } from './components/Aside'
import { Card } from './components/Card'
import { Container } from './components/Container'
import { DailyBudget } from './components/DailyBudget'
import { Main } from './components/Main'
import { SearchInput } from './components/SearchInput'
import { Typography } from './components/Typography'

function App() {
  return (
    <div className="min-h-screen flex justify-center">
      <Container>
        <Aside />
        <Main>
          <SearchInput placeholder="Procure seu dinheiro..." />
          <div className="flex flex-col gap-2">
            <Typography variant="h1">Olá, Vinny!</Typography>
            <Typography variant="body">
              Veja como estão suas finanças hoje.
            </Typography>
          </div>
          <section>
            <Card>
              <Card.Header>Orçamento diário disponível:</Card.Header>
              <DailyBudget value={200} />
            </Card>
            <Card>
              <Card.Header>Progresso da meta financeira</Card.Header>
              <Card.Body>R$200</Card.Body>
            </Card>
            <Card>
              <Card.Header>Movimentação financeira</Card.Header>
              <Card.Body>R$200</Card.Body>
            </Card>
            <Card>
              <Card.Header>Minhas contas</Card.Header>
              <Card.Body>R$200</Card.Body>
            </Card>
          </section>
        </Main>
      </Container>
    </div>
  )
}

export default App
