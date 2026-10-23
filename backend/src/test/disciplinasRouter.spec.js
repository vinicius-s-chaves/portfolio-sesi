import "dotenv/config"
import { beforeAll, beforeEach, describe, expect, it } from "vitest"
import request from "supertest"
import { app } from "../app.js"
import { prisma } from "../lib/prisma.js"

beforeAll(() => {
    process.env.NODE_ENV = "test"
})

beforeEach(async () => {
    await prisma.disciplina.deleteMany()
})

describe("/disciplinas", () => {
    describe("POST /api/disciplinas", () => {
        it("cria uma nova disciplina", async () => {
            const response = await request(app)
                .post("/api/disciplinas")
                .send({
                    nome: "projeto de backend",
                    instituicao: "SENAI"
                })

            expect(response.status).toBe(201)
            expect(response.body).toHaveProperty("message")
            expect(response.body).toHaveProperty("data")
            expect(response.body.data).toHaveProperty("nome")
            expect(response.body.data).toHaveProperty("instituicao")
        })

        it("rejeita dados inválidos", async () => {
            const response = await request(app)
                .post("/api/disciplinas")
                .send()

            expect(response.status).toBe(400)
            expect(response.body).toHaveProperty("errors")
            expect(response.body.errors).toHaveLength(5)
        })
    })

    describe("GET /api/disciplinas", () => {
        it("retorna todas as disciplinas", async () => {
            const response = await request(app).get("/api/disciplinas")

            expect(response.status).toBe(200)
            expect(response.body).toHaveProperty("data")
            expect(response.body).toHaveProperty("page")
            expect(response.body).toHaveProperty("limit")
        })

        it("aceita parametros de query", async () => {
            await prisma.disciplina.createMany({
                data: [
                    { nome: "projeto de backend", instituicao: "SENAI" },
                    { nome: "matemática", instituicao: "SESI" }
                ]
            })
            const response = await request(app).get("/api/disciplinas?page=1&limit=1")

            expect(response.status).toBe(200)
            expect(response.body).toHaveProperty("data")
            expect(response.body.data).toHaveLength(1)
            expect(response.body).toHaveProperty("page")
            expect(response.body.page).toBe(1)
            expect(response.body).toHaveProperty("limit")
            expect(response.body.limit).toBe(1)
        })
    })

    describe("GET /api/disciplinas/:id", () => {
        it("retorna disciplina desejada", async () => {
            const disciplina = await request(app)
                .post("/api/disciplinas")
                .send({ nome: "projeto de backend", instituicao: "SENAI" })
            const response = await request(app).get(`/api/disciplinas/${disciplina.body.data.id}`)

            expect(response.status).toBe(200)
            expect(response.body.data).toEqual(disciplina.body.data)
        })

        it("retorna não encontrado em caso de disciplina não existente", async () => {
            const response = await request(app).get("/api/disciplinas/idnaoexistente")

            expect(response.status).toBe(404)
            expect(response.body.message).toBe("Disciplina Não Encontrada")
        })
    })
})
