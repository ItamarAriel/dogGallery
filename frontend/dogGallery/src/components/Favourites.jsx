import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router';
import { reedByUser } from '../utils/images_api';
import { readAll } from '../utils/users_api';
import { ImageCard } from './ImageCard';

function Favourites({ currentUser, setCurrentUser }) {
    const { user_id } = useParams();
    const [favourites, setFavourites] = useState([]);
    const [profileUsername, setProfileUsername] = useState("");
    const [loading, setLoading] = useState(true);

    const targetIdentifier = user_id || currentUser?._id || currentUser?.username;
    const isMyFavourites = !user_id || user_id === currentUser?._id || user_id === currentUser?.username;

    const fetchFavourites = useCallback(async () => {
        if (!targetIdentifier) {
            setFavourites([]);
            setLoading(false);
            return;
        }

        try {
            const data = await reedByUser(targetIdentifier);
            setFavourites(data);

            if (user_id) {
                const users = await readAll();
                const foundUser = users.find(u => u._id === user_id || u.username === user_id);
                if (foundUser) {
                    setProfileUsername(foundUser.username);
                } else {
                    setProfileUsername(user_id);
                }
            } else if (currentUser) {
                setProfileUsername(currentUser.username);
            }

        } catch (error) {
            console.error("Error fetching favourites:", error);
        } finally {
            setLoading(false);
        }
    }, [targetIdentifier, user_id, currentUser]);

    useEffect(() => {
        setLoading(true);
        fetchFavourites();
    }, [fetchFavourites]);

    if (!targetIdentifier) {
        return (
            <div className="favourites-container">
                <h3 className="login-prompt">Please log in to view your favourites.</h3>
            </div>
        );
    }

    if (loading) return <p className="favourites-container loading-text">Loading favourites...</p>;

    return (
        <div className="favourites-container">
            <h2>{profileUsername ? `${profileUsername}'s Favourites` : "Favourites"}</h2>

            {favourites.length === 0 ? (
                <p className="no-favourites">No favourites found.</p>
            ) : (
                <div className="favourites-grid">
                    {favourites.map((fav) => (
                        <ImageCard 
                            key={fav._id || fav.image_id} 
                            image={fav} 
                            currentUser={currentUser} 
                            setCurrentUser={setCurrentUser} 
                            isMyFavourites={isMyFavourites}
                            onRemove={(removedImage) => {
                                setFavourites(prev => prev.prev || prev.filter(item => String(item._id || item.image_id) !== String(removedImage._id || removedImage.image_id)));
                            }}
                            onFavouriteChange={() => {
                                fetchFavourites();
                            }}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export { Favourites };