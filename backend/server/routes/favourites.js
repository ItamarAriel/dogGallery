import {Router} from "express"
const FavouritesRouter = new Router()


// get מביא רשימה של מי סימן לייק על התמונה
FavouritesRouter.get("/:img", async (req,res) => {
    
})


// post מוסיף תמונה 
FavouritesRouter.post("/", async (req,res) => {
    
})


// patch מוסיף משתמשים שסימנו לייק לתמונה
FavouritesRouter.patch("/:img", async (req,res) => {
    
})

export {
    FavouritesRouter
}