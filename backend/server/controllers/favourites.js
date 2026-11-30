import { Favourite } from "../models/favourites.js"

async function add(favouriteData) {
    const newFavourite = new Favourite(favouriteData);
    await newFavourite.save()
    return newFavourite
}

async function remove(image_id, liked_by) {
    const deleted = await Favourite.findOneAndDelete({ image_id, liked_by })
    if (!deleted) {
        return ('Favourite does not exist')
    }
    else {
        return deleted
    }
}

async function reedAll() {
    const allFavourites = await Favourite.find().populate('liked_by')
    return allFavourites
}

async function reedByImage(image_id) {
    const favourites = await Favourite.find({ image_id }).populate('liked_by')
    return favourites
}

async function reedByUser(liked_by) {
    const favourites = await Favourite.find({ liked_by })
    return favourites
}

export {
    add,
    remove,
    reedAll,
    reedByImage,
    reedByUser
}