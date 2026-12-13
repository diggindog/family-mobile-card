// Minimal DOM substitute for testing data flow without a browser or HA credentials.
const assert = require("node:assert/strict");
class Element {
  constructor(){ this.children=[]; this.style={}; this.isConnected=true; }
  setAttribute(key,value){ this[key]=value; }
  attachShadow(){ this.shadowRoot=new Element(); }
  append(...nodes){ this.children.push(...nodes); }
  replaceChildren(...nodes){ this.children=nodes; }
  set innerHTML(value){ this.firstChild={setAttribute(){}}; }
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
