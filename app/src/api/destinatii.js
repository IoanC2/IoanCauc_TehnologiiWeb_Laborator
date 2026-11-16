const API_URL = 'http://localhost:3001'

async function verificare(response) {
  if (!response.ok) {
    throw new Error(`Serverul a răspuns cu ${response.status}`)
  }

  return response.json()
}

export async function getDestinatii(pagina) {
  const query = pagina === undefined ? '' : `?_page=${pagina}&_per_page=20`
  const response = await verificare(await fetch(`${API_URL}/destinatii${query}`))

  if (Array.isArray(response)) {
    return { data: response, pages: 1, items: response.length }
  }

  return response
}

export async function postDestinatie(destinatie) {
  return verificare(await fetch(`${API_URL}/destinatii`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(destinatie),
  }))
}

export async function patchVizitat(id, vizitat) {
  return verificare(await fetch(`${API_URL}/destinatii/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ vizitat }),
  }))
}

export async function deleteDestinatie(id) {
  return verificare(await fetch(`${API_URL}/destinatii/${id}`, {
    method: 'DELETE',
  }))
}
