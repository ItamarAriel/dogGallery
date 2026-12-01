import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { readAll } from "../utils/users_api"

function AllUsersList() {
    const [usersList, setUsersList] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        readAll()
        .then(setUsersList)
    }, [])

    return (
        <div className="cont">
            {usersList.map((u) => (
                <div 
                    key={u.username} 
                    className="profile" 
                    onClick={() => navigate(`/favourites/${u._id}`)}
                    style={{ cursor: "pointer" }}
                >
                    <h3>{u.username}</h3>
                    <img src={u.avatar} alt="profile picture" />
                </div>
            ))}
        </div>
    )
}

export {
    AllUsersList
}