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
        <header className="navbar">
            <div className="brand">
                <span className="logo">🐾</span>
                <h1>DogGallery</h1>
            </div>

            <nav className="nav-links">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/gallery">Browse</NavLink>
                {loggedIn && <NavLink to="/favourites" end>Favourites</NavLink>}
                <NavLink to="/users">Users</NavLink>
            </nav>

            <div className="auth-section">
                {loggedIn ? (
                    <div className="user-controls">
                        <div className="user-pill">
                            {currentUser.avatar && (
                                <img src={currentUser.avatar} alt={currentUser.username} />
                            )}
                            <span>{currentUser.username}</span>
                        </div>
                        <button className="btn-auth signout" onClick={handleSignOut}>
                            Sign out
                        </button>
                    </div>
                ) : (
                    <div className="login-group">
                        <input
                            type="text"
                            value={usernameInput}
                            onChange={(e) => setUsernameInput(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                            placeholder="Username..."
                        />
                        <button className="btn-auth login" onClick={handleLogin}>
                            Log in
                        </button>
                    </div>
                )}
            </div>
        </header>
    )
}

export { Navbar }