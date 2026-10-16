import "dotenv/config"
import express from "express"
import { indexRouter } from "./routes/indexRouter.js"
import { notFound, errorHandler } from "./middlewares/errorHandler.js"

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

app.use("/api", indexRouter)

app.use(notFound)
app.use(errorHandler)

app.listen(PORT, err => {
    if(err) {
        console.log(err)
        return
    }
    console.log(`Server listening on http://localhost:${PORT}`)
})

export { app }
