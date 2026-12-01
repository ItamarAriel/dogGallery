import mongoose from "mongoose"
const { model, Schema } = mongoose

const FavouriteSchema = new Schema({
    image_id: {
        type: String,
        required: true,
        minLength: 1
    },
    image_url: {
        type: String,
        required: true
    },
    liked_by: {
        type: mongoose.Types.ObjectId,
        ref: "User"
    }
})

FavouriteSchema.index({ image_id: 1, liked_by: 1 }, { unique: true });

const Favourite = model("Favourite", FavouriteSchema)
export {
    Favourite
}