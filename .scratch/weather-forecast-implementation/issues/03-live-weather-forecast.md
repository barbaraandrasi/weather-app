# 03: Live weather forecast

**What to build:** A live Hungarian dashboard for a **Selected City** that fetches fresh Open-Meteo data in its **Local Weather Timezone** and displays current conditions plus seven daily forecast rows.

**Blocked by:** 02: City selection and persistence.

**Status:** ready-for-agent

- [ ] Selecting or restoring a Selected City fetches current temperature/condition and seven daily forecast entries in the city-local timezone.
- [ ] Current conditions and forecast rows display Hungarian weekday labels, weather icons, precipitation probability, and minimum/maximum temperatures.
- [ ] Weather codes resolve to the agreed local SVG icon groups, including a sun icon for the No-city State.
- [ ] Loading, error, retry, and prior-successful-data behavior uses compact Hungarian messaging.
- [ ] Focused Vitest coverage verifies the Weather View Model's externally observable transformation and icon/weekday outcomes.

