# Weather Forecast

Language for the client-side weather forecast experience.

## Language

**Selected City**:
A city chosen in the search modal, persisted in browser storage, and used as the source of weather data.
_Avoid_: Default city, current city

**No-city State**:
The initial state before a Selected City exists; it presents the weather layout without location-derived values.
_Avoid_: Empty dashboard, default weather

**Local Weather Timezone**:
The timezone returned for the Selected City and used when interpreting and presenting its forecast dates and times.
_Avoid_: Browser timezone, application timezone

**City Selector**:
The button that represents the Selected City or the No-city State and opens the city-search dialog.
_Avoid_: City label, location text

**Weather View Model**:
The UI-ready current-weather and seven-day forecast data derived from an Open-Meteo response for one Selected City.
_Avoid_: API response, weather cache
