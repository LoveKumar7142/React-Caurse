import {PropTypes} from 'prop-types'
const Cards = ({currMovie}) => {
    console.log(currMovie);
    const {Title,Type,Year,Poster} = currMovie;
  return (
    <li>
      <img src={Poster} alt="Error" />
        <h2>{Title}</h2>
        <p>{Type}</p>
        <p>{Year}</p>
    </li>
  )
}

Cards.propTypes = {
    currMovie: PropTypes.object.isRequired
}

export default Cards
