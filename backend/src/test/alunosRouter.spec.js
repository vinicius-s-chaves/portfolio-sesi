import "dotenv/config"
import { describe, it, expect, beforeAll, beforeEach } from "vitest"
import request from "supertest"
import { app } from "../app.js"
import { prisma } from "../lib/prisma.js"

beforeAll(() => {
    process.env.NODE_ENV = "test"
})

beforeEach(async () => {
    await prisma.usuario.deleteMany()
})

describe("/alunos", () => {
    describe("GET alunos", () => {
        it("retorna a lista de alunos", async () => {
            const response = await request(app).get("/api/alunos")
            expect(response.status).toBe(200)
            expect(response.body).toHaveProperty("data")
        })
    })

    describe("POST alunos", () => {
        it("cria um novo aluno", async () => {
            const response = await request(app)
                .post("/api/alunos")
                .send({
                    nome: "vinicius",
                    turma: "3°D",
                    itinerario: "informática",
                    descricao: "sobre mim",
                    email: "vinicius@email.com",
                    senha: "12345678",
                    confirmarSenha: "12345678"
                })

            expect(response.status).toBe(201)
            expect(response.body).toHaveProperty("data")
            expect(response.body.data).toHaveProperty("nome")
            expect(response.body.data).toHaveProperty("turma")
            expect(response.body.data).toHaveProperty("itinerario")
            expect(response.body.data).toHaveProperty("descricao")
            expect(response.body.data).toHaveProperty("email")
            expect(response.body.data).not.toHaveProperty("senha")
        })

        it("rejeita dados inválidos", async () => {
            const response = await request(app)
                .post("/api/alunos")

            expect(response.status).toBe(400)
            expect(response.body).toHaveProperty("errors")
            expect(response.body.errors).toHaveLength(15)
        })

        it("rejeita senhas incopatíveis", async () => {
            const response = await request(app)
                .post("/api/alunos")
                .send({
                    nome: "vinicius",
                    turma: "3°D",
                    itinerario: "informática",
                    descricao: "sobre mim",
                    email: "vinicius@email.com",
                    senha: "12345678",
                    confirmarSenha: "123456789"
                })

            expect(response.status).toBe(400)
            expect(response.body).toHaveProperty("errors")
            expect(response.body.errors).toHaveLength(1)
        })
    })
})
