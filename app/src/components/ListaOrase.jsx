import { useEffect, useState } from 'react'
import { getOrase } from '../api/orase.js'

export default function ListaOrase() {
  const [orase, setOrase] = useState([])
  const [incarcare, setIncarcare] = useState(true)
  const [eroare, setEroare] = useState(null)

  useEffect(() => {
    async function incarca() {
      try {
        setOrase(await getOrase())
      } catch (error) {
        setEroare(error.message)
      } finally {
        setIncarcare(false)
      }
    }

    incarca()
  }, [])

  if (incarcare) return <p>Se încarcă orașele...</p>
  if (eroare) return <p>A apărut o eroare: {eroare}</p>

  return (
    <ul>
      {orase.map((oras) => <li key={oras.id}>{oras.oras}, {oras.tara} - {oras.pret} euro</li>)}
    </ul>
  )
}
