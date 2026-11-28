# Open-Meteo Request Contract

Verified 2026-11-26 against Open-Meteo's official documentation.

## City search

Use the Geocoding API when the trimmed search term has at least two characters:

```text
GET https://geocoding-api.open-meteo.com/v1/search
  ?name={query}
  &count=10
  &language=hu
  &format=json
```

The API returns a `results` list. For each selectable result, retain `id`, `name`, `latitude`, `longitude`, `country`, `admin1`, and `timezone` for display and selection. Persist only the selected city's display identity and coordinates; weather data remains transient.

The Geocoding API documents `name` as required, `count` as optional, and location fields including latitude, longitude, country, and timezone. Its matching rules state that empty and one-character searches return no results. [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)

## Weather request

For a Selected City, use one Forecast API request:

```text
GET https://api.open-meteo.com/v1/forecast
  ?latitude={latitude}
  &longitude={longitude}
  &current=temperature_2m,weather_code
  &daily=weather_code,precipitation_probability_max,temperature_2m_min,temperature_2m_max
  &timezone=auto
  &forecast_days=7
```

`timezone=auto` resolves the timezone from the supplied coordinates. Daily variables require a timezone; the response returns `timezone` and ISO-8601 daily boundaries in that requested timezone. `forecast_days=7` makes the required forecast window explicit. [Open-Meteo Forecast API](https://open-meteo.com/en/docs)

## View-model mapping

| UI need                          | Response field                               |
| -------------------------------- | -------------------------------------------- |
| Current temperature              | `current.temperature_2m`                     |
| Current condition icon           | `current.weather_code`                       |
| City-local timezone              | `timezone`                                   |
| Weekday/date                     | `daily.time[index]`                          |
| Forecast condition icon          | `daily.weather_code[index]`                  |
| Precipitation probability        | `daily.precipitation_probability_max[index]` |
| Minimum temperature              | `daily.temperature_2m_min[index]`            |
| Maximum temperature / chart line | `daily.temperature_2m_max[index]`            |

Every `daily` field is an index-aligned array with the corresponding `daily.time` entry. The Forecast API documents `current` and `daily` response objects, including `weather_code`, daily maximum/minimum temperatures, and maximum precipitation probability. [Open-Meteo Forecast API](https://open-meteo.com/en/docs)

## Weather-icon groups

Map WMO weather codes to the agreed local SVG groups:

- Sun: `0`
- Partly cloudy: `1`, `2`
- Cloudy: `3`, `45`, `48`
- Rain: `51`–`57`, `61`–`67`, `80`–`82`
- Snow: `71`–`77`, `85`, `86`
- Thunderstorm: `95`, `96`, `99`

This preserves a deliberately small presentation vocabulary while covering Open-Meteo's documented WMO weather-code values. [WMO Weather interpretation codes in the Forecast API](https://open-meteo.com/en/docs)
