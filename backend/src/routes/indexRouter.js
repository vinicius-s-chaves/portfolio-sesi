import { Router } from "express";
import { alunosRouter } from "./alunosRouter.js";

const indexRouter = Router()

indexRouter.use("/alunos", alunosRouter)

export { indexRouter }
