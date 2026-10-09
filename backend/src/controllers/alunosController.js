import { prisma } from "../lib/prisma.js"

export const listarAlunos = async (req, res, next) => {
    try {
        const alunos = await prisma.usuario.findMany()
        res.json({ data: alunos })
    } catch (error) {
        next(error)
    }
}
