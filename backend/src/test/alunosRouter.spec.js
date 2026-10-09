import { describe, it, expect, beforeAll } from "vitest"
import request from "supertest"
import { app } from "../app.js"

describe("/alunos", () => {
    describe("GET alunos", () => {
        it("retorna a lista de alunos", async () => {
            const response = await request(app).get("/alunos")
            expect(response.status).toBe(200)
            expect(response.body).toHaveProperty("data")
        })
    })
})
