import { useState } from 'react';

function DogCard({ url }) {
    const [like, setLike] = useState(false);

    return (
        <div className="dogCard">
            <img src={url} alt="Dog" />
            <button onClick={() => setLike(!like)}>
                {like ? '❤️' : '🤍'}
            </button>
            <button onClick={()=>{}}>make profile picture</button>
        </div>
    );
}

export  {
    DogCard
}