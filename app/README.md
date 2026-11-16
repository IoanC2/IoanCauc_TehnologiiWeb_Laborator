# City Explorer - Laboratorul 4

Implementarea cerințelor despre API, formulare controlate, stări asincrone,
statistici și paginare.

## Pornire

```powershell
npm install
npx json-server db.json --port 3001
```

Într-un al doilea terminal:

```powershell
npm install
npm run dev
```

Pentru exercițiul 5:

```powershell
node genereaza.js
npx json-server db-mare.json --port 3002
```

În `src/api/destinatii.js`, schimbă temporar portul API la `3002`, apoi
reîncarcă aplicația și măsoară varianta cu 2.000 de destinații. Pentru
varianta nepaginată, setează temporar `PAGINARE_ACTIVA` la `false` în
`src/App.jsx`; pentru varianta paginată, readu valoarea la `true`.
