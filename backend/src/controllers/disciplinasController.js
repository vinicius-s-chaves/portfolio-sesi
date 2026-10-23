import { validationResult } from "express-validator"
import { prisma } from "../lib/prisma.js"

export const criarDisciplina = async (req, res, next) => {
    const errors = validationResult(req)
    if(!errors.isEmpty()) return res.status(400).json(errors)
    const { nome, instituicao } = req.body

    try {
        const disciplina = await prisma.disciplina.create({
            data: {
                nome,
                instituicao
            }
        })
        res.status(201).json({
            message: "Disciplina Cadastrada com Sucesso",
            data: disciplina
        })
    } catch (error) {
        next(error)
    }
}

export const listarDisciplinas = async (req, res, next) => {
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 5
    const offset = (page - 1) * limit
    try {
        const disciplinas = await prisma.disciplina.findMany({
            take: limit,
            skip: offset
        })
        res.json({
            page,
            limit,
            data: disciplinas
        })
    } catch (error) {
        next(error)
    }
}

export const buscarDisciplina = async (req, res, next) => {
    const { id } = req.params
    try {
        const disciplina = await prisma.disciplina.findUnique({ where: { id } })
        if(!disciplina) return res.status(404).json({ message: "Disciplina Não Encontrada" })
        res.json({ data: disciplina })
    } catch (error) {
        next(error)
    }
}
