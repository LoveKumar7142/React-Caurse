import { useLoaderData } from "react-router-dom"
import Cards from "./Cards";

const Movies = () => {
    const movieData  = useLoaderData();
    console.log(movieData);    

  return (
    <ul>
        {movieData && movieData.Search.map((currMovie) => {
            return (
                <Cards key = {currMovie.imdbID} currMovie = {currMovie} />
            )
        })}
    </ul>
  )
}

export default Movies
