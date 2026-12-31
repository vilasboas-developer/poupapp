const formatDate = (isoDate) => {
    return new Date(isoDate).toLocaleDateString('pt-BR')
}

export default formatDate