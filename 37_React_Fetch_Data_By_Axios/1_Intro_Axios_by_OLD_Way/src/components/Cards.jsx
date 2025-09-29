import PropTypes from 'prop-types'

const Cards = ({movieData}) => {
    const {Title, Year, imdbID, Type, Poster} = movieData;
  return (
    <li>
        <div className='card'>
            <img src={Poster} alt={Title} />
            <h2>{Title}</h2>
            <p>{Year}</p>
            <p>{imdbID}</p>
            <p>{Type}</p>
            <button>Warch Now</button>
        </div>
        
    </li>
  )
}

Cards.propTypes = {
    movieData: PropTypes.shape({
        Title: PropTypes.string.isRequired,
        Year: PropTypes.string.isRequired,
        imdbID: PropTypes.string.isRequired,
        Type: PropTypes.string.isRequired,
        Poster: PropTypes.string.isRequired
    })
}

export default Cards
