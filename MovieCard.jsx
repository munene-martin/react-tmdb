import React from 'react'
import "./MovieCard.css"
import Star from "../../assets/Star.png"

const MovieCard = ({ movie }) => {
    if (!movie) return null

    const posterUrl = movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : 'https://via.placeholder.com/300x450?text=No+Image'

    return (
        <a href="#" className="movie_card">
            <img src={posterUrl} alt={movie.title || movie.original_title} className='movie_poster' />

         <div className= "movie_details">
            <h3 className= "movie_details_heading">{movie.original_title || movie.title}</h3>
            <div className="align_center movie_date_rate">
                <p>{movie.release_date}</p>
                <p>{movie.vote_average ? movie.vote_average : 'N/A'}<img src={Star}  className='card_emoji' alt="star"/></p>
            </div>
            <p className="movie_description">{(movie.overview || '').slice(0, 100) + "..."}</p>
         </div>
        </a>
    )
}

export default MovieCard