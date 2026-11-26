# Hungarian Weather Forecast Frontend

Status: ready-for-agent

## Problem Statement

The applicant needs a polished Hungarian weather-forecast frontend for the homework brief. It must work without a preselected city, let the user choose and retain a **Selected City**, show current and seven-day weather in that city's **Local Weather Timezone**, and faithfully follow the supplied desktop and mobile visual reference.

## Solution

Create a React, JavaScript, and Vite single-page weather experience backed by Open-Meteo. On first launch, the app shows the **No-city State** over the agreed blue gradient and opens the city-search dialog. Once the user selects a city, the app persists its identity and coordinates, fetches fresh weather data, and renders a **Weather View Model** containing current conditions, seven daily rows, and a daily-maximum-temperature chart.

The interface is Hungarian, responsive, keyboard accessible, and visually follows the supplied desktop/mobile compositions. It remains intentionally small: no account system, custom backend, or deployment requirement.

## User Stories

1. As a first-time visitor, I want to see the weather interface without invented weather values, so that I know I must choose a city before viewing live data.
2. As a first-time visitor, I want the city-search dialog to open when no **Selected City** exists, so that I can begin using the app immediately.
3. As a visitor in the **No-city State**, I want to see `Válassz egy várost` and a sun icon, so that the empty interface remains visually intentional.
4. As a visitor, I want all visible UI copy to be Hungarian, so that the application matches the assignment language.
5. As a visitor, I want to activate the **City Selector** by clicking it or using the keyboard, so that city selection is accessible.
6. As a keyboard user, I want focus to move into the city-search field when the dialog opens, so that I can search without using a mouse.
7. As a keyboard user, I want to close the dialog with Escape and return focus to the **City Selector**, so that dialog interaction is predictable.
8. As a visitor, I want the **City Selector** to remain visually border-free by default but gain a thin outline on hover and keyboard focus, so that it matches the visual reference without hiding interactivity.
9. As a visitor, I want to search cities in Hungarian after entering at least two characters, so that I can find a relevant location efficiently.
10. As a visitor, I want to choose among multiple geocoding results, so that I can select the correct city when names are ambiguous.
11. As a visitor, I want the selected result to identify its city and regional/country context, so that I can make an informed choice.
12. As a returning visitor, I want my **Selected City** restored from browser storage, so that I do not have to choose it again.
13. As a returning visitor, I want fresh weather fetched for the restored **Selected City**, so that stale forecast data is not stored as though it were current.
14. As a visitor, I want the location name to replace `Válassz egy várost` after selection, so that the displayed weather has clear context.
15. As a visitor, I want to see the current temperature and condition icon for my **Selected City**, so that I can understand current conditions at a glance.
16. As a visitor, I want weather icons to reflect the returned weather condition, so that clear, cloudy, rainy, snowy, and thunderstorm conditions are visually distinguishable.
17. As a visitor, I want to see seven forecast rows with Hungarian weekday labels ordered from `Hétfő` through `Vasárnap`, so that the forecast is easy to scan.
18. As a visitor, I want each forecast row to show a weather icon, precipitation probability, and minimum/maximum temperature, so that I can compare upcoming conditions.
19. As a visitor, I want dates and daily weather boundaries interpreted in the **Local Weather Timezone** of my **Selected City**, so that the forecast is not shifted by my device timezone.
20. As a visitor, I want a visual chart of daily maximum temperatures, so that I can recognize the week's trend quickly.
21. As a screen-reader user, I want the forecast rows to provide the textual equivalent of charted daily maxima, so that the chart is not my only route to the information.
22. As a visitor, I want the desktop layout to present current conditions, forecast, chart, and footer in the supplied wide composition, so that it matches the reference.
23. As a mobile visitor, I want the same content to stack as current conditions, forecast, chart, and footer below the mobile breakpoint, so that it is usable on a narrow display.
24. As a visitor, I want a compact Hungarian loading indication while weather is requested, so that I understand why data is not yet present.
25. As a visitor, I want a compact Hungarian error message and retry action when a request fails, so that I can recover without losing prior successful weather data.
26. As an applicant, I want the footer label `Jelentkező neve` retained as editable presentation text, so that I can replace it with my name before submission.
27. As an evaluator, I want clear Hungarian setup and run instructions, so that I can run the project without additional guidance.
28. As an evaluator, I want the README to state the technology choices and Open-Meteo attribution, so that the project’s implementation and data source are transparent.

