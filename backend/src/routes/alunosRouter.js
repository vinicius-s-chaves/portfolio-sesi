import { Router } from "express";
import { criarAluno, listarAlunos } from "../controllers/alunosController.js";
import { validarUsuario } from "../middlewares/validate.js";

const alunosRouter = Router()

alunosRouter.get("/", listarAlunos)
alunosRouter.post("/", validarUsuario, criarAluno)

export { alunosRouter }
