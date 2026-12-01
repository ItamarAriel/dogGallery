import { useState, useEffect } from 'react';
import { editavatar } from '../utils/users_api';
import { add as addFavourite, remove as removeFavourite } from '../utils/images_api';

function ImageCard({ image, currentUser, setCurrentUser, onRemove, isMyFavourites, onFavouriteChange }) {
    const checkIfLiked = () => {
        if (!currentUser) return false;
        
        const likedBy = image.liked_by;
        if (!likedBy) return false;
        
        const currentUserId = String(currentUser._id || currentUser.id || currentUser.username);

        if (Array.isArray(likedBy)) {
            return likedBy.some(user => {
                if (!user) return false;
                const userId = typeof user === 'object' ? String(user._id || user.id || user.username) : String(user);
                return userId === currentUserId;
            });
        }
        
        const likedById = typeof likedBy === 'object' ? String(likedBy._id || likedBy.id || likedBy.username) : String(likedBy);
        return likedById === currentUserId;
    };

    const [isLiked, setIsLiked] = useState(checkIfLiked());
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setIsLiked(checkIfLiked());
    }, [currentUser, image]);

 const handleLikeToggle = async () => {
        if (!currentUser || isLoading) return;

        // איסוף כל מזהה אפשרי כדי שהשרת יזהה בוודאות את המסמך למחיקה או להוספה
        const targetImageId = image._id || image.image_id;
        const imageUrl = image.image_url || image.image_id;

        setIsLoading(true);
        try {
            if (isLiked) {
                // שולחים את כל הפרטים האפשריים כדי שהשרת יצליח למחוק מה-DB באמת
                await removeFavourite({
                    _id: image._id,
                    image_id: image.image_id,
                    image_url: imageUrl,
                    liked_by: currentUser._id
                });

                setIsLiked(false);

                if (onRemove && isMyFavourites) {
                    onRemove(image);
                }
            } else {
                try {
                    await addFavourite({
                        image_url: imageUrl,
                        image_id: targetImageId,
                        liked_by: currentUser._id
                    });
                } catch (addError) {
                    console.log("Like already exists in DB, syncing state.");
                }

                setIsLiked(true);
            }

            if (typeof onFavouriteChange === 'function') {
                onFavouriteChange();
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

            if (typeof setCurrentUser === 'function') {
                const newUserData = updatedUser && typeof updatedUser === 'object' 
                    ? { ...currentUser, ...updatedUser, avatar: imageUrl }
                    : { ...currentUser, avatar: imageUrl };
                
                setCurrentUser(newUserData);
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