import express from "express"

import { FavouritesRouter } from "./routes/favourites"
import { UsersRouter } from "./routes/users"

const PORT = 3000
const app = express()



app.get("/", (req, res) => {
    res.send(`Hello world`)
})



app.listen(PORT, () => console.log(`running on https://localhost/${PORT}`))