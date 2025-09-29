
// BY  passing perimeter using useEffect Hook and useParams hook
// export const getMovieData = async (movieId) => {
//     try {
//         const response = await fetch(`https://www.omdbapi.com/?i=${movieId}&apikey=${import.meta.env.VITE_API_KEY}`);
//         const data = await response.json();
//         return data;
//     } catch (error) {
//         console.error(error);
//     }
// }



//  by using params perimeter and useLoaderData hook and loader 

export const getMovieData = async ({params}) => {
    const movieId = params.movieID;
    // console.log(movieId)
    try {
        const response = await fetch(`https://www.omdbapi.com/?i=${movieId}&apikey=${import.meta.env.VITE_API_KEY}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error);
    }
}


