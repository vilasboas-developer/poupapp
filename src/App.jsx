import { Aside } from './components/Aside'
import { Container } from './components/Container'
import { DailyBudget } from './components/DailyBudget'
import { Grid } from './components/Grid'
import { Main } from './components/Main'
import { SavingsStatus } from './components/SavingsStatus'
import { SearchInput } from './components/SearchInput'
import { Transactions } from './components/Transactions'
import { Typography } from './components/Typography'
import Card from './components/Card'
import { Account } from './components/Accounts'

function App() {
  return (
    <Container>
      <Aside />
      <Main>
        <SearchInput placeholder="Procure seu dinheiro..." />
        <div>
          <Typography variant="h1">Olá, Vinny!</Typography>
          <Typography variant="body">
            Veja como estão suas finanças hoje.
          </Typography>
        </div>
        <Grid>
          <Card>
            <Card.Header>Orçamento diário disponível:</Card.Header>
            <Card.Body>
              <DailyBudget value={200} />
            </Card.Body>
          </Card>
          <Card>
            <Card.Header>Progresso da meta financeira</Card.Header>
            <Card.Body>
              <SavingsStatus percent={40} />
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
              <Account />
            </Card.Body>
          </Card>
        </Grid>
      </Main>
    </Container>
  )
}

export default App
