import PropsTypes from 'prop-types'

const Cards = ({currMovie}) => {
    const {Title, Year, Type, Poster} = currMovie;
  return (
    <li>
        <div className="card">
            <img src={Poster} alt={Title} />
            <h3>{Title}</h3>
            <p>{Year}</p>
            <p>{Type}</p>
            <button>Watch Now</button>
        </div>
    </li>
  )
}

Cards.propTypes = {
  currMovie: PropsTypes.object.isRequired
}

export default Cards
