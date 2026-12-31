const formatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

const formatCurrency = (value) => {
  return formatter.format(Number(value) || 0)
}

export default formatCurrency
