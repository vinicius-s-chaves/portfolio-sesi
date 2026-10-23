import "dotenv/config"
import { beforeAll, describe, expect, it } from "vitest"
import request from "supertest"
import { app } from "../app.js"

beforeAll(() => {
    process.env.NODE_ENV = "test"
})

describe("/disciplinas", () => {
    describe("POST /disciplinas", () => {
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
})
