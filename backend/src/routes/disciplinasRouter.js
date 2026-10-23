import { Router } from "express";
import { criarDisciplina, listarDisciplinas } from "../controllers/disciplinasController.js";
import { validarDisciplina } from "../middlewares/validate.js";

const disciplinasRouter = Router()

disciplinasRouter.get("/", listarDisciplinas)
disciplinasRouter.post("/", validarDisciplina, criarDisciplina)

export { disciplinasRouter }
