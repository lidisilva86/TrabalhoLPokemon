import Link from 'next/link'

type PokemonCardProps = {
  name: string
  image: string
}

export default function PokemonCard({ name, image }: PokemonCardProps) {
  return (
    <Link href={`/pokemon/${name}`} className="card">
      <img src={image} alt={name} />
      <h2>{name}</h2>
    </Link>
  )
}