import { Router } from "express";
import { atualizarAluno, buscarAluno, criarAluno, listarAlunos } from "../controllers/alunosController.js";
import { validarAtualizarUsuario, validarUsuario } from "../middlewares/validate.js";

const alunosRouter = Router()

alunosRouter.get("/", listarAlunos)
alunosRouter.post("/", validarUsuario, criarAluno)
alunosRouter.get("/:id", buscarAluno)
alunosRouter.put("/:id", validarAtualizarUsuario, atualizarAluno)

export { alunosRouter }
