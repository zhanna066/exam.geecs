import { useState, useEffect } from "react"
import api from "../data/api"
import '../pages/Home.css'

function Home() {
  const [pokemons, setPokemons] = useState([])

  async function getData() {
    try {
      const res = await api.get("pokemon?limit=20")

      const detailedData = await Promise.all(
        res.data.results.map(async (pokemon) => {
          const response = await api.get(`pokemon/${pokemon.name}`)
          return response.data
        })
      )

      setPokemons(detailedData)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getData()
  }, [])

  return (
    <div className="container">
      {pokemons.map((item) => (
        <div className="card" key={item.id}>
          <img
            className="pokemon-img"
            src={item.sprites.front_default}
            alt={item.name}
          />
          <h3 className="pokemon-name">{item.name}</h3>
        </div>
      ))}
    </div>
  )
}

export default Home