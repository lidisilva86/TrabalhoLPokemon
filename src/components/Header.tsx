import Link from 'next/link'

export default function Header() {
  return (
    <header className="header">
      <div className="container">
        <h1>Pokédex Next</h1>

        <nav>
          <Link href="/">Início</Link>
          <Link href="/sobre">Sobre</Link>
        </nav>
      </div>
    </header>
  )
}