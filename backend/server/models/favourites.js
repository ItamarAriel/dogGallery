import mongoose from "mongoose"
const { model, Schema } = mongoose
const FavouriteSchema = new Schema({
    image_id: {
        type: String,
        required: true,
        unique: true,
        minLength: 1
    },
    liked_by: [{
        type: mongoose.Types.ObjectId,
        ref: "User"
    }]
})


const Favourite = model("Favourite", FavouriteSchema)
export {
    Favourite
}