
import Card from './card';
import './main.css';
import React from 'react';
import { useEffect, useState } from "react";

const Main = () => {
    const apiKey = "c82ab0405fb981cfd52454edfc40eb87";
    const [movies, setMovies] = useState([]);
    async function getMovies() {
    const response = await fetch(
        `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}`,
    );
    const data = await response.json();
    setMovies(data.results);
    }
useEffect(() => {
getMovies();
}, []);

return (
    <>
        <div className='header'>
            <nav>
                <ul>
                    <li><a href="#">Home</a></li>
                    <li><a href="#">Movies</a></li>
                    <li><a href="#">TV Shows</a></li>
                    <li><a href="#">My List</a></li>
                    <li><a href="#">My List</a></li>
                </ul>
            </nav>
            <form>
                <div className='search-btn'>
                    <input type="text" placeholder='entrer Movie Name' className='inputText' />
                    <button type='submit'>
                        <span className="material-symbols-outlined" >search</span>
                    </button>
                </div>
            </form>
        </div>
        <div className='container'>
            {movies.map((movie) => (
            <div className="movie" key={movie.id}>
            <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title} className='poster'
            />
            <h3>{movie.title}</h3>
            <p>{movie.vote_average}</p>
        </div>
        ))}    
            
        </div>
    </>
);
}

export default Main;