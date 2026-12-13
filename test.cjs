// Minimal DOM substitute for testing data flow without a browser or HA credentials.
const assert = require("node:assert/strict");
class Element {
  constructor(){ this.children=[]; this.style={setProperty(k,v){this[k]=v;}}; this.isConnected=true; }
  setAttribute(key,value){ this[key]=value; }
  attachShadow(){ this.shadowRoot=new Element(); }
  append(...nodes){ this.children.push(...nodes); }
  replaceChildren(...nodes){ this.children=nodes; }
  set innerHTML(value){ this.firstChild={setAttribute(){}}; }
  get lastElementChild(){return this.children.at(-1);}
  get text(){ return [this.textContent,...this.children.map(n=>n.text)].join(" "); }
}
global.HTMLElement=Element;
global.document={createElement:()=>new Element()};
global.matchMedia=()=>({matches:false});
let Card;
global.customElements={get:()=>null,define:(_,ctor)=>Card=ctor};
require("./family-mobile-card.js");
const card = new Card();
card.setConfig({settings:{weather:"weather.example",calendar:"calendar.example",dinner:"sensor.example_meal",joke:"sensor.example_joke"}});
let publish;
const hass={
  config:{time_zone:"UTC"},themes:{darkMode:true},user:{name:"Alex Example",id:"1"},
  states:{"weather.example":{state:"cloudy",attributes:{temperature:48,temperature_unit:"°F",humidity:0}}},
  connection:{subscribeMessage(cb,query){
    assert.equal(query.forecast_type,"daily");
    publish=cb;
    return ()=>{};
  }}
};
card.hass=hass;
const hero=()=>card.shadowRoot.children[1];
assert.match(hero().text,/Alex/);
assert.match(hero().text,/48°F/);
assert.match(hero().text,/Humidity 0%/);
assert.match(hero().className,/dark/);
publish({forecast:[0,1,2,3].map(i=>({
  datetime:new Date(Date.now()+86400000*i).toISOString(),temperature:50+i,templow:30+i
}))});
assert.match(hero().text,/Today/);
assert.match(hero().text,/52°/);
assert.doesNotMatch(hero().text,/53°/);
card.hass={...hass,states:{},themes:{darkMode:false},user:{name:"Robin"}};
assert.doesNotMatch(hero().className,/dark/);
assert.match(hero().text,/Robin/);
assert.match(hero().text,/Weather unavailable/);
publish({forecast:[]});
assert.match(hero().text,/Daily forecast unavailable/);
console.log("Profile, forecast, modes and fallback checks passed");
card.hass={...hass,states:{...hass.states,
  "calendar.example":{state:"on",attributes:{message:"Community day"}},
  "sensor.example_meal":{state:"Soup"},
  "sensor.example_joke":{state:"<b>Plain text</b>"}
}};
assert.deepEqual(hero().children.slice(1).map(section => section.children[0].children[0].icon),
  ["mdi:calendar-month-outline","mdi:silverware-fork-knife","mdi:emoticon-happy-outline"]);
assert.match(hero().text,/Community day/);
assert.match(hero().text,/Soup/);
assert.match(hero().text,/<b>Plain text/);
card.hass={...hass,states:{...card.data.states,"sensor.example_meal":{state:"Pasta"}}};
assert.match(hero().text,/Pasta/);
card.setConfig({settings:{weather:"weather.example",appearance:"light"}});
assert.doesNotMatch(hero().text,/Pasta/);
assert.doesNotMatch(hero().className,/dark/);
console.log("Settings, optional sections and independent sensor refresh passed");

