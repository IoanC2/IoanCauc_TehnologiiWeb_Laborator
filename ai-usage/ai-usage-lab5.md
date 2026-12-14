# AI usage - Laboratorul 5

| Ce am făcut la laborator | Ajutorul primit de la AI |
|---|---|
| Am creat directorul `server` cu `schema.sql`, `docker-compose.yml`, `.env` și `package.json` și am pornit MariaDB în container. | Am primit explicații despre volumul de date, portul 3306 și de ce utilizatorul `web` are gazda `%`. |
| Am scris `db.js` cu pool-ul de conexiuni și ruta `GET /api/destinatii`, cu conversiile pentru `id` și `vizitat`. | AI-ul mi-a explicat de ce `BOOLEAN` sosește ca 0/1 și de ce `SUM` și `AVG` sosesc ca șiruri. |
| Am scris rutele `POST`, `PATCH` și `DELETE`, cu validare pe server și codurile 201, 400 și 404. | Am primit ajutor la verificarea lui `affectedRows` și la folosirea lui `return` înaintea răspunsurilor de eroare. |
| Am legat interfața de noul API, am scos paginarea și am refăcut panoul de statistici peste ruta `/api/statistici`. | AI-ul a rescris componenta `PanouStatistici` (arhiva lucrării nu era disponibilă) și m-a ajutat la `getStatistici`. |
| Am scris middleware-ul `jurnal.js` și raportul `GET /api/jurnal/raport`, întâi cu filtrul lipit, apoi cu parametri. | Am primit explicații despre `res.on('finish')`, `req.originalUrl` și despre injecția SQL cu `GET' OR '1'='1` și `O'Brien`. |
| Am mutat `app.use(jurnal)` înaintea lui `cors()` ca să fie înregistrate și cererile `OPTIONS`. | AI-ul mi-a explicat că `cors()` răspunde singur la preflight, fără `next()`. |
| Am generat 200 000 de rânduri, am citit `EXPLAIN` și am creat indexul `idx_oras`. | Am primit ajutor la interpretarea coloanelor `type`, `key`, `rows` și la concluziile fișei. |