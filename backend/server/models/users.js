import {model, Schema} from "mongoose"

const UserSchema = new Schema({
    username: {
        type: String,
        required: true,
        minLength: 2
    },
    avatar: {
        type: String,
        required: true,
        minLength: 1
    }
})


const User = model("User",UserSchema)

export {
    User
}