import love from'./Netflix.module.css';

export const SeriesCard = (props) => {
    const {id, img_url, name, rating,description,cast,genre,watch_url} = props.data;

    const btn_style = {
        backgroundColor: rating >= 8.5? " rgb(10, 181, 10)": "rgb(229, 229, 43)",
        // color: "white",
        padding: "10px 20px",
        borderRadius: "5px",
        textDecoration: "none",
        cursor: "pointer"
    }

    const ratingCondition = rating >= 8.5 ? love[`super-hit`]: love.average;
    return (
        <li key={id} className={love['card-content']}>

            <div>
                <img src={img_url} alt={name} width="40%" height="40%" />
            </div>
            <div className={love.content}>
                <h2>Name : {name}</h2>
                <h3>Rating : <span className= {`${love.rating} ${ratingCondition}`}>{rating}</span></h3>
                <p><strong>Summary : </strong>{description}</p>
                <p><strong>Genre : </strong> {genre}</p>
                <p><strong>Cast : </strong>{cast}</p>
                <a href={watch_url} target='_blank'>
                    <button style={btn_style}>Watch Now</button>
                </a>
            </div>
        </li>
    )
}