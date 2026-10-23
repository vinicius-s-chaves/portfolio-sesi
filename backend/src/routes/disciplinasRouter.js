import { Router } from "express";
import { criarDisciplina } from "../controllers/disciplinasController.js";
import { validarDisciplina } from "../middlewares/validate.js";

const disciplinasRouter = Router()

disciplinasRouter.post("/", validarDisciplina, criarDisciplina)

export { disciplinasRouter }
