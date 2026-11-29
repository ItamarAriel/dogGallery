import { model, Schema } from "mongoose"

const UserSchema = new Schema({
    username: {
        type: String,
        unique: [true, 'Username already exist'],
        required: true,
        minLength: 2
    },
    avatar: {
        type: String,
        required: true,
        minLength: 1
    }
})


const User = model("User", UserSchema)

export {
    User
}