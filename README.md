# Family Mobile Card

A read-only Home Assistant dashboard card for phones and tablets. One JavaScript module handles the signed-in greeting, local portrait or initials, current weather, daily forecast and optional calendar, meal and joke. No external image service, custom backend or additional theme is required.

## Install

1. In HACS open the menu for Custom repositories. Add this repository URL as **Dashboard**. Download Family Mobile Card.
2. Check Settings → Dashboards → Resources in advanced mode. If the resource is missing, add `/hacsfiles/family-mobile-card/family-mobile-card.js` as a JavaScript module once. Use only one copy. Reload the browser or Companion App.
3. For a UI-managed dashboard use a manual card like this and substitute your own entity IDs.

```yaml
type: custom:family-mobile-card
settings:
  weather: weather.example
  calendar: calendar.example
  dinner: sensor.example_meal
  joke: sensor.example_joke
  appearance: auto
```

For a file-based dashboard, copy settings.example.yaml to /config/family-mobile/settings.yaml and customize the values. Place dashboard.example.yaml in /config/dashboards/ using the filename registered for that dashboard. Back up any existing file first because the example replaces the whole view. The relative include is read by Home Assistant. Do not paste !include into the UI editor. Registering a brand-new file dashboard in configuration.yaml can require an initial restart.

## Configuration and updates

- weather selects the weather entity. A daily forecast provider is required for the three-day strip. Missing readings show a dash. Weather remains visible when forecast data is absent.
- calendar displays one current or upcoming shared event. dinner and joke display text sensor states. Omit any of those keys to hide a section.
- family_name is a fallback when no account name is available. The signed-in name and linked local image take priority.
- appearance accepts auto, light or dark. Auto follows the active Home Assistant mode with device preference as fallback. The card does not change the rest of the dashboard theme.
- After a card release, update in HACS and refresh each client. For settings edits, use the dashboard refresh menu. If an included file is cached, save the main dashboard YAML again and refresh.
- Keep household configuration outside the HACS download folder. Never put tokens or PINs in dashboard YAML. Clients can read the card configuration. This card grants no permissions and does not prevent access to other dashboards or services.

## Maintenance

Keep the module name aligned with the repository. Run `node --check family-mobile-card.js` and `node test.cjs` before releasing. The tests use synthetic Home Assistant states. Check phone and tablet rendering and a live forecast separately.

## Responsive layout

Version 0.5.0 needs no settings changes. The dashboard measures its available panel width after any sidebar. At 680 CSS pixels the forecast moves alongside the current readings and supporting cards use two columns. Below that width the cards stack. Outer padding scales from 12 to 24 pixels. Long names and meal titles wrap. The active condition stays beside the temperature and icon when space permits.

After updating in HACS refresh the dashboard on each device. Set appearance to auto to resume automatic switching after testing a forced mode. Test at 360 px and tablet widths in both themes. Check long names, negative temperatures and missing readings.
