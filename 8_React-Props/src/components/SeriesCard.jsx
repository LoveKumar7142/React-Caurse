// export const SeriesCard = (props) => {     // hum yaha love ki jagha props ya kuch bhe likh sakte h agar hum props likh rahe h to sb jagha props kr dena love ki jagha  
export const SeriesCard = (love) => {

    // console.log(love);

    return (
        // yaha bina key ke bhe kam ho jaiga kuki apne key ko props me pass kiya h ook waha pass kena important h ook 

        // humne yaha currentElement eseliye likha h kuki humne peecha Love_Netflix me props me currentElement he pass kiya h agar hum 
        <li key={love.currentElement.id}>
            <div>
                <img
                src = {love.currentElement.img_url}
                alt = {love.currentElement.name}
                width = "40%" height = "40%"
                />
            </div>
            <h2>Name : {love.currentElement.name}</h2>
            <h3>Rating : {love.currentElement.rating}</h3>
            <p>Summary : {love.currentElement.descripting}</p>
            <p>Genre : {love.currentElement.genre}</p>
            <p>Cast : {love.currentElement.cast}</p>
            <a href = {love.currentElement.watch_url} target = "_blank">
                <button>Watch Now</button>
            </a>

        </li>
    )
}