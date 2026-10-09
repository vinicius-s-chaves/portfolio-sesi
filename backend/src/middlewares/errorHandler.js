export const notFound = (req, res, next) => {
    res.status(404).json({ message: "Rota Não Encontrada" })
}

export const errorHandler = (err, req, res, next) => {
    const status = 500
    const message = "Erro Interno do Servidor"
    if(status === 500) console.log(err)
    res.status(status).json(message)
}
