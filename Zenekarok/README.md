# Rockzenekarok backend API

## Telepítés
1. Nyisd meg a projekt mappáját terminálban.
2. Futtasd: `npm install`
3. Másold le a `.env.example` fájlt `.env` néven.
4. A `.env` fájlban állítsd be a saját MySQL adataidat.
5. Importáld a `db/rock_zenekarok_70s.sql` fájlt phpMyAdminban vagy MySQL-ben.
6. Indítsd el: `npm start`

A szerver alapértelmezett címe: `http://localhost:3000`.

## Végpontok

| Metódus | URL | Leírás |
|---|---|---|
| GET | `/api/zenekar` | Az összes zenekar összes mezőjének lekérdezése |
| POST | `/api/ujzenekar` | Új zenekar hozzáadása |
| GET | `/api/stilus` | A zenei stílusok neveinek lekérdezése |

## POST példa

```json
{
  "nev": "Tesztzenekar",
  "stilus_id": 2,
  "orszag": "Magyarország",
  "varos": "Budapest",
  "aktiv_evek": "1975-1985",
  "tagok": "Teszt Elek, Minta János",
  "legsikeresebb_album": "Teszt album",
  "kep_url": "https://example.com/zenekar.jpg"
}
```

Siker esetén a válasz `201` státuszkód és például `{ "id": 7 }`. Hiányzó kötelező adat esetén `400` és `Hiányos adatok.`.

## Postman teszt
Importáld a `Backend_teszt.postman_collection.json` fájlt Postmanbe. A kollekció tartalmazza a három előírt végpont tesztjét, valamint a hiányos POST kérés tesztjét.
