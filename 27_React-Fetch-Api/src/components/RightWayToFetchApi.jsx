import { useEffect, useState } from "react"

const RightWayToFetchApi = () => {
    const [pokemon, setPokemon] = useState([])

    const Api = "https://pokeapi.co/api/v2/pokemon/squirtle";
    useEffect(() =>{
        fetch(Api)
       .then(response => response.json())
       .then(data => setPokemon([data]))
       .catch(error => console.error('Error:', error))
    },[])
    console.log(pokemon)
  return (
    <div>
        {pokemon.map(pokemon => (
            <div key={pokemon.id}>
                <h2>{pokemon.name}</h2>
                <img src={pokemon.sprites.front_default} alt={pokemon.name} />
            </div>
        ))}
      
    </div>
  )
}

export default RightWayToFetchApi
