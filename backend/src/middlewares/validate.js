import { body } from "express-validator";

const emptyErr = "é obrigatório"

const turmas = ["3°A", "3°B", "3°C", "3°D", "3°E"]
const itinerarios = ["natureza", "matemática", "informática"]
const instituicoes = ["SESI", "SENAI"]

export const validarUsuario = [
    body()
        .notEmpty().withMessage(`Dados ${emptyErr}`),
    body("nome")
        .notEmpty().withMessage(`Nome ${emptyErr}`)
        .isLength({ min: 1, max: 100 }).withMessage(`Nome deve ter entre 1 e 100 caracteres`),
    body("turma")
        .notEmpty().withMessage(`Turma ${emptyErr}`)
        .isIn(turmas).withMessage(`Turma deve ser ${turmas.join(" ou ")}`),
    body("itinerario")
        .notEmpty().withMessage(`Itinerário ${emptyErr}`)
        .toLowerCase()
        .isIn(itinerarios).withMessage(`Itinerário deve ser ${itinerarios}`),
    body("descricao")
        .notEmpty().withMessage(`Descrição ${emptyErr}`)
        .isLength({ min: 1, max: 255 }).withMessage(`Descrição deve ter entre 1 e 255 caracteres`),
    body("email")
        .notEmpty().withMessage(`Email ${emptyErr}`)
        .isEmail().withMessage(`Email deve ser válido`)
        .isLength({ min: 1, max: 100 }).withMessage(`Email deve ter entre 1 e 100`),
    body("senha")
        .notEmpty().withMessage(`Senha ${emptyErr}`)
        .isLength({ min: 8, max: 50 }).withMessage(`Senha deve ter entre 8 e 50 caracteres`),
    body("confirmarSenha")
        .notEmpty().withMessage(`Confirmar a senha ${emptyErr}`)
]

export const validarAtualizarUsuario = [
    body()
        .notEmpty().withMessage(`Dados ${emptyErr}`),
    body("nome")
        .optional()
        .isLength({ min: 1, max: 100 }).withMessage(`Nome deve ter entre 1 e 100 caracteres`),
    body("turma")
        .optional()
        .isIn(turmas).withMessage(`Turma deve ser ${turmas.join(", ou ")}`),
    body("itinerario")
        .optional()
        .toLowerCase()
        .isIn(itinerarios).withMessage(`Itinerário deve ser ${itinerarios.join(", ou ")}`),
    body("descricao")
        .optional()
        .isLength({ min: 1, max: 255 }).withMessage(`Descrição deve ter entre 1 e 255 caracteres`),
    body("email")
        .optional()
        .isEmail().withMessage(`Email deve ser válido`)
        .isLength({ min: 1, max: 100 }).withMessage(`Email deve ter entre 1 e 100`)
]

export const validarDisciplina = [
    body()
        .notEmpty().withMessage(`Dados ${emptyErr}`),
    body("nome")
        .notEmpty().withMessage(`Nome ${emptyErr}`)
        .isLength({ min: 1, max: 100 }).withMessage(`Nome deve ter entre 1 e 100 caracteres`),
    body("instituicao")
        .notEmpty().withMessage(`Instituição ${emptyErr}`)
        .toUpperCase()
        .isIn(instituicoes).withMessage(`Instituicao deve ser ${instituicoes.join(" ou ")}`)
]
