import { useState, useEffect } from "react"
import { getMovie } from "../api/GetApiData";
import Cards from "./Cards";

const Movies = () => {
    const [data, setData] = useState([]);
    const getMovieData = async() =>{
        try{
            const res = await getMovie();
            console.log(res.data.Search);
            setData(res.data.Search);
        }catch(err){
            console.log(err);
            console.error("Error message : ", err.message);
            console.log("Error data : ",err.response.data);
            console.log("Error Status : ",err.response.status);
        }
    }

    useEffect(() =>{
        getMovieData();
    },[])
  return (
    <div>
      <center><h1>Movies</h1></center>
      <ul>
        {data.map((movie) => {
            return <Cards key={movie.imdbID} movieData = {movie}/>
        })}
      </ul>
    </div>
  )
}

export default Movies
