import PokemonCard from '@/components/PokemonCard'

type PokemonListItem = {
  name: string
  url: string
}

type PokemonApiResponse = {
  results: PokemonListItem[]
}

export default async function Home() {
  const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20', {
    cache: 'no-store',
  })

  const data: PokemonApiResponse = await response.json()

  const pokemons = data.results.map((pokemon, index) => ({
    name: pokemon.name,
    image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`,
  }))

  return (
    <section>
      <h2>Lista de Pokémon</h2>

      <div className="grid">
        {pokemons.map((pokemon) => (
          <PokemonCard
            key={pokemon.name}
            name={pokemon.name}
            image={pokemon.image}
          />
        ))}
      </div>
    </section>
  )
}