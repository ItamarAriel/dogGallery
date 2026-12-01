import { useEffect, useState } from "react"
import { GetBreedsList, GetDogsByBreed } from "../utils/dogs"
import { ImageCard } from "./ImageCard"
function BrowseGallery(params) {
    const [list, setList] = useState([])
    const [val, setVal] = useState('affenpinscher')
    const [dogs, setDogs] = useState([])

    useEffect(() => {
        GetBreedsList()
            .then(setList)

    }, [])

    useEffect(()=>{
        GetDogsByBreed(val)
        .then(setDogs)
    },[val])
    return <div className="cont">
        <label>
            <span>Select a breed</span>
            <select onChange={(e)=>setVal(e.target.value)}>{list.map((breed) => (
                <option key={ breed} value={breed}>{breed}</option>))}
            </select>
        </label>
        <div className="gallery">
            {dogs.map((url)=>(
                <img key={url} src={url} alt={val}/>

            ))}

        </div>
    </div>
}

export {
    BrowseGallery
}