import "dotenv/config"
import { validationResult } from "express-validator"
import { prisma } from "../lib/prisma.js"
import { hashPassword } from "../utils/hashPassword.js"

export const listarAlunos = async (req, res, next) => {
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 5
    const offset = (page - 1) * limit
    try {
        const alunos = await prisma.usuario.findMany({
            take: limit,
            skip: offset
        })
        res.json({ 
            page,
            limit,
            data: alunos
        })
    } catch (error) {
        next(error)
    }
}

export const criarAluno = async (req, res, next) => {
    const errors = validationResult(req)
    if(!errors.isEmpty()) return res.status(400).json(errors)
    const { nome, turma, itinerario, descricao, email, senha, confirmarSenha } = req.body
    if(senha !== confirmarSenha) return res.status(400).json({ errors: ["senhas são diferentes"] })
    try {
        const hash = await hashPassword(senha)
        const aluno = await prisma.usuario.create({
            data: {
                nome,
                turma,
                itinerario,
                descricao,
                email,
                senha: hash
            },
            include: { senha: false }
        })

        res.status(201).json({
            message: "Aluno criado com sucesso",
            data: aluno
        })
    } catch (error) {
        next(error)
    }
}

export const buscarAluno = async (req, res, next) => {
    const { id } = req.params
    try {
        const aluno = await prisma.usuario.findUnique({
            where: { id },
            include: { senha: false }
        })
        if(!aluno) return res.status(404).json({ message: "Aluno Não Encontrado" })

        res.json(aluno)
    } catch (error) {
        next(error)
    }
}

export const atualizarAluno = async (req, res, next) => {
    const errors = validationResult(req)
    if(!errors.isEmpty()) return res.status(400).json(errors)
    const { id } = req.params
    const { nome, turma, itinerario, descricao, email } = req.body
    try {
        const aluno = await prisma.usuario.findUnique({ where: { id } })
        if(!aluno) return res.status(404).json({ message: "Aluno Não Encontrado" })

        const alunoAtualizado = await prisma.usuario.update({
            where: { id },
            data: { nome, turma, itinerario, descricao, email }
        })

        res.json({
            message: "Aluno Atualizado com Sucesso",
            data: alunoAtualizado
        })
    } catch (error) {
        next(error)
    }
}

export const deletarAluno = async (req, res, next) => {
    const { id } = req.params
    try {
        const aluno = await prisma.usuario.findUnique({ where: { id } })
        if(!aluno) return res.status(404).json({ message: "Aluno Não Encontrado" })
        await prisma.usuario.delete({ where: { id } })
        res.sendStatus(204)
    } catch (error) {
        next(error)
    }
}
