import styled from 'styled-components';
import love from "./Netflix.module.css";


// Style Object ke saath Transient Prop ($rating)
    // const ButtonLove = styled("button")(({ $rating }) => ({
    //     backgroundColor: $rating >= 8.5 ? "rgb(10, 181, 10)" : "rgb(205, 205, 9)",
    //     color: "white",
    //     padding: "10px 20px",
    //     borderRadius: "5px",
    //     textDecoration: "none",
    //     cursor: "pointer",
    //     border: "none",
    // }));

    // const Rating = styled("h3")({
    //     color: "green",
    // });

    
//     // by using template laterals
    const ButtonLove = styled.button`
    background-color: ${(props) => props.rating>=8.5? "rgb(10, 181, 10)" : "rgb(205, 205, 9)"};
    color: white;
    padding: 10px 20px;
    border-radius: 5px;
    text-decoration: none;
    cursor: pointer;
    border: none;
`;

const Rating = styled.h3`
    color: green;
    font-size: 1.5em;
`;



export const SeriesCard = (props) => {
    const {
        id,
        img_url,
        name,
        rating,
        description,
        genre,
        cast,
        watch_url
    } = props.data;
    
    // const style_btn = {
    //     backgroundColor: rating >= 8.5? "rgb(10, 181, 10)" : "rgb(205, 205, 9)",
    //     color: "white",
    //     padding: "10px 20px",
    //     borderRadius: "5px",
    //     textDecoration: "none",
    //     cursor: "pointer",
    //     border: "none"
    // }





    const ratingCondition = rating>=8.5 ? love['super-hit']: love.average;
    return (
        <li className={love['multi-cards']}>
            <div>
                <img
                    src={img_url}
                    alt={name}
                    width="40%" height="40%" />
            </div>
            <div className={love['card-content']}>
                <h2>Name : {name}</h2>
                <Rating>
                    Rating :
                    <span className={`${love.rating} ${ratingCondition}`}> 
                        {rating}
                    </span>
                </Rating>
                <p>Summary : {description}</p>
                <p>Genre : {genre}</p>
                <p>Cast : {cast}</p>
                <a
                    href={watch_url}>
                    {/* <button style={style_btn}>Watch Now</button> */}

                    {/* bY USING TEMPLATE laterals */}
                    <ButtonLove $rating = { rating }> Watch Now </ButtonLove>

                    {/* by using style object  */}
                    {/* <ButtonLove> Watch Now </ButtonLove> */}
                </a>
            </div>
        </li>
    )

}