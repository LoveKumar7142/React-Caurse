import seriesData from '../api/seriesData.json';

export const NetflixSeries = () => {
    return (
        <>
            <div>
                <img src={seriesData[0].img_url}
                alt={seriesData[0].name}
                width= "30%" height = "30%" 
                />
            </div>
            <h2>Name : {seriesData[0].name}</h2>
            <h3>rating : {seriesData[0].rating}</h3>
            <p>Summary : {seriesData[0].description}</p>
            <p>cast : {seriesData[0].cast}</p>
            <p>Genre : {seriesData[0].genre}</p>
            <a href= {seriesData[0].watch_url} target='_blank'>
                <button>Watch Now</button>
            </a>
            <div>
                <img src={seriesData[1].img_url}
                alt={seriesData[1].name}
                width= "30%" height = "30%" 
                />
            </div>
            <h2>Name : {seriesData[1].name}</h2>
            <h3>rating : {seriesData[1].rating}</h3>
            <p>Summary : {seriesData[1].description}</p>
            <p>cast : {seriesData[1].cast}</p>
            <p>Genre : {seriesData[1].genre}</p>
            <a href= {seriesData[1].watch_url} target='_blank'>
                <button>Watch Now</button>
            </a>
            <div>
                <img src={seriesData[2].img_url}
                alt={seriesData[2].name}
                width= "30%" height = "30%" 
                />
            </div>
            <h2>Name : {seriesData[2].name}</h2>
            <h3>rating : {seriesData[2].rating}</h3>
            <p>Summary : {seriesData[2].description}</p>
            <p>cast : {seriesData[2].cast}</p>
            <p>Genre : {seriesData[2].genre}</p>
            <a href= {seriesData[2].watch_url} target='_blank'>
                <button>Watch Now</button>
            </a>
            <div>
                <img src={seriesData[3].img_url}
                alt={seriesData[3].name}
                width= "30%" height = "30%" 
                />
            </div>
            <h2>Name : {seriesData[3].name}</h2>
            <h3>rating : {seriesData[3].rating}</h3>
            <p>Summary : {seriesData[3].description}</p>
            <p>cast : {seriesData[3].cast}</p>
            <p>Genre : {seriesData[3].genre}</p>
            <a href= {seriesData[3].watch_url} target='_blank'>
                <button>Watch Now</button>
            </a>
            <div>
                <img src={seriesData[4].img_url}
                alt={seriesData[4].name}
                width= "30%" height = "30%" 
                />
            </div>
            <h2>Name : {seriesData[4].name}</h2>
            <h3>rating : {seriesData[4].rating}</h3>
            <p>Summary : {seriesData[4].description}</p>
            <p>cast : {seriesData[4].cast}</p>
            <p>Genre : {seriesData[4].genre}</p>
            <a href= {seriesData[4].watch_url} target='_blank'>
                <button>Watch Now</button>
            </a>
            <div>
                <img src={seriesData[5].img_url}
                alt={seriesData[5].name}
                width= "30%" height = "30%" 
                />
            </div>
            <h2>Name : {seriesData[5].name}</h2>
            <h3>rating : {seriesData[5].rating}</h3>
            <p>Summary : {seriesData[5].description}</p>
            <p>cast : {seriesData[5].cast}</p>
            <p>Genre : {seriesData[5].genre}</p>
            <a href= {seriesData[5].watch_url} target='_blank'>
                <button>Watch Now</button>
            </a>
            <div>
                <img src={seriesData[6].img_url}
                alt={seriesData[6].name}
                width= "30%" height = "30%" 
                />
            </div>
            <h2>Name : {seriesData[6].name}</h2>
            <h3>rating : {seriesData[6].rating}</h3>
            <p>Summary : {seriesData[6].description}</p>
            <p>cast : {seriesData[6].cast}</p>
            <p>Genre : {seriesData[6].genre}</p>
            <a href= {seriesData[6].watch_url} target='_blank'>
                <button>Watch Now</button>
            </a>

        </>
    )
}