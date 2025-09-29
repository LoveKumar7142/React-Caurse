import { useState } from "react";


// chrome pr inspect krke usme network me jakr request pr jakr check krke dekho error dekhega 

const WrongWayToFetchApi = () => {

    const [pokemon, setPokemon] = useState([]);
    const Api = "https://pokeapi.co/api/v2/pokemon/pikachu";
    
    fetch(Api).then((res) => res.json()).then((data) => setPokemon([data])).catch((err) => console.log(err));
  return (
    <div>
        <ul>
        data : {pokemon.map((currElem)=>{
            return <li key={currElem.name}>
                {currElem.name} - {currElem.weight} - {currElem.height}
            </li>
        })}
        </ul>
      
    </div>
  )
}

export default WrongWayToFetchApi
