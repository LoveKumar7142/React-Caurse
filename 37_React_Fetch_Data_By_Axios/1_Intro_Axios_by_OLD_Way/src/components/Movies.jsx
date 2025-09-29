import { useEffect, useState } from "react"
import axios from "axios";
import Cards from "./Cards";

const Movies = () => {
    const [data,setData] = useState([]);
    const API = `https://www.omdbapi.com/?i=tt3896198&apikey=31257d53&s=titanic`;

    const getMovieData = async () =>{
        try{
            const res = await axios.get(API);
            // console.log(res);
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
