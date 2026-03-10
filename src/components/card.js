



const Card = () => {
    
    return (
        <>
            <div className='movie'>
                <img src="images/poster.jpg" alt="Movie Poster" className='poster'/>
                <div className='movie-info'>
                    <div className='box'>   
                        <h4 className='title'>Movie Title</h4>
                        <p className='rating'> 9.7</p>
                    </div>
                    <div className='overview'>
                        <h1>Overview</h1>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.</p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Card;


