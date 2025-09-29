
// BY using useEffect Hook 

// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom"
// import { LoadingPage } from "../Pages/LoadingPage";
// import {getMovieData} from "../apis/Get_Movies_Details";

// const MovieDetails = () => {
//     const params  = useParams();
//     const [movie,setMovie] = useState(null);
//     const [loading,setLoading] = useState(false);
//     const movieId = params.movieID;

//     useEffect(() =>{
//        const LoadData = async () => {
//         const data = await getMovieData(movieId);
//         setMovie(data);
//         setLoading(true);

//        }
//        LoadData();

//     },[movieId])


//     if(!loading) return <LoadingPage />
//     console.log(movie)
//     const {Poster} = movie;

//     // console.log(params)
//   return (
//     <div>
//         <h1>Movie Details</h1>
//         <img src={Poster} alt="" />
//         <h1>{movie.Title}</h1>
//         <h2>{movie.Year}</h2>
//         <h3>{movie.Rated}</h3>
//         <h4>{movie.Released}</h4>
//         <h5>{movie.Runtime}</h5>
//     </div>
//   )
// }

// export default MovieDetails


// By using loader and useLoaderData Hook
import {NavLink, useLoaderData} from 'react-router-dom'
const MovieDetails = () => {
  const movie = useLoaderData();
  const {Poster, Title,Year,Rated} = movie;
  return (
    <div>
        <h1>Movie Details</h1>
        <img src={Poster} alt="" />
        <h1>{Title}</h1>
        <h2>{Year}</h2>
        <h3>{Rated}</h3>
        <h4>{movie.Released}</h4>
        <NavLink to = '/movies' >
          <button>Go Back</button>
        </NavLink>
      
    </div>
  )
}

export default MovieDetails