## Implementation Decisions

- Use React with JavaScript and Vite. Use Recharts for the temperature visualization, ESLint for linting, and Vitest for focused unit tests.
- `App` owns the **Selected City** and whether the city-search dialog is open. It restores the stored city on launch and coordinates the top-level UI.
- A `useWeather` hook receives the **Selected City** and owns request status, retry behavior, errors, fresh fetches, and construction of the **Weather View Model**. No global-state library is used.
- The visual hierarchy is represented by focused components for the **City Selector**, city-search dialog, current conditions, forecast list and rows, temperature chart, and applicant footer.
- Keep the API clients, browser storage adapter, **Weather View Model** transformation, weather-code icon mapping, and Hungarian formatting as separate pure modules.
- Store only the Selected City's display identity and coordinates in local storage. Do not persist weather readings.
- Search Open-Meteo Geocoding with Hungarian results and a maximum of ten matches. Do not issue a search request for fewer than two trimmed input characters.
- Use Open-Meteo Forecast with the selected latitude/longitude, current temperature and weather code, daily weather code, daily maximum precipitation probability, daily minimum temperature, daily maximum temperature, `timezone=auto`, and a seven-day forecast window.
- Treat the returned forecast timezone as the **Local Weather Timezone** for daily interpretation and presentation.
- Convert WMO weather codes into local SVG icon groups for sun, partly cloudy, cloudy, rain, snow, and thunderstorm. Use the sun icon in the **No-city State**.
- Use `#7CB9E8` to `#A3D4FA` as the linear-gradient weather surface, Inter for typography, and `#FFFFFF` for text. Font sizes remain easy to tune manually.
- Preserve the supplied visual hierarchy: an airy desktop composition at widths of at least 768px and a stacked mobile composition below 768px. The chart has a thin white rounded outline, subtle horizontal guides, and a white data line.
- The **City Selector** is a real button. Its default visual state is outline-free; hover and `:focus-visible` add the thin outline. The search dialog traps entry focus at the search input, supports Escape, and restores focus to the selector on close.
- Keep the chart as a visual summary and use the forecast rows as the accessible textual representation of the daily maximum values.
- Keep `Jelentkező neve` in the footer as supplied editable text. Nagykáta is the visual reference city, not a persisted default; first launch remains the **No-city State**.

## Testing Decisions

- Good tests assert externally observable transformations and outcomes, not component internals, CSS implementation details, live network responses, or pixel-level layout.
- The principal test seam is the **Weather View Model**: given a documented Open-Meteo response and a **Selected City**, assert the UI-ready current conditions, Hungarian weekday labels, **Local Weather Timezone** handling, precipitation values, temperatures, and icon groups.
- Cover weather-code-to-icon mapping, Hungarian weekday formatting, and API-response transformation through that seam and its pure helpers.
- Verify storage behavior through the selected-city storage adapter: a Selected City can be restored, while weather data is never persisted.
- Use Vitest for unit tests and ESLint as the baseline static check.
- There is no prior test suite in this new workspace. The new pure-module seams form the project’s test precedent.

## Out of Scope

- Authentication, user accounts, a custom backend, and deployment.
- Editing the supplied Figma file or extracting it through Figma MCP.
- Persisting weather responses, offline caching, or presenting cached weather as current data.
- Automated browser checks against live Open-Meteo responses.
- Pixel-perfect automated screenshot testing.
- Replacing the applicant footer text with the final name; the user will do this later.

## Further Notes

- The visual reference supplies desktop and mobile layout direction, including the blue gradient, white text, forecast hierarchy, and outlined chart. Repeated placeholder weekday values from the initial reference were corrected to Hungarian weekday order from `Hétfő` through `Vasárnap`.
- Open-Meteo API details are captured in the project research note. The official references are the [Geocoding API](https://open-meteo.com/en/docs/geocoding-api) and [Forecast API](https://open-meteo.com/en/docs).
- The README must be Hungarian and include setup/run instructions, stack choices, Open-Meteo attribution, and the city-selection/local-storage behavior.
