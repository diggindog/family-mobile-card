// Family Mobile Home • one read-only card, no external images or libraries.
const styles = `
  :host { display:block; container-type:inline-size; }
  * { box-sizing:border-box }
  /* Size from the panel, so the Home Assistant sidebar never steals a column. */
  .home {
    display:grid; grid-template-columns:minmax(0,1fr);
    gap:clamp(10px,1.6cqw,16px); max-width:1080px; margin:auto;
    padding:clamp(12px,2cqw,24px);
    padding-bottom:max(16px,env(safe-area-inset-bottom,0px));
  }
  .agenda,footer {grid-column:1/-1}
  .agenda ~ article {grid-column:auto}
  .agenda + article:last-of-type {grid-column:1/-1}
  .agenda {min-width:0}
  .agenda-body {overflow:auto; overscroll-behavior:contain}
  .date-group + .date-group {border-top:1px solid var(--line)}
  .date-group > summary,.day-title {
    list-style:none; display:flex; align-items:center; gap:8px;
    min-height:44px; padding:6px 0; font-weight:650; color:var(--ink);
  }
  .date-group > summary::-webkit-details-marker {display:none}
  .date-group > summary::after {
    content:"";width:7px;height:7px; border:solid currentColor;border-width:0 2px 2px 0;
    transform:rotate(45deg); margin:0 6px 3px 3px;
  }
  .date-group[open] > summary::after {transform:rotate(225deg);margin-bottom:-3px}
  .event-count {margin-left:auto;color:var(--muted);font-weight:500; font-size:.88rem}
  button.event, .dismiss {appearance:none;cursor:pointer;font:inherit;color:inherit;text-align:left}
  .event {
    display:block; width:100%; box-sizing:border-box; border:0; border-left:4px solid;
    background:transparent; padding:8px 10px; margin:5px 0 9px; overflow-wrap:anywhere;
  }
  button.event {min-height:44px}
  .compact .event {padding:5px 9px;margin:2px 0 7px}
  .event-title {display:block;font-weight:600}
  .event.dot,.event.badge {border:0;position:relative;padding-left:21px}
  .event.dot::before,.event.badge::before {position:absolute;left:5px;top:12px;content:"";
    width:9px;height:9px;border-radius:50%;background:var(--source)}
  .event.badge::before {width:10px;height:15px;top:8px;border-radius:3px}
  .event.active {background:var(--sky); border-radius:0 10px 10px 0}
  .event small {margin:0; line-height:1.45}
  .compact .place {white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
  .event-dialog {
    width:min(430px,92vw);max-height:85dvh;overflow:auto;padding:20px;
    background:#fff;color:var(--ink);border:1px solid var(--line);border-radius:20px;
    box-shadow:0 15px 55px #0004;overflow-wrap:anywhere;
  }
  .dark .event-dialog {background:#142231}
  .event-dialog::backdrop {background:#071321a8}
  .popup-head {display:flex;align-items:center;justify-content:space-between;gap:12px;color:var(--accent)}
  .dismiss,.map-link {background:var(--sky);border:0;border-radius:12px;display:inline-flex;
    align-items:center;min-height:44px;padding:0 14px;color:var(--accent);font-weight:600}
  .event-dialog p {margin:12px 0; font-weight:400}
  .notes {white-space:pre-wrap}
  .agenda :focus-visible {outline:2px solid var(--accent);outline-offset:-2px}
  .agenda summary:not(.day-title) {cursor:pointer; padding:12px 0; color:var(--accent)}
  footer {font-size:.83rem; text-align:center; color:var(--muted)}
  .home > *, section > *, .day {min-width:0}
  article {padding:14px 16px;border-radius:18px;border:1px solid var(--line);background:#fff}
  .dark article {background:#142231}
  article h3 {
    display:flex; align-items:center; gap:8px;
    font-size:max(15px,1rem); color:var(--accent); margin:0 0 7px;
  }
  article ha-icon {--mdc-icon-size:19px; display:inline-flex; flex:none}
  article p {margin:0;font-weight:500}
  article small {font-size:max(14px,.93rem);color:var(--muted);display:block;margin-bottom:4px}
  @container (min-width:680px) {
    .home {grid-template-columns:repeat(2,minmax(0,1fr))}
    .hero,article:not(.agenda ~ article):last-child:nth-child(even) {grid-column:1/-1}
  }
  .home {
    --ink:#102e48; --muted:#34556d; --accent:#036969; --line:#173f601f;
    --sky:linear-gradient(125deg,#e4f4ff,#d2eff0); --paper:#ffffffbd;
    color:var(--ink); font: max(16px,1rem)/1.4 Roboto,system-ui,sans-serif;
    overflow-wrap:anywhere;
  }
  .dark {
    --ink:#edf6ff; --muted:#c2d6e6; --accent:#89e5dd; --line:#ffffff29;
    --sky:linear-gradient(125deg,#192d47,#103d48); --paper:#08182580;
  }
  header, .row, .now {display:flex; align-items:center; gap:14px}
  header {padding:15px 16px; justify-content:space-between}
  header > div:first-child {min-width:0}
  .date {font-size:max(14px,.95rem); font-weight:550; color:var(--accent)}
  h2 {font-size:clamp(1.28rem,5.95cqw,1.7rem); letter-spacing:-.035em; margin:3px 0 0; line-height:1.22}
  .avatar {position:relative; flex:none; width:50px; height:50px; border-radius:50%; overflow:hidden;
    background:var(--sky); display:grid; place-items:center; font-weight:700}
  img {position:absolute; inset:0; width:100%; height:100%; object-fit:cover}
  .hero {border:1px solid var(--line); border-radius:22px; background:#fff; overflow:hidden}
  .hero.dark {background:#142231}
  section {background:var(--sky); padding:16px; display:grid; gap:13px}
  .row {justify-content:flex-start; flex-wrap:wrap; gap:10px 14px}
  .now {gap:10px; max-width:100%; flex-wrap:wrap}
  .temp {font-size:clamp(2.7rem,14cqw,3.75rem); letter-spacing:-.065em; font-weight:550; line-height:1.1}
  .label {font-weight:650; font-size:1.06rem}
  .details {font-size:max(14px,.94rem); color:var(--muted); margin-top:6px}
  .forecast {display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); background:var(--paper); border-radius:16px; padding:12px 0}
  .day {display:grid; justify-items:center; gap:5px; font-size:max(14px,.94rem); font-weight:600; align-content:start}
  .day + .day {border-left:1px solid var(--line)}
  .range {display:flex; gap:7px; flex-wrap:wrap; justify-content:center}
  .low {font-weight:450; color:var(--muted)}
  svg {width:40px; height:36px; color:var(--accent); display:block}
  .now svg {width:60px; height:56px}
  @container (min-width:680px) {
    article {padding:20px 24px}
    .avatar {width:56px;height:56px}
    .now svg {width:72px;height:66px}
    section {grid-template-columns:minmax(0,1fr) minmax(0,1.1fr); align-items:center; padding:22px 26px}
    header {padding:20px 26px}
  }
  @container (max-width:350px) {
    section,header {padding:13px}
    .day {font-size:max(14px,.88rem)}
    .range {gap:4px}
    .now svg {width:48px}
  }
`;

