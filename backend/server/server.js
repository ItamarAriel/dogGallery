import express from "express"
import mongoose from "mongoose"

import { FavouritesRouter } from "./routes/favourites"
import { UsersRouter } from "./routes/users"



const mongo_url = "mongodb://localhost:27017/library"
mongoose.connect(mongo_url)

const PORT = 3000
const app = express()


app.use(express.json());

app.use("/favourites", FavouritesRouter);
app.use("/users", UsersRouter);


app.get("/", (req, res) => {
    res.send(`Hello world`)
})



app.listen(PORT, () => console.log(`running on https://localhost/${PORT}`))