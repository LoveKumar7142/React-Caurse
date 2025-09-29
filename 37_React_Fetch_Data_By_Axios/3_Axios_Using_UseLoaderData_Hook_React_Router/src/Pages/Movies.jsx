import { useLoaderData } from "react-router-dom"
import Cards from "./Cards";

const Movies = () => {
    const movieData = useLoaderData()
    // console.log(movieData);
    const movies = movieData.data.Search;
    // console.log(movies);

  return (
    <ul>
        {movies.map((movie) => {
            return <Cards key={movie.imdbID} movieData = {movie}/>
        })}
      
    </ul>
  )
}

export default Movies