// Weather artwork uses fixed SVG geometry. State and profile data are inserted as text.
function weatherIcon(condition) {
  const label = (condition || "Unavailable").replace("partlycloudy","partly cloudy").replaceAll("-"," ");
  const sun = '<circle cx="33" cy="29" r="16" fill="#f7b83e"/><path d="M33 5v-3M33 53v3M9 29H5m52 0h4M16 12l-3-3m37 3 3-3M16 46l-3 3m37-3 3 3" stroke="#e69914" stroke-width="4"/>';
  const cloud = '<path d="M17 46a11 11 0 0 1-1-22 16 16 0 0 1 31 3 10 10 0 0 1 0 20Z" fill="#fcfdff" stroke="#6697b5" stroke-width="2.4"/>';
  let art = cloud;
  if (condition === "sunny") art = sun;
  else if (condition === "clear-night") art = '<path d="M39 7A23 23 0 1 0 56 39Q24 43 39 7" fill="#efb83b"/>';
  else if (condition === "partlycloudy") art = '<g transform="translate(22 0) scale(.66)">'+sun+'</g>'+cloud;
  else if (/rain|pour|hail/.test(condition)) art += '<path d="M22 51l-3 6m15-6-3 6m15-6-3 6" stroke="#389ad4" stroke-width="4"/>';
  else if (/snow/.test(condition)) art += '<path d="M17 54h30" stroke="currentColor" stroke-dasharray="4 8" stroke-width="4"/>';
  else if (/lightning/.test(condition)) art += '<path d="M33 34l-10 15h9l-4 11 16-18h-9l4-8" fill="#efab14"/>';
  else if (/wind|fog/.test(condition)) art = '<path d="M6 18h32a6 6 0 1 0-6-6M12 29h40M5 40h34a6 6 0 1 1-6 6" fill="none" stroke="currentColor" stroke-width="4"/>';
  const holder = document.createElement("span");
  holder.innerHTML = '<svg viewBox="0 0 64 60" role="img" stroke-linecap="round">'+art+'</svg>';
  holder.firstChild.setAttribute("aria-label",label);
  holder.title = label;
  return holder;
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

const CARD_VERSION = "v0.6.1";
const DAY = 86400000;
const bound = (n, fallback, low, high) => Number.isFinite(n)
  ? Math.min(high, Math.max(low, Math.trunc(n))) : fallback;

// Compute local midnights independently so the range can include 23/25-hour days.
function midnight(date, zone) {
  const target = Date.parse(date + "T00:00:00Z");
  let instant = target;
  const formatter = new Intl.DateTimeFormat("sv-SE", {
    timeZone: zone, dateStyle:"short", timeStyle:"medium", hourCycle:"h23"
  });
  for (let i = 0; i < 3; i++) {
    const wall = Date.parse(formatter.format(instant).replace(" ", "T") + "Z");
    if (target === wall) break;
    instant += target - wall;
  }
  return instant;
}

function agendaOptions(config, hass) {
  const agenda = config?.agenda;
  if (!agenda) return null; // Legacy single-event configuration.
  const id = hass.user?.id;
  const profiles = agenda.profiles || {};
  const matches = Object.entries(profiles).filter(([key]) =>
    id && (key === id || (key.startsWith("person.") && hass.states[key]?.attributes?.user_id === id)));
  const profile = matches.length === 1 ? (matches[0][1] || {}) : {};
  const options = {...agenda, ...profile};
  const keys = Object.hasOwn(profile, "sources") ? profile.sources : agenda.default_sources;
  const sources = [];
  for (const key of Array.isArray(keys) ? keys : []) {
    const source = agenda.sources?.[key];
    if (!/^calendar\.[a-z0-9_]+$/.test(source?.entity || "") ||
        sources.some(item => item.entity === source.entity)) continue;
    sources.push({...source, name:source.name || key,
      color:/^#[a-f0-9]{6}$/i.test(source.color) ? source.color : "var(--accent)"});
  }
  return {...options, sources, days:bound(options.days,3,1,14),
    max_events:bound(options.max_events,4,1,50),
    refresh_minutes:bound(options.refresh_minutes,5,1,60)};
}

function agendaWindow(today, zone, days) {
  return Array.from({length:days+1}, (_, index) => {
    const date = new Date(Date.parse(today) + index * DAY).toISOString().slice(0,10);
    return {date, time:midnight(date,zone)};
  });
}

function normalizeEvent(event, source, zone) {
  const allDay = /^\d{4}-\d{2}-\d{2}$/.test(event.start);
  const parse = value => {
    if (!value) return NaN;
    if (allDay) return midnight(value, zone);
    const stamp = value.replace(" ", "T");
    if (/(Z|[+-]\d\d:?\d\d)$/i.test(stamp)) return Date.parse(stamp);
    // Offset-free local times occur with some providers.
    const base = midnight(stamp.slice(0,10),zone);
    const wall = Date.parse(stamp+"Z") - Date.parse(stamp.slice(0,10));
    const guess = base + wall;
    const clock = new Date(guess).toLocaleTimeString("sv-SE",{timeZone:zone,hourCycle:"h23"});
    const day = new Date(guess).toLocaleDateString("sv-SE",{timeZone:zone});
    return guess + Date.parse(stamp+"Z") - Date.parse(day+"T"+clock+"Z");
  };
  const start = parse(event.start), end = parse(event.end);
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return null;
  const busy = source.busy_only === true;
  return {start, end, allDay, source, title:busy ? "Busy" : event.summary || "Untitled",
    location:busy ? "" : event.location, description:busy ? "" : event.description};
}

function eventsForDay(events, start, end, now, options) {
  return events.filter(item => item.start < end && item.end > start &&
    (options.hide_completed === false || item.end > now) &&
    (options.show_all_day !== false || !item.allDay))
    .sort((a,b) => Number(b.allDay)-Number(a.allDay) || a.start-b.start ||
      a.title.localeCompare(b.title));
}

// Keep the original address for Maps. Only shorten the display copy.
function eventPlace(item, opts) {
  if (!item.location || item.source.busy_only || opts.show_location === false) return {};
  const original = String(item.location).trim();
  const parts = original.split(/[,\n]+/).map(part => part.trim()).filter(Boolean);
  const key = text => text.toLowerCase().replace(/\s+/g," ").trim();
  while (parts.length > 1 && key(parts[0]) === key(parts[1])) parts.shift();
  const full = parts.join(", ");
  const mode = opts.location_mode || "full";
  let inline = mode === "venue" ? parts[0] : mode === "hidden" ? "" : full;
  if (mode === "venue" && /^\d+\s+/u.test(inline || "")) inline = "";
  if (inline && key(inline) === key(item.title)) inline = "";
  return {inline, full, original};
}

function eventDate(item, zone, clock, opts) {
  const day = time => new Date(time).toLocaleDateString("en-US", {
    timeZone:zone, weekday:"short", month:"short", day:"numeric", year:"numeric"
  });
  const first = day(item.start);
  // All-day calendar intervals have an exclusive end date.
  const last = day(item.end - (item.allDay ? 1 : 0));
  if (item.allDay || opts.show_time === false) {
    return first + (first === last ? "" : " – "+last) + (item.allDay ? " · All day" : "");
  }
  const from = first+" · "+clock(item.start);
  if (opts.show_end_time === false) return from;
  return from+" – "+(first === last ? "" : last+" · ")+clock(item.end);
}

function eventDialog(item, opts, zone, clock) {
  const dialog = element("dialog","event-dialog");
  dialog.setAttribute("aria-labelledby","event-title");
  const close = element("button","dismiss","Close");
  close.type = "button";
  close.onclick = () => dialog.close();
  const top = element("div","popup-head");
  top.append(element("strong","",opts.popup_calendar_name === false ? "Event" : item.source.name),close);
  const title = element("h2","",item.title);
  title.id = "event-title";
  dialog.append(top,title,element("p","",eventDate(item,zone,clock,opts)));
  const place = eventPlace(item,opts);
  if (place.full && opts.popup_location !== false) {
    dialog.append(element("p","",place.full));
    if (opts.show_maps !== false) {
      const link = element("a","map-link","Open in Maps ↗");
      link.href = "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(place.full);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      dialog.append(link);
    }
  }
  if (!item.source.busy_only && item.description && opts.popup_description === true)
    dialog.append(element("p","notes",item.description));
  return dialog;
}

class FamilyMobileCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode:"open"});
    this.days = [];
    this.scheme = matchMedia("(prefers-color-scheme: dark)");
    this.refresh = () => { this.syncAgenda(); this.render(); };
  }
  // Only request selected calendars. A profile change invalidates pending responses.
  syncAgenda() {
    if (!this.isConnected || !this.data || !this.config) return;
    const options = agendaOptions(this.config, this.data);
    const zone = this.data.config.time_zone;
    const today = new Date().toLocaleDateString("sv-SE",{timeZone:zone});
    const key = JSON.stringify([this.data.user?.id, zone, today, options]);
    const previous = this.agendaState;
    if (previous?.key === key && previous.connection === this.data.connection) {
      if (!previous.pending && Date.now() >= previous.next) this.loadAgenda(previous);
      return;
    }
    this.closeEvent();
    this.dayOpen = new Map();
    this.expanded = new Set();
    const state = this.agendaState = {key, connection:this.data.connection, options,
      events:[], failed:[], next:Infinity};
    if (options?.enabled !== false && options?.sources.length) {
      state.window = agendaWindow(today,zone,options.days);
      this.loadAgenda(state);
    }
    this.render();
  }

  async loadAgenda(state) {
    state.pending = true;
    const zone = this.data.config.time_zone;
    const results = await Promise.allSettled(state.options.sources.map(async source => {
      const result = await this.data.callWS({
        type:"call_service", domain:"calendar", service:"get_events",
        target:{entity_id:source.entity}, return_response:true,
        service_data:{
          start_date_time:new Date(state.window[0].time).toISOString(),
          end_date_time:new Date(state.window.at(-1).time).toISOString()
        }
      });
      const events = result?.response?.[source.entity]?.events;
      if (!Array.isArray(events)) throw Error("Calendar unavailable");
      return events.map(event => normalizeEvent(event,source,zone)).filter(Boolean);
    }));
    if (state !== this.agendaState || !this.isConnected) return;
    state.events = [];
    state.failed = [];
    results.forEach((result,i) => {
      if (result.status === "fulfilled") state.events.push(...result.value);
      else state.failed.push(state.options.sources[i].name);
    });
    state.pending = false;
    state.next = Date.now() + state.options.refresh_minutes * 60000;
    this.render();
  }

  drawAgenda(home, now, zone) {
    const state = this.agendaState;
    const opts = state?.options;
    if (!opts || opts.enabled === false || !opts.sources.length) return;
    const card = element("article",opts.layout === "compact" ? "agenda compact" : "agenda");
    const heading = element("h3","");
    const icon = element("ha-icon","");
    icon.setAttribute("icon","mdi:calendar-month-outline");
    icon.setAttribute("aria-hidden","true");
    heading.append(icon,element("span","",opts.title || "Family calendar"));
    card.append(heading);
    const body = element("div","agenda-body");
    if (Number.isFinite(opts.height)) body.style.height = bound(opts.height,300,120,1200)+"px";
    card.append(body);
    const clock = time => new Date(time).toLocaleTimeString("en-US",{
      timeZone:zone,hour:"numeric",minute:"2-digit",hourCycle:opts.time_format === "24h" ? "h23" : "h12"
    });
    if (state.pending && !state.events.length) {
      card.append(element("small","","Loading calendar…"));
    } else {
      let groups = 0;
      for (let i=0; i<opts.days; i++) {
        const start = state.window[i].time, end = state.window[i+1].time;
        const items = eventsForDay(state.events,start,end,now,opts);
        if (!items.length && (!opts.show_empty_days || state.failed.length)) continue;
        groups++;
        const date = new Date(start).toLocaleDateString("en-US",{
          timeZone:zone,weekday:"short",month:"short",day:"numeric"
        });
        const label = i === 0 ? "Today" : i === 1 ? "Tomorrow" : date;
        const key = state.window[i].date;
        const collapsible = opts.collapsible ?? opts.layout === "collapsible";
        const group = element(collapsible ? "details" : "div","date-group");
        const dayHeader = element(collapsible ? "summary" : "div","day-title");
        dayHeader.append(element("span","",label));
        if (opts.show_counts !== false)
          dayHeader.append(element("span","event-count",items.length+" event"+(items.length === 1 ? "" : "s")));
        group.append(dayHeader);
        if (collapsible) {
          const initial = i < bound(opts.expanded_days,1,0,opts.days);
          group.open = this.dayOpen.get(key) ?? initial;
          group.ontoggle = () => {
            if (group.isConnected && this.agendaState === state) this.dayOpen.set(key,group.open);
          };
        }
        if (!items.length) group.append(element("small","","No events"));
        items.forEach((item,index) => {
          const active = item.start <= now && now < item.end && start <= now && now < end;
          const clickable = opts.event_popup !== false;
          const marker = ["dot","badge"].includes(opts.indicator) ? opts.indicator : "bar";
          const row = element(clickable ? "button" : "div","event "+marker+
            (active && opts.highlight_active !== false ? " active" : ""));
          row.style.borderLeftColor = item.source.color;
          row.style.setProperty("--source",item.source.color);
          if (clickable) {
            row.type = "button";
            row.setAttribute("aria-haspopup","dialog");
            row.onclick = () => {
              if (state !== this.agendaState || this.popup?.open) return;
              const popup = eventDialog(item,opts,zone,clock);
              this.popup = popup;
              home.append(popup);
              popup.onclose = () => {
                popup.remove();
                if (this.popup === popup) {
                  this.popup = null;
                  if (this.needsRender) this.render();
                }
              };
              popup.showModal();
            };
          }
          const meta = [];
          if (active && opts.highlight_active !== false) meta.push("Now");
          if (opts.show_time !== false) {
            let time = item.allDay ? "All day" : item.start < start ? "Continues" : clock(item.start);
            if (!item.allDay && opts.show_end_time !== false)
              time += item.end >= end ? " – midnight" : " – "+clock(item.end);
            meta.push(time);
          }
          if (opts.show_calendar_name !== false) meta.push(item.source.name);
          if (meta.length) row.append(element("small","",meta.join(" · ")));
          row.append(element("span","event-title",item.title));
          const place = eventPlace(item,opts);
          if (place.inline) row.append(element("small","place",place.inline));
          if (item.description && opts.show_description === true)
            row.append(element("small","",item.description));
          const limit = i === 0 && opts.expand_today ? Infinity : opts.max_events;
          if (index < limit) group.append(row);
          else {
            if (index === limit) {
              const more = element("details","");
              more.open = this.expanded?.has(state.window[i].date) || false;
              more.ontoggle = () => {
                if (!more.isConnected) return;
                if (more.open) this.expanded.add(state.window[i].date);
                else this.expanded.delete(state.window[i].date);
              };
              more.append(element("summary","", (items.length-index)+" more"));
              group.append(more);
            }
            group.lastElementChild.append(row);
          }
        });
        body.append(group);
      }
      if (!groups && !state.failed.length) card.append(element("small","","No upcoming events"));
      if (state.failed.length) card.append(element("small","","Unavailable · "+state.failed.join(", ")));
    }
    home.append(card);
  }

  getCardSize() { return 10; }
  setConfig(config) {
    const settings = config.settings ?? config;
    this.config = {
      ...settings,
      entity: settings.weather || settings.entity || "weather.example",
      household: settings.family_name ? settings.family_name + " family" : "Family"
    };
    this.watch();
    this.refresh();
  }
  set hass(hass) {
    const old = this.data;
    this.data = hass;
    if (this.config?.agenda && (!old || old.connection !== hass.connection ||
        old.user?.id !== hass.user?.id || old.config.time_zone !== hass.config.time_zone ||
        Object.keys(this.config.agenda.profiles || {}).some(key => old.states[key] !== hass.states[key])))
      this.syncAgenda();
    const id = this.config?.entity;
    const person = hass.states[this.personId];
    if (old?.connection !== hass.connection) this.watch();
    const changed = ["calendar", "dinner", "joke"].some(key => {
      const source = this.config?.[key];
      return source && old?.states[source] !== hass.states[source];
    });
    if (changed || !old || old.states[id] !== hass.states[id] || old.user !== hass.user ||
        old.themes?.darkMode !== hass.themes?.darkMode || this.picture !== person?.attributes.entity_picture)
      this.render();
  }
  person() {
    const id = this.data?.user?.id;
    if (!id) return;
    const person = Object.values(this.data.states).find(item =>
      item.entity_id?.startsWith("person.") && item.attributes.user_id === id);
    this.personId = person?.entity_id;
    return person;
  }
  connectedCallback() {
    this.scheme.addEventListener("change", this.refresh);
    this.clock = setInterval(this.refresh, 60000);
    this.watch();
    this.refresh();
  }
  closeEvent() {
    const dialog = this.popup;
    this.popup = null;
    if (dialog?.open) dialog.close();
  }
  disconnectedCallback() {
    this.closeEvent();
    clearInterval(this.clock);
    clearTimeout(this.retry);
    this.scheme.removeEventListener("change", this.refresh);
    this.stop?.();
    this.request = null;
    this.agendaState = null;
  }
  async watch() {
    clearTimeout(this.retry);
    this.stop?.();
    this.stop = null;
    this.days = [];
    const request = this.request = {};
    if (!this.isConnected || !this.data || !this.config) return;
    try {
      const stop = await this.data.connection.subscribeMessage(message => {
        if (this.request !== request) return;
        this.days = Array.isArray(message.forecast) ? message.forecast : [];
        this.render();
      }, {type:"weather/subscribe_forecast", entity_id:this.config.entity, forecast_type:"daily"});
      if (this.request === request) this.stop = stop;
      else stop();
    } catch {
      if (this.request === request) this.retry = setTimeout(() => this.watch(), 300000);
    }
  }
  render() {
    if (!this.data || !this.config || !this.isConnected) return;
    // A clock or weather update must not dismiss a modal while it is being read.
    this.needsRender = Boolean(this.popup?.open);
    if (this.needsRender) return;
    const previousScroll = this.shadowRoot.querySelector?.(".agenda-body")?.scrollTop || 0;
    const mode = this.config.appearance || "auto";
    const dark = mode === "auto" ? (this.data.themes?.darkMode ?? this.scheme.matches) : mode === "dark";
    const home = element("div", dark ? "home dark" : "home");
    const hero = element("div", dark ? "hero dark" : "hero");
    home.append(hero);
    const now = new Date();
    const zone = this.data.config.time_zone;
    const format = (date, options) => date.toLocaleString("en-US",{timeZone:zone,...options});
    const hour = Number(format(now,{hour:"numeric",hourCycle:"h23"}));
    const period = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";
    const username = this.data.user?.name?.trim();
    const full = username || this.config.household;
    const header = element("header");
    const title = element("div");
    title.append(element("div","date",format(now,{weekday:"long",month:"long",day:"numeric"})),
      element("h2","", "Good "+period+", "+(username ? full.split(/\s+/)[0] : full)));
    const initials = full.split(/\s+/).slice(0,2).map(word => word[0]).join("").toUpperCase();
    const avatar = element("div","avatar",initials);
    this.picture = this.person()?.attributes.entity_picture;
    if (/^\/(?!\/)/.test(this.picture || "")) {
      const image = element("img","");
      image.alt = "";
      image.onerror = () => image.remove();
      image.src = this.picture;
      avatar.append(image);
    }
    header.append(title,avatar);
    hero.append(header);
    const weather = this.data.states[this.config.entity];
    const values = weather?.attributes || {};
    const panel = element("section");
    const current = element("div");
    const row = element("div","row");
    const details = [];
    if (!weather || ["unavailable","unknown"].includes(weather.state)) {
      current.append(element("strong","","Weather unavailable"));
    } else {
      const nowBlock = element("div","now");
      const temp = Number.isFinite(values.temperature) ? Math.round(values.temperature)+(values.temperature_unit || "°") : "—";
      nowBlock.append(element("div","temp",temp), weatherIcon(weather.state));
      const condition = weather.state.replace("partlycloudy","partly cloudy").replaceAll("-"," ");
      row.append(nowBlock,element("div","label",condition[0].toUpperCase()+condition.slice(1)));
      if (Number.isFinite(values.humidity)) details.push("Humidity "+values.humidity+"%");
      if (Number.isFinite(values.wind_speed)) details.push("Wind "+Math.round(values.wind_speed)+" "+(values.wind_speed_unit || ""));
      current.append(row,element("div","details",details.join("  ·  ")));
    }
    panel.append(current);
    const forecast = element("div","forecast");
    const dateKey = date => date.toLocaleDateString("sv-SE",{timeZone:zone});
    const today = dateKey(now);
    const used = new Set();
    for (const day of this.days) {
      if (!day?.datetime) continue;
      const stamp = String(day.datetime);
      const date = new Date(stamp);
      if (isNaN(date)) continue;
      const key = stamp.length === 10 ? stamp : dateKey(date);
      if (key < today || used.has(key)) continue;
      used.add(key);
      const weekday = new Date(key+"T12:00Z").toLocaleDateString("en-US",{weekday:"short",timeZone:"UTC"});
      const cell = element("div","day");
      const range = element("div","range");
      const degrees = value => Number.isFinite(value) ? Math.round(value)+"°" : "—";
      range.append(element("b","",degrees(day.temperature)),element("span","low",degrees(day.templow)));
      cell.append(element("span","",key === today ? "Today" : weekday),weatherIcon(day.condition),range);
      forecast.append(cell);
      if (used.size === 3) break;
    }
    if (used.size) {
      forecast.style.gridTemplateColumns = "repeat("+used.size+",minmax(0,1fr))";
      panel.append(forecast);
    } else panel.append(element("div","details","Daily forecast unavailable"));
    hero.append(panel);
    // Read only configured entities. Never interpret sensor strings as markup.
    const add = (symbol, title, value, detail) => {
      const card = element("article","");
      const heading = element("h3","");
      const icon = element("ha-icon","");
      icon.setAttribute("icon", "mdi:" + symbol);
      icon.setAttribute("aria-hidden", "true");
      heading.append(icon, element("span","",title));
      card.append(heading);
      if (detail) card.append(element("small","",detail));
      card.append(element("p","",value));
      home.append(card);
    };
    const get = id => {
      const state = this.data.states[id];
      return state && !["unknown","unavailable"].includes(state.state) ? state : null;
    };
    if (this.config.agenda) this.drawAgenda(home,now.getTime(),zone);
    else if (this.config.calendar) {
      const event = get(this.config.calendar);
      const fields = event?.attributes || {};
      const start = String(fields.start_time || "");
      let when = "";
      if (event?.state === "on") when = "Happening now";
      else if (start) {
        // HA supplies local wall time without an offset for some calendar entities.
        const local = /^\d{4}-\d{2}-\d{2}(?:[ T]\d{2}:\d{2}(?::\d{2})?)?$/.test(start);
        const date = new Date(start.replace(" ","T") + (local ? (start.length === 10 ? "T12:00Z" : "Z") : ""));
        if (!isNaN(date)) {
          const timeZone = local ? "UTC" : zone;
          const day = date.toLocaleDateString("sv-SE",{timeZone});
          const distance = (Date.parse(day) - Date.parse(today)) / 86400000;
          when = distance === 0 ? "Today" : distance === 1 ? "Tomorrow" :
            format(date,{weekday:"short",month:"short",day:"numeric",timeZone});
          if (!fields.all_day) when += " · " + format(date,{hour:"numeric",minute:"2-digit",timeZone});
        }
      }
      if (fields.all_day) when += " · All day";
      add("calendar-month-outline", "Family calendar", event ? fields.message || "No upcoming event listed" : "Calendar unavailable", fields.message && when);
    }
    if (this.config.dinner) {
      const meal = get(this.config.dinner)?.state;
      add("silverware-fork-knife", "Dinner tonight", meal === "Unplanned" ? "No dinner planned yet" : meal || "Dinner unavailable");
    }
    if (this.config.joke) add("emoticon-happy-outline", "Joke of the day", get(this.config.joke)?.state || "Waiting for today’s joke.");
    if (this.config.show_version) {
      const installed = this.data.states[this.config.version_entity || "update.family_mobile_card"]?.attributes.installed_version;
      const suffix = installed ? " · Installed "+installed : "";
      home.append(element("footer","","Loaded "+CARD_VERSION+suffix));
    }
    this.shadowRoot.replaceChildren(element("style","",styles),home);
    const body = this.shadowRoot.querySelector?.(".agenda-body");
    if (body && previousScroll) body.scrollTop = previousScroll;
  }
}
if (!customElements.get("family-mobile-card")) customElements.define("family-mobile-card", FamilyMobileCard);
