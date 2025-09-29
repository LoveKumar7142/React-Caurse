import seriesData from '../api/seriesData.json'

const NetflixSeriesUsing_Loop = () =>{
    return(
        <ul>
            {seriesData.map((current_Element) => {
                return(
                    <li key = {current_Element.id}>
                        <div>
                            <img
                            src={current_Element.img_url}
                            alt={current_Element.name}
                            width= "30%" height = "30%" 
                            />
                        </div>
                        <h2>Name : {current_Element.name}</h2>
                        <h3>Rating : {current_Element.rating}</h3>
                        <p>Summary : {current_Element.description}</p>
                        <p>Genre : {current_Element.genre}</p>
                        <p>Cast : {current_Element.cast}</p>
                        <a href= {current_Element.watch_url} target='_blank'>
                            <button>Watch Now</button>
                        </a>
                    </li>
                );
            })}
        </ul>
    )
}

export default NetflixSeriesUsing_Loop;