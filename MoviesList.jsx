import React, { useEffect, useState } from 'react'
import "./MoviesList.css"
import Fire from "../../assets/Fire.png"
import MovieCard from './MovieCard'


const MoviesList = () => {

  const [movies, setMovies] = useState([])

  useEffect(()=>{
    fetchMovies();
  }, [])

  const fetchMovies = async () =>{
    const response = await fetch("https://api.themoviedb.org/3/movie/popular?api_key=1d4c2ee7c819c9eac8de090ab558defc")
    const data = await response.json();
    setMovies(data.results || []);

  }


  return (
    <section className="moviesList">
      <header className="moviesList_header">
        <h2 className='movies_list_heading'>Popular<img src={Fire} alt="fire emoji"
         className='navbar_emoji' /> 
      </h2>

      <div className= "align_center movielist_fs">
        <ul className=" align_center movie_filter">
           <li className="movie_filter_item">8+ Stars</li>
           <li className="movie_filter_item">7+ Stars</li>
           <li className="movie_filter_item">6+ Stars</li>
        </ul>

        <select name="" id="" className="movie_sorting">
          <option value="">Sort By</option>
          <option value="">Date</option>
          <option value="">Rating</option>
        </select>
          
          <select name="" id="" className="movie_sorting">
            <option value="">Ascending</option>
            <option value="">Descending</option>
          </select>
        
      </div>
    </header>
    <div className="movie_cards">
      {
        movies.map(movie => <MovieCard key={movie.id} movie={movie} />)
      }
    </div>
    </section >
  )
}

export default MoviesList