import { Router } from "express"
import { 
    add, 
    remove, 
    reedAll,
    reedByImage, 
    reedByUser 
} from "../controllers/favourites.js"

const FavouritesRouter = new Router()

// לקבלת כל רשומות המועדפים
FavouritesRouter.get("/", async (req, res) => {
    try {
        const result = await reedAll()
        res.status(200).json({ success: true, result })
    } catch (error) {
        res.status(500).json({ success: false, error: error.toString() })
    }
})

// הוספת תמונה למועדפים (לייק)
FavouritesRouter.post("/", async (req, res) => {
    try {
        const result = await add(req.body)
        res.status(200).json({ success: true, result })
    } catch (error) {
        res.status(500).json({ success: false, error: error.toString() })
    }
})

// הסרת תמונה ממועדפים לפי image_id ו-user_id בנתיב או ב-Query
FavouritesRouter.delete("/", async (req, res) => {
    try {
        const { image_id, liked_by } = req.body;
        const result = await remove(image_id, liked_by)
        res.status(200).json({ success: true, result })
    } catch (error) {
        res.status(500).json({ success: false, error: error.toString() })
    }
})

// קבלת כל התמונות שמשתמש ספציפי אהב
FavouritesRouter.get("/user/:id", async (req, res) => {
    try {
        const result = await reedByUser(req.params.id)
        res.status(200).json({ success: true, result })
    } catch (error) {
        res.status(500).json({ success: false, error: error.toString() })
    }
})

// קבלת כל המשתמשים שאהבו תמונה ספציפית
FavouritesRouter.get("/image/:id", async (req, res) => {
    try {
        const result = await reedByImage(req.params.id)
        res.status(200).json({ success: true, result })
    } catch (error) {
        res.status(500).json({ success: false, error: error.toString() })
    }
})

export {
    FavouritesRouter
}