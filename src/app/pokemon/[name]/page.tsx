import Link from 'next/link'

type PokemonDetailsPageProps = {
  params: Promise<{
    name: string
  }>
}

type PokemonDetails = {
  name: string
  height: number
  weight: number
  abilities: {
    ability: {
      name: string
    }
  }[]
  types: {
    type: {
      name: string
    }
  }[]
  sprites: {
    front_default: string
  }
}

export default async function PokemonDetailsPage({
  params,
}: PokemonDetailsPageProps) {
  const { name } = await params

  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${name}`,
    {
      cache: 'no-store',
    }
  )

  if (!response.ok) {
    return (
      <section className="details">
        <Link href="/" className="button">
          ← Voltar
        </Link>

        <h2>Pokémon não encontrado</h2>
      </section>
    )
  }

  const pokemon: PokemonDetails = await response.json()

  return (
    <section className="details">
      {/* BOTÃO VOLTAR */}
      <Link href="/" className="button">
        ← Voltar
      </Link>

      {/* NOME */}
      <h2>{pokemon.name}</h2>

      {/* IMAGEM */}
      <img src={pokemon.sprites.front_default} alt={pokemon.name} />

      {/* INFO */}
      <p>
        <strong>Altura:</strong> {pokemon.height}
      </p>

      <p>
        <strong>Peso:</strong> {pokemon.weight}
      </p>

      {/* TIPOS */}
      <div>
        <strong>Tipos:</strong>
        <ul>
          {pokemon.types.map((item) => (
            <li key={item.type.name}>{item.type.name}</li>
          ))}
        </ul>
      </div>

      {/* HABILIDADES */}
      <div>
        <strong>Habilidades:</strong>
        <ul>
          {pokemon.abilities.slice(0, 3).map((item) => (
            <li key={item.ability.name}>{item.ability.name}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}