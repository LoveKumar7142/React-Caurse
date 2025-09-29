import {PropTypes} from 'prop-types'
const Cards = ({currMovie}) => {
    const {Title, Year, Type, Poster} = currMovie;
  return (
    <li>
        <div className="card">
            <img src={Poster} alt={Title} />
            <h3>{Title}</h3>
            <p>{Year}</p>
            <p>{Type}</p>
        </div>
      
    </li>
  )
}

Cards.propTypes = {
  currMovie: PropTypes.object.isRequired
}

export default Cards
