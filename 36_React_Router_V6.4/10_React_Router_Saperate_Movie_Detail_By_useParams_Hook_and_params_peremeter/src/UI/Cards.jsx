import PropsTypes from 'prop-types'
import { NavLink } from 'react-router-dom';

const Cards = ({ currMovie }) => {
  const { Title, Year, Type, Poster ,imdbID} = currMovie;
  return (
    <li>
      <div className="card">
        <img src={Poster} alt={Title} />
        <h3>{Title}</h3>
        <p>{Year}</p>
        <p>{Type}</p>
        <NavLink to={`/movies/${imdbID}`}>
          <button>Watch Now</button>
        </NavLink>
      </div>
    </li>
  )
}

Cards.propTypes = {
  currMovie: PropsTypes.object.isRequired
}

export default Cards
