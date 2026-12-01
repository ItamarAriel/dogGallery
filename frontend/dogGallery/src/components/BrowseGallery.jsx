import { useEffect, useState } from "react"
import { GetBreedsList, GetDogsByBreed } from "../utils/dogs"
import { reedByUser } from "../utils/images_api"
import { ImageCard } from "./ImageCard"

function BrowseGallery({ currentUser, setCurrentUser }) {
    const [list, setList] = useState([])
    const [val, setVal] = useState('affenpinscher')
    const [dogs, setDogs] = useState([])
    const [userFavourites, setUserFavourites] = useState([])

    useEffect(() => {
        GetBreedsList()
            .then(setList)
    }, [])

    useEffect(() => {
        GetDogsByBreed(val)
            .then(setDogs)
    }, [val])

    useEffect(() => {
        async function fetchUserFavourites() {
            if (!currentUser) {
                setUserFavourites([]);
                return;
            }
            try {
                const favs = await reedByUser(currentUser._id || currentUser.username);
                setUserFavourites(favs);
            } catch (error) {
                console.error("Error fetching user favourites for browse:", error);
            }
        }
        fetchUserFavourites();
    }, [currentUser]);

    return (
        <div className="cont">
            <label>
                <span>Select a breed</span>
                <select onChange={(e) => setVal(e.target.value)}>
                    {list.map((breed) => (
                        <option key={breed} value={breed}>{breed}</option>
                    ))}
                </select>
            </label>
            
            <div className="gallery" style={{ display: "flex", flexWrap: "wrap", gap: "15px", marginTop: "20px" }}>
                {dogs.map((url) => {
                    const existingFav = userFavourites.find(fav => fav.image_url === url || fav.image_id === url);

                    const imageObj = {
                        image_id: existingFav ? existingFav.image_id : url,
                        image_url: url,
                        liked_by: existingFav ? existingFav.liked_by : []
                    };

                    return (
                        <ImageCard 
                            key={url} 
                            image={imageObj} 
                            currentUser={currentUser} 
                            setCurrentUser={setCurrentUser} 
                        />
                    );
                })}
            </div>
        </div>
    )
}

export {
    BrowseGallery
}