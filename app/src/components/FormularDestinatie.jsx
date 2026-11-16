import { useState } from 'react'
import { valideaza } from '../utils/validare.js'

export default function FormularDestinatie({ onAdd, seTrimite }) {
  const [valori, setValori] = useState({ oras: '', tara: '', zile: '' })
  const [erori, setErori] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setValori((curent) => ({ ...curent, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const eroriNoi = valideaza(valori)
    setErori(eroriNoi)
    if (Object.keys(eroriNoi).length > 0) return

    try {
      await onAdd({
        oras: valori.oras.trim(),
        tara: valori.tara.trim(),
        zile: Number(valori.zile),
        vizitat: false,
      })
      setValori({ oras: '', tara: '', zile: '' })
    } catch (error) {
      setErori({ formular: error.message })
    }
  }

  return (
    <form className="formular" onSubmit={handleSubmit} noValidate>
      {['oras', 'tara', 'zile'].map((camp) => (
        <div className="camp" key={camp}>
          <input
            type={camp === 'zile' ? 'number' : 'text'}
            name={camp}
            value={valori[camp]}
            onChange={handleChange}
            className={erori[camp] ? 'invalid' : ''}
            placeholder={camp === 'oras' ? 'Oraș' : camp === 'tara' ? 'Țară' : 'Zile'}
          />
          {erori[camp] && <p className="eroare-camp">{erori[camp]}</p>}
        </div>
      ))}
      <button type="submit" disabled={seTrimite}>
        {seTrimite ? 'Se trimite...' : 'Adaugă'}
      </button>
      {erori.formular && <p className="eroare-camp">{erori.formular}</p>}
    </form>
  )
}
