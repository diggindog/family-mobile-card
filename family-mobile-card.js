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
    .hero,article:last-child:nth-child(even) {grid-column:1/-1}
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

class FamilyMobileCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode:"open"});
    this.days = [];
    this.scheme = matchMedia("(prefers-color-scheme: dark)");
    this.refresh = () => this.render();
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
    this.render();
  }
  set hass(hass) {
    const old = this.data;
    this.data = hass;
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
    this.render();
  }
  disconnectedCallback() {
    clearInterval(this.clock);
    clearTimeout(this.retry);
    this.scheme.removeEventListener("change", this.refresh);
    this.stop?.();
    this.request = null;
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
    if (this.config.calendar) {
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
    this.shadowRoot.replaceChildren(element("style","",styles),home);
  }
}
if (!customElements.get("family-mobile-card")) customElements.define("family-mobile-card", FamilyMobileCard);
