const NetflixDynamicCard = () => {
    const summary = "First series is a fantasy series that follows the protagonist, Amelia, as she navigates the complexities of the magical world of Wonderland."
    const name = "First series";
    const rating = 8.7;

    const returnName = () =>{
        const genre = "fantasy"
        return genre;
    }
    return (
        <div>
            <img src="anime.jpg" alt="anime.jpg" width="40%" height="40%" />
            <h2>{name}</h2>
            <h3>Rating : {rating}</h3>
            {/* Now we can use javascript expression in jsx dynamically */}
            <h3>IMDB Rating : {3.4+4.6}</h3>

            {/* now we can call the javascript function dynamically in jsx  */}
            <h3>Genre : {returnName()}</h3>
            <p>Summery : {summary}</p>
        </div>
    )
}

export default NetflixDynamicCard;