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
    describe("GET /api/alunos", () => {
        it("retorna a lista de alunos", async () => {
            const response = await request(app).get("/api/alunos")
            expect(response.status).toBe(200)
            expect(response.body).toHaveProperty("data")
        })

        it("aceita parametros de query", async () => {
            await prisma.usuario.createMany({
                data: [
                    {
                        nome: "vinicius",
                        turma: "3°D",
                        itinerario: "informática",
                        descricao: "sobre mim",
                        email: "vinicius@email.com",
                        senha: "12345678",
                    },
                    {
                        nome: "mateus",
                        turma: "3°D",
                        itinerario: "informática",
                        descricao: "sobre mim",
                        email: "mateus@email.com",
                        senha: "12345678",
                    }
                ]
            })

            const response = await request(app).get("/api/alunos?page=2&&limit=1")

            expect(response.status).toBe(200)
            expect(response.body).toHaveProperty("page")
            expect(response.body.page).toBe(2)
            expect(response.body).toHaveProperty("limit")
            expect(response.body.limit).toBe(1)
            expect(response.body).toHaveProperty("data")
            expect(response.body.data).toHaveLength(1)
        })
    })

    describe("POST /api/alunos", () => {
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

    describe("GET /api/alunos/:id", () => {
        it("retorna o aluno desejado", async () => {
            const aluno = await request(app)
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
            
            const response = await request(app)
                .get(`/api/alunos/${aluno.body.data.id}`)

            expect(response.status).toBe(200)
            expect(response.body).toEqual(aluno.body.data)
            expect(response.body).not.toHaveProperty("senha")
        })
        
        it("retorna 404 em caso de aluno não existente", async () => {
            const response = await request(app)
                .get("/api/alunos/alunonaoexistente")
    
            expect(response.status).toBe(404)
            expect(response.body).toHaveProperty("message")
        })
    })

    describe("PUT /api/alunos/:id", () => {
        it("atualiza e retorna um aluno", async () => {
            const aluno = await prisma.usuario.create({
                data: {
                    nome: "vinicius",
                    turma: "3°D",
                    itinerario: "informática",
                    descricao: "sobre mim",
                    email: "vinicius@email.com",
                    senha: "12345678"
                }
            })

            const response = await request(app)
                .put(`/api/alunos/${aluno.id}`)
                .send({
                    nome: "chaves",
                    turma: "3°A",
                    itinerario: "natureza",
                    descricao: "sobre eu",
                    email: "chaves@email.com"
                })

            expect(response.status).toBe(200)
            expect(response.body).toHaveProperty("data")
            expect(response.body.data.nome).toBe("chaves")
            expect(response.body.data.turma).toBe("3°A")
            expect(response.body.data.itinerario).toBe("natureza")
            expect(response.body.data.descricao).toBe("sobre eu")
            expect(response.body.data.email).toBe("chaves@email.com")
        })

        it("atualiza sem todos os dados", async () => {
            const aluno = await prisma.usuario.create({
                data: {
                    nome: "vinicius",
                    turma: "3°D",
                    itinerario: "informática",
                    descricao: "sobre mim",
                    email: "vinicius@email.com",
                    senha: "12345678"
                }
            })

            const response = await request(app)
                .put(`/api/alunos/${aluno.id}`)
                .send({
                    nome: "chaves"
                })

            expect(response.status).toBe(200)
            expect(response.body).toHaveProperty("data")
            expect(response.body.data.nome).toBe("chaves")
            expect(response.body.data.turma).toBe("3°D")
        })
    })

    describe("DELETE /api/alunos/:id", () => {
        it("apaga um aluno", async () => {
            const aluno = await prisma.usuario.create({
                data: {
                    nome: "vinicius",
                    turma: "3°D",
                    itinerario: "informática",
                    descricao: "sobre mim",
                    email: "vinicius@email.com",
                    senha: "12345678"
                }
            })

            const response = await request(app)
                .delete(`/api/alunos/${aluno.id}`)

            const alunoApagado = await request(app)
                .get(`/api/alunos/${aluno.id}`)

            expect(response.status).toBe(204)
            expect(alunoApagado.status).toBe(404)
        })

        it("falha se aluno não existe", async () => {
            const response = await request(app)
                .delete("/api/alunos/inexistente")

            expect(response.status).toBe(404)
            expect(response.body).toHaveProperty("message")
            expect(response.body.message).toBe("Aluno Não Encontrado")
        })
    })
})
