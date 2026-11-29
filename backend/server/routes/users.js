import {Router} from "express"
import {add,editavatar,reedAll,reed}from "../controllers/users.js"
const UsersRouter = new Router()

// לקבל רשימה של כל המשתמשים
UsersRouter.get("/", async (req,res) => {
    try {
        const result = await reedAll()
        res.status(200).json({success: true,result})
    } catch (error) {
        res.status(500).json({success: false,error: error.toString() })
        
    }
})

// לקבל מידע על משתמש ספציפי
UsersRouter.get("/:id", async (req,res) => {
    try {
        const result = await reed(req.params.id)
        res.status(200).json({ success: true, result })
    } catch (error) {
        res.status(500).json({ success: false, error: error.toString() })
        
    }
})

// ליצור משתמש חדש
UsersRouter.post("/", async (req,res) => {
    try {
        const result = await add(req.body)
        res.status(200).json({ success: true, result })
    } catch (error) {
        res.status(500).json({ success: false, error: error.toString() })
    }
})

// לערוך משתמש כלומר את התמונת פרופיל שלו
UsersRouter.patch("/:id", async (req,res) => {
    try {
        const { avatar } = req.body
        const username = req.params.id
        const result = await editavatar(username,avatar)
        res.status(200).json({ success: true, result })
    } catch (error) {
        res.status(500).json({ success: false, error: error.toString() })
    }
})

export {
    UsersRouter
}