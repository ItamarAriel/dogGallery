import {Router} from "express"
const UsersRouter = new Router()

// לקבל רשימה של כל המשתמשים
UsersRouter.get("/", async (req,res) => {

})

// לקבל מידע על משתמש ספציפי
UsersRouter.get("/:id", async (req,res) => {
    
})

// ליצור משתמש חדש
UsersRouter.post("/", async (req,res) => {
    
})

// לערוך משתמש כלומר את התמונת פרופיל שלו
UsersRouter.patch("/:id", async (req,res) => {
    
})


export {
    UsersRouter
}