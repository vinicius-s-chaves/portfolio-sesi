import { Router } from "express";
import { buscarAluno, criarAluno, listarAlunos } from "../controllers/alunosController.js";
import { validarUsuario } from "../middlewares/validate.js";

const alunosRouter = Router()

alunosRouter.get("/", listarAlunos)
alunosRouter.post("/", validarUsuario, criarAluno)
alunosRouter.get("/:id", buscarAluno)

export { alunosRouter }
