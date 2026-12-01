import { useState, useEffect } from 'react';
import { editavatar } from '../utils/users_api';
import { add as addFavourite, remove as removeFavourite } from '../utils/images_api';

function ImageCard({ image, currentUser, setCurrentUser, onRemove, isMyFavourites }) {
    const checkIfLiked = () => {
        if (!currentUser) return false;
        const likedById = image.liked_by?._id || image.liked_by;
        return likedById === currentUser._id;
    };

    const [isLiked, setIsLiked] = useState(checkIfLiked());
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setIsLiked(checkIfLiked());
    }, [currentUser, image]);

    const handleLikeToggle = async () => {
        if (!currentUser || isLoading) return;

        setIsLoading(true);
        try {
            if (isLiked) {
                await removeFavourite({
                    image_id: image.image_id,
                    liked_by: currentUser._id
                });

                setIsLiked(false);

                if (onRemove && isMyFavourites) {
                    onRemove(image);
                }
            } else {
                await addFavourite({
                    image_url: image.image_url || image.image_id,
                    image_id: image.image_id,
                    liked_by: currentUser._id
                });

                setIsLiked(true);
            }
        } catch (error) {
            console.error("Error toggling like:", error);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleSetProfilePic = async () => {
        if (!currentUser) return;
        const imageUrl = image.image_url || image.image_id;

        try {
            const updatedUser = await editavatar({
                username: currentUser.username,
                avatar: imageUrl
            });

            if (updatedUser && typeof setCurrentUser === 'function') {
                setCurrentUser({ ...currentUser, avatar: imageUrl });
            }
        } catch (error) {
            console.error("Error updating profile picture:", error);
        }
    };

    return (
        <div className="dog-card">
            <img
                src={image.image_url || image.image_id}
                alt="Dog"
            />

            {currentUser && (
                <div className="card-actions">
                    <button className="btn-like" onClick={handleLikeToggle} disabled={isLoading}>
                        {isLiked ? '❤️' : '🤍'}
                    </button>

                    <button className="btn-pfp" onClick={handleSetProfilePic}>
                        Set as PFP
                    </button>
                </div>
            )}
        </div>
    );
}

export { ImageCard };