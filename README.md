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

## Multi-calendar agenda · v0.6.0

Existing configurations with only calendar continue to display a single event. To switch, copy the agenda block from settings.example.yaml into your local settings file, replacing its sample IDs. The agenda takes precedence over calendar. No card resource changes are required. The optional top-level show_version footer displays the loaded version and, if available, the HACS version from update.family_mobile_card. Override version_entity for a renamed update entity.

### Select calendars by signed-in account

Define any number of named sources with an entity ID, label (name) and quoted six-digit hex color. Set busy_only on a source to show Busy instead of its title, location or description. Only the selected calendars are requested. The card calls calendar.get_events separately for each selected source so a failed calendar does not suppress other calendars. Results are sorted by day, all-day first, then by start and title. Multi-day events appear on each day they overlap.

Each profiles key is a linked person entity ID or an exact quoted Home Assistant user ID. Matching uses the signed-in account, never a display name. Use one key per account. Missing and duplicate matches fall back to default_sources, which defaults to none. A profile can override any display options below. Its sources list replaces default_sources. An empty list hides the agenda. Use distinct accounts on shared devices when the selection should follow the viewer.

These are presentation filters. They do not restrict access to Home Assistant calendars, entity states or services. Busy-only details still reach the client. Anyone who can read dashboard configuration can see its settings. Keep sensitive calendars out of accounts that should not access them.

### Display options

| Agenda key | Default and behavior |
| --- | --- |
| enabled, title | true and Family calendar |
| days | 3, limited to 1–14 calendar days beginning today in the Home Assistant time zone |
| max_events | 4 per day, limited to 1–50 before the expandable remainder |
| refresh_minutes | 5, limited to 1–60 minutes. Also reloads on account or date changes |
| time_format | 12h or 24h |
| show_time, show_end_time | Both true. Times use the home time zone |
| show_all_day, hide_completed, highlight_active | All true. End times are exclusive |
| show_calendar_name, show_location | Both true |
| show_description, show_empty_days | Both false. Descriptions are plain text |

Verify with node test.cjs from the repository root. Before relying on a profile, test it in its own signed-in session and verify any required access restrictions independently in Home Assistant.

## Compact agenda and event details · v0.6.1

Update in HACS, then copy the options you want from settings.example.yaml into your local agenda block. Existing configurations keep expanded days and full addresses until changed. Use the dashboard refresh command after editing included YAML. If needed, save the parent dashboard file again. No new backend component is required.

| Option | Behavior |
| --- | --- |
| layout | agenda for regular spacing, compact for denser rows, collapsible for regular spacing with folding days |
| collapsible | Explicit true or false overrides the layout's folding default. Use true with compact to combine both |
| expanded_days | First N calendar days open initially, starting today. Range 0 through days, default 1. Day toggles persist across data refreshes during this session |
| expand_today | True bypasses max_events for today. Other days retain their expandable overflow |
| show_counts | Day totals include events behind the more link. Default true |
| height | auto grows naturally. A number fixes the scrollable list height in CSS pixels, clamped to 120–1200 |
| indicator | bar, dot or badge using the source color |
| location_mode | full, venue or hidden in the list. Venue uses the first comma or line separated component and omits repeated event titles and likely street numbers. Free-form addresses may need review |
| event_popup | Enabled by default. Select an event to open the native dialog. Close with Close or Escape |
| popup_calendar_name | Show the source in the dialog independently of show_calendar_name. Default true |
| popup_location | Show full address in details. Default true. show_location false suppresses the address and map everywhere |
| popup_description | Default false. Turn on separately from inline show_description. Descriptions use plain text |
| show_maps | Default true. Selecting Open in Maps sends the displayed address to Google Maps. No address is sent until you follow that link |

All options above may be overridden per profile. Busy-only sources omit location and description in both views. Display settings do not restrict API access. For shared devices choose conservative global defaults and enable more information only on linked profiles. Refreshing data leaves the open dialog as a snapshot until dismissed. Switching accounts closes it.
