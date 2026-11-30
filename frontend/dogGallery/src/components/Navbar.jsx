import { useState } from "react"
import { NavLink } from "react-router"
import { read as readUser, add as addUser } from "../utils/users_api"

function Navbar({ currentUser, setCurrentUser }) {
    const [usernameInput, setUsernameInput] = useState("")

    const loggedIn = !!currentUser

    const handleLogin = async () => {
        if (!usernameInput.trim()) return

        try {
            let user = await readUser(usernameInput.trim())

            if (!user || typeof user === "string") {
                user = await addUser({ username: usernameInput.trim() })
            }

            setCurrentUser(user)
            setUsernameInput("")
        } catch (error) {
            console.error("Login/Signup error:", error)
        }
    }

    const handleSignOut = () => {
        setCurrentUser(null)
    }

    return (
        <header>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <h1>Dogs</h1>
                {currentUser && (
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.9rem" }}>
                        {currentUser.avatar && (
                            <img 
                                src={currentUser.avatar} 
                                alt={currentUser.username} 
                                style={{ width: "35px", height: "35px", borderRadius: "50%", objectFit: "cover" }} 
                            />
                        )}
                        <span>Hello, {currentUser.username}</span>
                    </div>
                )}
            </div>

            <nav>
                <NavLink to="/" className="button">Home</NavLink>
                <NavLink to="/gallery" className="button">Browse images</NavLink>
                <NavLink to="/favourites" className="button">Favourite images</NavLink>
                <NavLink to="/users" className="button">Users</NavLink>
                
                {loggedIn ? (
                    <NavLink to="/profile" className="button">Profile</NavLink>
                ) : (
                    <label>
                        <span>enter username: </span>
                        <input 
                            type="text" 
                            value={usernameInput} 
                            onChange={(e) => setUsernameInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                            placeholder="username..."
                        />
                    </label>
                )}

                <button onClick={loggedIn ? handleSignOut : handleLogin}>
                    {loggedIn ? "Sign out" : "Log in"}
                </button>
            </nav>
        </header>
    )
}

export {
    Navbar
}