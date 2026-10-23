import { Router } from "express";
import { buscarDisciplina, criarDisciplina, listarDisciplinas } from "../controllers/disciplinasController.js";
import { validarDisciplina } from "../middlewares/validate.js";

const disciplinasRouter = Router()

disciplinasRouter.get("/", listarDisciplinas)
disciplinasRouter.post("/", validarDisciplina, criarDisciplina)
disciplinasRouter.get("/:id", buscarDisciplina)

export { disciplinasRouter }
