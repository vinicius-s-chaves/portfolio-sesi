import { Router } from "express";
import { listarAlunos } from "../controllers/alunosController.js";

const alunosRouter = Router()

alunosRouter.get("/", listarAlunos)

export { alunosRouter }
