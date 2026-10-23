import { Router } from "express";
import { alunosRouter } from "./alunosRouter.js";
import { disciplinasRouter } from "./disciplinasRouter.js";

const indexRouter = Router()

indexRouter.use("/alunos", alunosRouter)
indexRouter.use("/disciplinas", disciplinasRouter)

export { indexRouter }
