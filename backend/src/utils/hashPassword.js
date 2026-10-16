import "dotenv/config"
import bcrypt from "bcrypt"

export const hashPassword = async (senha) => {
    const salt = await bcrypt.genSalt(Number(process.env.SALT_ROUNDS))
    const hash = await bcrypt.hash(senha, salt)

    return hash
}
