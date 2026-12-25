import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

// Exercise the production calendar and GTFS loader without requiring a DOM.
const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const feed = JSON.parse(readFileSync(new URL("../data/thebus.json", import.meta.url), "utf8"));
function between(start, end) {
  const a = app.indexOf(start), b = app.indexOf(end, a + start.length);
  assert.ok(a >= 0 && b > a, "Expected production source boundaries");
  return app.slice(a, b);
}
function line(start) { return between(start, "\n"); }
function harness() {
  const ctx = vm.createContext({feed});
  vm.runInContext([
    "const dom={};const document={getElementById:id=>dom[id]??={},querySelectorAll:()=>[]};let stopGeo=null;",
    line("const S="), between("const R=", "function laNow("),
    "const laNow=()=>({date:'2026-12-23',min:720});",
    between("const dow=", "// Stop list:"),
    "let st={tab:'p-stop',stop:'TPO',from:'TPO',to:'AMT',day:null,allDeps:true,allTrips:true};let openInfo;",
    between("function cd(", "// Remember which table row"),
    between("function addCity(", "async function loadCity"),
    "addCity(feed);"
  ].join("\n"),ctx);
  return (expression)=>JSON.parse(vm.runInContext("JSON.stringify("+expression+")",ctx));
}
const evaluate=harness();
const city=date=>evaluate(`cityRun(${JSON.stringify(date)}).map(id=>({id,name:R[id].name,days:CITY.svc[R[id].sid].days,uc:R[id].uc}))`);
const service=date=>evaluate(`service(${JSON.stringify(date)})`);

test("Christmas Day and New Year's Day: all city and campus routes closed",()=>{
  for(const date of ["2026-12-25","2027-01-01"]){
    assert.deepEqual(city(date),[]);
    assert.deepEqual(service(date).ids,[]);
    assert.match(service(date).msg,/No Merced city bus service/);
    assert.doesNotMatch(service(date).msg,/city buses still run/);
  }
});
test("Christmas Eve and New Year's Eve use Sunday city service but not Route UC",()=>{
  const sunday=city("2026-12-27").filter(route=>!route.uc).map(route=>route.id).sort();
  assert.ok(sunday.length>0);
  for(const date of ["2026-12-24","2026-12-31"]){
    const actual=city(date);
    assert.deepEqual(actual.map(route=>route.id).sort(),sunday);
    assert.ok(actual.every(route=>!route.uc&&route.days[6]==="1"));
    assert.match(service(date).msg,/Sunday holiday timetable/);
  }
  assert.deepEqual(service("2026-12-24").ids.filter(id=>!id.startsWith("TB_")),[]);
  assert.deepEqual(service("2026-12-31").ids.filter(id=>!id.startsWith("TB_")),["BX","FC"]);
});
test("Regular Saturday, Tuesday and January service remain unchanged",()=>{
  for(const [date,slot] of [["2026-12-26",5],["2026-12-29",1],["2027-01-04",0]]){
    const actual=city(date);
    assert.ok(actual.length>0);
    assert.ok(actual.every(route=>route.days[slot]==="1"));
    assert.doesNotMatch(service(date).msg,/Sunday holiday timetable|No Merced city bus service/);
  }
  assert.ok(city("2026-12-29").every(route=>!route.uc));
  assert.ok(city("2027-01-04").some(route=>route.uc));
});
test("Holiday closure still shown if transit feed is unavailable",()=>{
  const run=harness();
  const unavailable=run('(CITY.ok=false,service("2026-12-25"))');
  assert.deepEqual(unavailable.ids,[]);
  assert.match(unavailable.msg,/No Merced city bus service/);
  const sunday=run('service("2026-12-31")');
  assert.match(sunday.warn,/city timetable could not be loaded/);
});

test("Rendered Next Bus and A to B show no departures, and Routes are off on closures",()=>{
  for(const date of ["2026-12-25","2027-01-01"]){
    const ui=evaluate(`(st.day=${JSON.stringify(date)},render(),dom)`);
    assert.match(ui.svc.innerHTML,/No Merced city bus service/);
    assert.match(ui.deps.innerHTML,/No buses run on this day/);
    assert.match(ui.trips.innerHTML,/No buses run on this day/);
    assert.doesNotMatch(ui.routes.innerHTML,/class="tag on"/);
  }
});
test("Rendered city departures on both eves equal Sunday; normal Tuesday has more",()=>{
  const rows=date=>evaluate(`(st.day=${JSON.stringify(date)},render(),dom.deps.innerHTML)`)
    .match(/<button[^>]+data-k="d\|TB_[^"]+"[\s\S]*?<\/button>/g)||[];
  const sunday=rows("2026-12-27");
  assert.ok(sunday.length>0);
  for(const date of ["2026-12-24","2026-12-31"])assert.deepEqual(rows(date),sunday);
  assert.ok(rows("2026-12-29").length>sunday.length);
});
