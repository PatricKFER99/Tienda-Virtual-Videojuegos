import { useState, useEffect } from 'react'

function App() {
  const [games, setGames] = useState([])
  const [heroGame, setHeroGame] = useState(null)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  const API_KEY = 'c542e67aec3a4340908f9de9e86038af'

  const categories = [
    { id: 'action', name: '💥 Acción' },
    { id: 'rpg', name: '🧙‍♂️ RPG' },
    { id: 'strategy', name: '🧠 Estrategia' },
    { id: 'shooter', name: '🔫 Shooter' },
    { id: 'racing', name: '🏎️ Carreras' },
    { id: 'sports', name: '⚽ Deportes' },
  ]

  const fetchGames = async (query = '', genre = '') => {
    setLoading(true)
    try {
      let url = `https://api.rawg.io/api/games?key=${API_KEY}&page_size=20&ordering=-added`
      if (query) url = `https://api.rawg.io/api/games?key=${API_KEY}&search=${query}&page_size=20`
      else if (genre) url = `https://api.rawg.io/api/games?key=${API_KEY}&genres=${genre}&page_size=20&ordering=-added`

      const res = await fetch(url)
      const data = await res.json()
      
      if (data.results.length > 0) {
        if (!query && !genre) {
            setHeroGame(data.results[0]) 
            setGames(data.results.slice(1)) 
        } else {
            setHeroGame(null)
            setGames(data.results)
        }
      }
    } catch (e) { console.error(e) }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchGames() }, [])

  // ESTILOS EN LÍNEA PARA FORZAR EL DISEÑO (A prueba de fallos)
  const styles = {
    container: { backgroundColor: '#050505', minHeight: '100vh', color: 'white', fontFamily: 'Arial, sans-serif' },
    navbar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 40px', backgroundColor: 'rgba(0,0,0,0.9)', borderBottom: '1px solid #333', position: 'sticky', top: 0, zIndex: 100 },
    grid: { 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', // ESTO CREA LAS COLUMNAS
        gap: '25px', // ESTO CREA EL ESPACIO ENTRE CARTAS
        padding: '40px' 
    },
    card: { backgroundColor: '#151515', borderRadius: '15px', overflow: 'hidden', border: '1px solid #333', transition: 'transform 0.2s', cursor: 'pointer' },
    image: { width: '100%', height: '200px', objectFit: 'cover' },
    btnCat: { background: '#222', color: '#fff', border: '1px solid #444', padding: '8px 20px', borderRadius: '20px', cursor: 'pointer', margin: '0 5px', fontSize: '14px' },
    hero: { position: 'relative', height: '400px', width: '100%', overflow: 'hidden', borderBottom: '4px solid #7000ff' }
  }

  return (
    <div style={styles.container}>
      
      {/* NAVBAR */}
      <nav style={styles.navbar}>
        <div style={{ fontSize: '24px', fontWeight: '900', letterSpacing: '2px' }}>
            DATA<span style={{ color: '#7000ff' }}>VICTORY</span>
        </div>
        <div style={{ display: 'flex', gap: '10px', width: '100%', maxWidth: '500px' }}>
            <input 
                type="text" 
                placeholder="Buscar juego..." 
                style={{ width: '100%', padding: '10px 20px', borderRadius: '30px', border: 'none', background: '#222', color: 'white' }}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && fetchGames(search)}
            />
        </div>
      </nav>

      {/* HERO SECTION (BANNER) */}
      {heroGame && (
        <div style={styles.hero}>
            <img src={heroGame.background_image} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} />
            <div style={{ position: 'absolute', bottom: '40px', left: '40px', zIndex: 10 }}>
                <span style={{ backgroundColor: '#7000ff', padding: '5px 10px', borderRadius: '5px', fontSize: '12px', fontWeight: 'bold' }}>DESTACADO</span>
                <h1 style={{ fontSize: '50px', margin: '10px 0', textShadow: '2px 2px 4px black' }}>{heroGame.name}</h1>
                <button style={{ padding: '12px 30px', background: 'white', color: 'black', border: 'none', borderRadius: '30px', fontWeight: 'bold', cursor: 'pointer' }}>JUGAR AHORA</button>
            </div>
        </div>
      )}

      {/* CATEGORÍAS */}
      <div style={{ padding: '20px 40px', background: '#0a0a0a', overflowX: 'auto', whiteSpace: 'nowrap', borderBottom: '1px solid #222' }}>
        {categories.map(cat => (
            <button key={cat.id} onClick={() => fetchGames('', cat.id)} style={styles.btnCat}>
                {cat.name}
            </button>
        ))}
      </div>

      {/* GRID DE JUEGOS */}
      <main style={styles.grid}>
        {loading ? <h2 style={{color: '#7000ff'}}>Cargando juegos...</h2> : games.map(game => (
            <div key={game.id} style={styles.card} className="game-card">
                <div style={{ position: 'relative' }}>
                    <img src={game.background_image} style={styles.image} />
                    <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(0,0,0,0.8)', padding: '5px', borderRadius: '5px', fontWeight: 'bold', color: '#ffcc00' }}>
                        ★ {game.rating}
                    </div>
                </div>
                <div style={{ padding: '20px' }}>
                    <h3 style={{ margin: '0 0 10px 0', fontSize: '18px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{game.name}</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#888', fontSize: '14px' }}>
                        <span>{game.released?.split('-')[0]}</span>
                        <span style={{ color: '#7000ff', fontWeight: 'bold' }}>VER DETALLES</span>
                    </div>
                </div>
            </div>
        ))}
      </main>

      {/* FOOTER */}
      <footer style={{ padding: '40px', textAlign: 'center', borderTop: '1px solid #333', color: '#666' }}>
        <p>Desarrollado por <strong style={{ color: 'white' }}>PATRICK FERNANDO LOPEZ MEZA</strong></p>
        <p style={{ fontSize: '12px' }}>© 2026 DataGameVictory Inc.</p>
      </footer>
    </div>
  )
}

export default App