// Exercise local dates, per-account requests, and stale responses.
async function testAgenda() {
  const calls = [];
  let finish;
  // Test independent views and ensure an in-flight response cannot cross profiles.
  const api = {...hass, states:{...hass.states,
    "person.example":{entity_id:"person.example",attributes:{user_id:"1"}},
    "update.family_mobile_card":{attributes:{installed_version:"v0.6.1"}}
  }, callWS:async query => {
    const entity = query.target.entity_id;
    calls.push(entity);
    assert.equal(query.service,"get_events");
    if (entity === "calendar.private") await new Promise(resolve=>{finish=resolve});
    if (entity === "calendar.failed") throw Error("Unavailable");
    const date = new Date().toISOString().slice(0,10);
    const tomorrow = new Date(Date.now()+86400000).toISOString().slice(0,10);
    const base = {start:date,end:tomorrow,location:"Hall",description:"Hidden"};
    return {response:{[entity]:{events:[{...base,summary:entity},{...base,summary:"Second"}]}}};
  }};
  const settings = {show_version:true, agenda:{
    sources:{shared:{entity:"calendar.shared"},private:{entity:"calendar.private"},
      busy:{entity:"calendar.busy",busy_only:true},failed:{entity:"calendar.failed"}},
    default_sources:["shared"],max_events:1,days:3,
    profiles:{"person.example":{sources:["shared","private"]},
      "3":{sources:["busy","failed"],show_location:false},"4":{sources:[]}}
  }};
  const settle = () => new Promise(resolve=>setImmediate(resolve));
  card.setConfig({settings});
  card.hass=api;
  assert.ok(calls.includes("calendar.private"));
  calls.length=0;
  card.hass={...api,user:{id:"2",name:"Alex Example"}};
  finish();
  await settle();
  assert.deepEqual(calls,["calendar.shared"]);
  assert.doesNotMatch(hero().text,/calendar.private|Hidden/);
  assert.match(hero().text,/Hall/);
  assert.match(hero().text,/1 more/);
  assert.match(hero().text,/Loaded v0.6.1/);
  settings.agenda.collapsible=true; settings.agenda.expanded_days=1;
  card.setConfig({settings});
  await settle();
  const find = (root,cls) => root.className === cls ? root : root.children.map(n=>find(n,cls)).find(Boolean);
  const day = find(hero(),"date-group");
  assert.equal(day.open,true);
  day.open=false; day.ontoggle(); card.refresh();
  assert.equal(find(hero(),"date-group").open,false);
  Element.prototype.showModal=function(){this.open=true;};
  Element.prototype.close=function(){this.open=false;};
  find(hero(),"event bar active").onclick();
  const opened = card.popup; card.refresh(); assert.equal(opened.open,true);
  card.hass={...api,user:{id:"3"}};
  await settle();
  assert.match(hero().text,/Busy/);
  assert.equal(opened.open,false);
  assert.match(hero().text,/Unavailable/);
  assert.doesNotMatch(hero().text,/Hall|calendar.busy|Second/);
  card.hass={...api,user:{id:"4"}};
  await settle();
  assert.doesNotMatch(hero().text,/Family calendar|calendar.shared/);
  const vm = require("node:vm");
  const tools = vm.runInNewContext(require("node:fs").readFileSync("family-mobile-card.js","utf8")+
    "\n({agendaWindow,normalizeEvent,eventsForDay})",{HTMLElement,customElements:{get:()=>true}});
  for(const [day,hours] of [["2026-03-08",23],["2026-11-01",25]]){
    const zone="America/Los_Angeles";
    const [a,b]=tools.agendaWindow(day,zone,1);
    assert.equal((b.time-a.time)/3600000,hours);
    const event = tools.normalizeEvent({start:day,end:b.date,summary:"All day"},{},zone);
    const timed = tools.normalizeEvent({start:day+"T13:00:00",end:day+"T14:00:00",summary:"Lunch"},{},zone);
    assert.equal(timed.start,b.time-11*3600000);
    assert.equal(tools.eventsForDay([timed,event],a.time,b.time,a.time,{}).length,2);
    assert.equal(tools.eventsForDay([timed,event],a.time,b.time,timed.end,{}).length,1);
    assert.equal(tools.eventsForDay([event],b.time,b.time+86400000,a.time,{}).length,0);
  }
  console.log("Profiles, stale requests, partial failures, privacy display and DST passed");
}
testAgenda().catch(error=>{console.error(error);process.exitCode=1});

function testDetails(){
  const tools = require("node:vm").runInNewContext(
    require("node:fs").readFileSync("family-mobile-card.js","utf8")+
    "\n({eventPlace,eventDialog,eventDate})",{HTMLElement,document,customElements:{get:()=>true}});
  const item = {title:"Workshop", source:{name:"Shared"},location:"City Hall, City Hall, 1 Main St, Town",
    start:Date.parse("2026-05-01T13:30Z"),end:Date.parse("2026-05-01T14:30Z"),description:"Bring notes"};
  const opts = {popup_description:true,location_mode:"venue"};
  assert.equal(tools.eventPlace(item,opts).inline,"City Hall");
  assert.equal(tools.eventPlace({...item,title:"City Hall"},opts).inline,"");
  const clock = stamp=>new Date(stamp).toISOString().slice(11,16);
  const modal = tools.eventDialog(item,opts,"UTC",clock);
  assert.match(modal.text,/13:30 – 14:30/);
  assert.match(modal.text,/Bring notes/);
  assert.match(modal.text,/City Hall, 1 Main St/);
  const link = modal.children.find(child=>child.href);
  assert.equal(new URL(link.href).searchParams.get("query"),"City Hall, 1 Main St, Town");
  for (const restricted of [{show_location:false},{popup_location:false}]) {
    const dialog = tools.eventDialog(item,restricted,"UTC",clock);
    assert.doesNotMatch(dialog.text,/City Hall|Bring notes|Maps/);
  }
  const busy = tools.eventDialog({...item,title:"Busy",source:{name:"Shared",busy_only:true}},opts,"UTC",clock);
  assert.doesNotMatch(busy.text,/City Hall|Bring notes|Maps/);
  const allDay = {...item,start:Date.parse("2026-05-01"),end:Date.parse("2026-05-03"),allDay:true};
  assert.match(tools.eventDate(allDay,"UTC",clock,{}),/May 2, 2026 · All day/);
  console.log("Venue deduplication, popup visibility, map encoding and exclusive all-day ends passed");
}
testDetails();
