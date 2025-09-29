import { useLoaderData } from "react-router-dom";
import Cards from "../UI/Cards";

const Movies = () => {
    const searchMovie = useLoaderData();
    // console.log(searchMovie);
  return (
    <ul>
        {searchMovie && searchMovie.Search.map((currMovie) => {
            return <Cards key={currMovie.imdbID} currMovie={currMovie} />
        })}
    </ul>
  )
}

export default Movies
