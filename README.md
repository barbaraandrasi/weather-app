# Magyar időjárás-előrejelzés

Egy reszponzív, magyar nyelvű React alkalmazás, amely egy kiválasztott város aktuális időjárását és hét napos előrejelzését mutatja.

## Indítás

Node.js 20 vagy újabb verzió szükséges.

```bash
npm install
npm run dev
```

Az ellenőrzések:

```bash
npm run lint
npm test
npm run build
```

## Technológia

- React és Vite a kliensalkalmazáshoz
- Recharts a napi maximumhőmérsékletek grafikonjához
- Vitest a tiszta időjárási transzformációk és a Selected City tárolásának teszteléséhez
- ESLint statikus ellenőrzéshez

## Működés

Első indításkor az alkalmazás a **No-city State** állapotot mutatja, helykitöltőkkel az adatok helyén. A 'Válassz egy várost'-ra kattintva, legalább két karakter beírása után a kereső az Open-Meteo találatait jeleníti meg magyar nyelven. A választott **Selected City** neve és koordinátái a böngésző localStorage tárában maradnak meg; időjárási adatok nem kerülnek tárolásra.

A kiválasztott városhoz minden indításkor friss előrejelzés érkezik. A napi adatok a válaszban megadott **Local Weather Timezone** szerint jelennek meg.

## Adatforrás

Az alkalmazás az [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) és az [Open-Meteo Forecast API](https://open-meteo.com/en/docs) szolgáltatásait használja. Az időjárási kódok értelmezése az Open-Meteo dokumentációjára épül.
