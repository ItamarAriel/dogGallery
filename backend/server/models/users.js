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
        default: "https://images.dog.ceo/breeds/dingo/n02115641_14495.jpg",
        minLength: 1
    }
})


const User = model("User",UserSchema)

export {
    User
}