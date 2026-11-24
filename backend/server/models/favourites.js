import {model, Schema} from "mongoose"

const FavouriteSchema = new Schema({
    image_id: {
        type: String,
        required: true,
        minLength: 1
    },
    liked_by: {
        type: Array,
        required: true
    }
})


const Favourite = model("Favourite",FavouriteSchema)
export {
    Favourite
}