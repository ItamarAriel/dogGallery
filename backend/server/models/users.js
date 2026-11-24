import {model, Schema} from "mongoose"

const UserSchema = new Schema({
    username: {
        type: String,
        reqired: true,
        minLength: 2
    },
    avatar: {
        type: String,
        required: true,
        minLength: 1
    }
})


const User = model("Favourite",UserSchema)

export {
    User
}