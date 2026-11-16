import { useEffect, useState } from 'react'
import { deleteDestinatie, getDestinatii, patchVizitat, postDestinatie } from './api/destinatii.js'
import { getNevizitate, totalZile } from './utils/destinatii.js'
import Cautare from './components/Cautare.jsx'
import FormularDestinatie from './components/FormularDestinatie.jsx'
import ListaDestinatii from './components/ListaDestinatii.jsx'
import Rezumat from './components/Rezumat.jsx'
import './App.css'

// Exercitiul 5: paginarea ramane pornita; pe cele sase destinatii arata „pagina 1 din 1”.
const PAGINARE_ACTIVA = true

export default function App() {
  const [destinatii, setDestinatii] = useState([])
  const [incarcare, setIncarcare] = useState(true)
  const [eroare, setEroare] = useState(null)
  const [seTrimite, setSeTrimite] = useState(false)
  const [cautare, setCautare] = useState('')
  const [pagina, setPagina] = useState(1)
  const [totalPagini, setTotalPagini] = useState(1)

  useEffect(() => {
    async function incarca() {
      setIncarcare(true)
      setEroare(null)
      try {
        const rezultat = await getDestinatii(PAGINARE_ACTIVA ? pagina : undefined)
        setDestinatii(rezultat.data)
        setTotalPagini(rezultat.pages)
      } catch (error) {
        setEroare(error.message)
      } finally {
        setIncarcare(false)
      }
    }

    incarca()
  }, [pagina])

  async function handleToggle(id) {
    const destinatie = destinatii.find((d) => d.id === id)
    try {
      const salvata = await patchVizitat(id, !destinatie.vizitat)
      setDestinatii((curent) => curent.map((d) => (d.id === id ? salvata : d)))
    } catch (error) {
      setEroare(error.message)
    }
  }

  async function handleAdd(destinatie) {
    setSeTrimite(true)
    try {
      const salvata = await postDestinatie(destinatie)
      setDestinatii((curent) => [...curent, salvata])
    } finally {
      setSeTrimite(false)
    }
  }

  async function handleDelete(id) {
    try {
      await deleteDestinatie(id)
      setDestinatii((curent) => curent.filter((d) => d.id !== id))
    } catch (error) {
      setEroare(error.message)
    }
  }

  if (incarcare) {
    return (
      <main>
        <h1>City Explorer</h1>
        <p className="stare">Se încarcă destinațiile...</p>
      </main>
    )
  }

  if (eroare && destinatii.length === 0) {
    return (
      <main>
        <h1>City Explorer</h1>
        <p className="stare eroare">A apărut o eroare: {eroare}</p>
      </main>
    )
  }

  const nevizitate = getNevizitate(destinatii)
  const text = cautare.trim().toLowerCase()
  const afisate = destinatii.filter(
    (d) => d.oras.toLowerCase().includes(text) || d.tara.toLowerCase().includes(text),
  )

  let continut
  if (destinatii.length === 0) {
    continut = (
      <p className="gol">
        Nu există încă nicio destinație. Adaugă prima destinație din formularul de mai sus.
      </p>
    )
  } else if (afisate.length === 0) {
    continut = <p className="gol">Niciun rezultat pentru «{cautare.trim()}».</p>
  } else {
    continut = (
      <ListaDestinatii destinatii={afisate} onToggle={handleToggle} onDelete={handleDelete} />
    )
  }

  return (
    <main>
      <h1>City Explorer</h1>
      {eroare && <p className="stare eroare">A apărut o eroare: {eroare}</p>}
      <Rezumat
        total={destinatii.length}
        nevizitate={nevizitate.length}
        zile={totalZile(nevizitate)}
      />
      <FormularDestinatie onAdd={handleAdd} seTrimite={seTrimite} />
      <Cautare valoare={cautare} onChange={setCautare} />
      {continut}
      {PAGINARE_ACTIVA && (
        <nav className="paginare" aria-label="Paginarea destinațiilor">
          <button
            type="button"
            disabled={pagina === 1}
            onClick={() => setPagina((curenta) => curenta - 1)}
          >
            Înapoi
          </button>
          <span>pagina {pagina} din {totalPagini}</span>
          <button
            type="button"
            disabled={pagina === totalPagini}
            onClick={() => setPagina((curenta) => curenta + 1)}
          >
            Înainte
          </button>
        </nav>
      )}
    </main>
  )
}
