import { Router } from "express";
import { atualizarAluno, buscarAluno, criarAluno, deletarAluno, listarAlunos } from "../controllers/alunosController.js";
import { validarAtualizarUsuario, validarUsuario } from "../middlewares/validate.js";

const alunosRouter = Router()

alunosRouter.get("/", listarAlunos)
alunosRouter.post("/", validarUsuario, criarAluno)
alunosRouter.get("/:id", buscarAluno)
alunosRouter.put("/:id", validarAtualizarUsuario, atualizarAluno)
alunosRouter.delete("/:id", deletarAluno)

export { alunosRouter }
