import { Accounts } from './components/features/Accounts'
import { Aside } from './components/layout/Aside'
import { Card } from './components/ui/Card'
import { Container } from './components/layout/Container'
import { DailyBudget } from './components/features/DailyBudget'
import { Main } from './components/layout/Main'
import { SavingsStatus } from './components/features/SavingsStatus'
import { SearchInput } from './components/ui/SearchInput'
import { Transactions } from './components/features/Transactions'
import { Typography } from './components/ui/Typography'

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
          <section className="grid grid-cols-2 grid-rows-[auto_minmax(27.1875rem,auto)] gap-6">
            <Card>
              <Card.Header>Orçamento diário disponível:</Card.Header>
              <Card.Body>
                <DailyBudget value={200} />
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>Progresso da meta financeira</Card.Header>
              <Card.Body>
                <SavingsStatus />
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>Movimentação financeira</Card.Header>
              <Card.Body>
                <Transactions />
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>Minhas contas</Card.Header>
              <Card.Body>
                <Accounts />
              </Card.Body>
            </Card>
          </section>
        </Main>
      </Container>
    </div>
  )
}

export default App
