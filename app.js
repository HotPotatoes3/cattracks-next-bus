{
const S={UTC:"UTC (campus)",AMT:"Amtrak Station",RST:"R St. Village Apts",ELR:"El Redondo Dr. (Jenner Dr.)",CMP:"Compass Pointe Apts",MCC:"Merced College (Bus Terminal)",BEL:"M St. & Bellevue Rd.",KST:"K St. & 18th/19th St.",DTC:"UC Merced Downtown Campus Center",TPO:"Merced Transpo",WNG:"Wingstop / Promenade Center",MAL:"Merced Mall / Target",WMT:"Walmart (Loughborough Dr.)",RIT:"Rite Aid / Walgreens",ELP:"El Portal Plaza & G St.",USC:"University Surgery Center",YXC:"Yosemite Crossings",MER:"Mercy Hospital / Tri-College",CAR:"Cardella Rd. & M St.",YCO:"Yosemite & Cordova",MOR:"Moraga Subdivision",GRN:"Granville Apts",GAL:"G St. & W. Alexander Ave.",BVD:"Buena Vista Dr.",MSV:"M St. Village Apts",FTH:"Foothill Dr.",GSS:"G St. South (Raley's)",FMX:"Food Maxx (Meadows Ave.)",IRN:"Ironstone Dr. & M St."};

// Rows: [stop, "times by column"], "-" = no stop, "R" = request drop-off only
const R={
BX:{name:"Bobcat Express",color:"#1f63c6",days:"Mon to Fri",url:"https://taps.ucmerced.edu/node/4711",rows:[
["RST","6:29 7:09 7:49 8:44 9:24 10:04 10:44 12:09 1:49 3:17 4:57 6:22 8:02"],
["ELR","6:32 7:12 7:52 8:47 9:27 10:07 10:47 12:12 1:52 3:20 5:00 6:25 8:05"],
["CMP","6:34 7:14 7:54 8:49 9:29 10:09 10:49 12:14 1:54 3:22 5:02 6:27 8:07"],
["MCC","6:39 7:19 7:59 8:54 9:34 10:14 10:54 12:19 1:59 3:27 5:07 6:32 8:12"],
["BEL","6:44 7:24 8:04 8:59 9:39 10:19 11:00 12:25 2:05 3:33 5:13 6:38 8:18"],
["UTC","6:55 7:35 8:30 9:10 9:50 10:30 11:11 12:51 2:16 3:59 5:24 7:04 8:29"],
["WNG","- - - - - - 11:20 1:00 2:25 4:08 5:33 7:13 -"],
["MAL","- - - - - - 11:29 1:09 2:37 4:17 5:42 7:22 -"],
["WMT","- - - - - - 11:38 1:18 2:46 4:26 5:51 7:31 -"],
["AMT","- - - - - - 11:50 1:30 2:58 4:38 6:03 7:43 9:20"],
["KST","- - - - - - 11:52 1:32 3:00 4:40 6:05 7:45 -"],
["TPO","- - - - - - R R R R R R -"],
["RIT","- - - - - - 12:01 1:41 3:09 4:49 6:14 7:54 -"],
["ELP","- - - - - - 12:03 1:43 3:11 4:51 6:16 7:56 -"],
["RST","- - - - - - 12:09 1:49 3:17 4:57 6:22 8:02 -"]]},
C1:{name:"C-1 Line",color:"#d4461a",days:"Mon to Fri",url:"https://taps.ucmerced.edu/node/4816",rows:[
["GRN","6:20 7:31 8:57 10:08 11:34 12:45 2:16 3:27 4:53 6:04 7:15 8:41 9:52"],
["GAL","6:32 7:43 9:09 10:20 11:46 12:57 2:28 3:39 5:05 6:16 7:27 8:53 10:04"],
["RIT","6:34 7:45 9:11 10:22 11:48 12:59 2:30 3:41 5:07 6:18 7:29 8:55 10:06"],
["ELP","6:36 7:47 9:13 10:24 11:50 1:01 2:32 3:43 5:09 6:20 7:31 8:57 10:08"],
["MER","6:39 7:50 9:16 10:27 11:53 1:04 2:35 3:46 5:12 6:23 7:34 9:00 10:11"],
["BEL","6:45 7:56 9:22 10:33 11:59 1:10 2:41 3:52 5:18 6:29 7:40 9:06 10:17"],
["UTC","6:56 8:22 9:33 10:59 12:10 1:36 2:52 4:18 5:29 6:40 8:06 9:17 10:28"],
["MER","7:06 8:32 9:43 11:09 12:20 1:46 3:02 4:28 5:39 6:50 8:16 9:27 R"],
["ELP","7:09 8:35 9:46 11:12 12:23 1:49 3:05 4:31 5:42 6:53 8:19 9:30 R"],
["GAL","7:14 8:40 9:51 11:17 12:28 1:54 3:10 4:36 5:47 6:58 8:24 9:35 R"],
["GRN","7:31 8:57 10:08 11:34 12:45 2:16 3:27 4:53 6:04 7:15 8:41 9:52 R"]]},
C2:{name:"C-2 Line",color:"#7b3fe4",days:"Mon to Fri",url:"https://taps.ucmerced.edu/node/4821",rows:[
["RST","6:20 7:18 8:31 9:29 10:42 11:40 12:53 1:51 2:52 3:50 5:03 6:01 7:14 8:12 9:25"],
["ELR","6:23 7:21 8:34 9:32 10:45 11:43 12:56 1:54 2:55 3:53 5:06 6:04 7:17 8:15 9:28"],
["CMP","6:25 7:23 8:36 9:34 10:47 11:45 12:58 1:56 2:57 3:55 5:08 6:06 7:19 8:17 9:30"],
["BVD","6:32 7:30 8:43 9:41 10:54 11:52 1:05 2:03 3:04 4:02 5:15 6:13 7:26 8:24 9:37"],
["MAL","6:39 7:37 8:50 9:48 11:01 11:59 1:12 2:13 3:11 4:09 5:22 6:20 7:33 8:31 9:44"],
["MSV","6:41 7:39 8:52 9:50 11:03 12:01 1:14 2:15 3:13 4:11 5:24 6:22 7:35 8:33 9:46"],
["MCC","6:45 7:43 8:56 9:54 11:07 12:05 1:18 2:19 3:17 4:15 5:28 6:26 7:39 8:37 9:50"],
["CAR","6:48 7:46 8:59 9:57 11:10 12:08 1:21 2:22 3:20 4:18 5:31 6:29 7:42 8:40 9:53"],
["BEL","6:51 7:49 9:02 10:00 11:13 12:11 1:24 2:25 3:23 4:21 5:34 6:32 7:45 8:43 9:56"],
["UTC","7:02 8:15 9:13 10:26 11:24 12:37 1:35 2:36 3:34 4:47 5:45 6:58 7:56 9:09 10:07"],
["FTH","7:09 8:22 9:20 10:33 11:31 12:44 1:42 2:43 3:41 4:54 5:52 7:05 8:03 9:16 R"],
["CAR","7:13 8:26 9:24 10:37 11:35 12:48 1:46 2:47 3:45 4:58 5:56 7:09 8:03 9:20 R"],
["RST","7:18 8:31 9:29 10:42 11:40 12:53 1:51 2:52 3:50 5:03 6:01 7:14 8:12 9:25 R"]]},
FC:{name:"FastCat",color:"#0b8a4c",days:"Mon to Fri",url:"https://taps.ucmerced.edu/node/4831",rows:[
["USC","6:35 7:39 8:58 10:02 11:06 12:25 1:29 2:36 3:40 4:59 6:03 7:07 8:11 9:30"],
["WNG","6:39 7:43 9:02 10:06 11:10 12:29 1:33 2:40 3:44 5:03 6:07 7:11 8:15 9:34"],
["YXC","6:42 7:46 9:05 10:09 11:13 12:32 1:36 2:43 3:47 5:06 6:10 7:14 8:18 9:37"],
["MER","6:44 7:48 9:07 10:11 11:15 12:34 1:38 2:45 3:49 5:08 6:12 7:16 8:20 9:39"],
["CAR","6:48 7:52 9:11 10:15 11:19 12:38 1:42 2:49 3:53 5:12 6:16 7:20 8:24 9:43"],
["BEL","6:52 7:56 9:15 10:19 11:23 12:42 1:46 2:53 3:57 5:16 6:20 7:24 8:28 9:47"],
["UTC","7:03 8:22 9:26 10:30 11:34 12:53 1:57 3:04 4:23 5:27 6:31 7:35 8:54 9:58"],
["MER","7:13 8:32 9:36 10:40 11:44 1:03 2:07 3:14 4:33 5:37 6:41 7:45 9:04 10:08"],
["YCO","7:16 8:35 9:39 10:43 11:47 1:06 2:10 3:17 4:36 5:40 6:44 7:48 9:07 10:11"],
["USC","7:19 8:38 9:42 10:46 11:50 1:09 2:13 3:20 4:39 5:43 6:47 7:51 9:10 10:14"],
["MOR","7:22 8:41 9:45 10:49 11:53 1:12 2:19 3:23 4:42 5:46 6:50 7:54 9:13 10:17"],
["UTC","7:30 8:49 9:53 10:57 12:16 1:20 2:27 3:31 4:50 5:54 6:58 8:02 9:21 10:25"],
["USC","7:39 8:58 10:02 11:06 12:25 1:29 2:36 3:40 4:59 6:03 7:07 8:11 9:30 R"]]},
FC2:{name:"FastCat 2",color:"#00796b",days:"Mon to Fri",url:"https://taps.ucmerced.edu/node/4836",rows:[
["USC","8:30 9:34 10:53 11:57 1:01 2:20 3:24 4:31 5:50 6:54 8:13 9:17"],
["WNG","8:34 9:38 10:57 12:01 1:05 2:24 3:28 4:35 5:54 6:58 8:17 9:21"],
["YXC","8:37 9:41 11:00 12:04 1:08 2:27 3:31 4:38 5:57 7:01 8:20 9:24"],
["MER","8:39 9:43 11:02 12:06 1:10 2:29 3:33 4:40 5:59 7:03 8:22 9:26"],
["CAR","8:43 9:47 11:06 12:10 1:14 2:33 3:37 4:44 6:03 7:07 8:26 9:30"],
["BEL","8:47 9:51 11:10 12:14 1:18 2:37 3:41 4:48 6:07 7:11 8:30 9:34"],
["UTC","8:58 10:17 11:21 12:25 1:29 2:48 3:52 4:59 6:18 7:22 8:41 9:45"],
["MER","9:08 10:27 11:31 12:35 1:39 2:58 4:02 5:09 6:28 7:32 8:51 R"],
["YCO","9:11 10:30 11:34 12:38 1:42 3:01 4:05 5:12 6:31 7:35 8:54 R"],
["USC","9:14 10:33 11:37 12:41 1:45 3:04 4:08 5:15 6:34 7:38 8:57 R"],
["MOR","9:17 10:36 11:40 12:44 1:48 3:07 4:11 5:18 6:37 7:41 9:00 R"],
["UTC","9:25 10:44 11:48 12:52 2:11 3:15 4:22 5:41 6:45 8:04 9:08 -"],
["USC","9:34 10:53 11:57 1:01 2:20 3:24 4:31 5:50 6:54 8:13 9:17 -"]]},
G:{name:"G Line",color:"#c2185b",days:"Mon to Fri",url:"https://taps.ucmerced.edu/node/4841",rows:[
["RST","6:30 7:38 9:01 10:09 11:17 12:25 1:48 3:01 4:09 5:32 6:40 7:48 9:11"],
["ELR","6:33 7:41 9:04 10:12 11:20 12:28 1:51 3:04 4:12 5:35 6:43 7:51 9:14"],
["CMP","6:35 7:43 9:06 10:14 11:22 12:30 1:53 3:06 4:14 5:37 6:45 7:53 9:16"],
["MCC","6:40 7:48 9:11 10:19 11:27 12:35 1:58 3:11 4:19 5:42 6:50 7:58 9:21"],
["BEL","6:46 7:54 9:17 10:25 11:33 12:41 2:04 3:17 4:25 5:48 6:56 8:04 9:27"],
["UTC","6:57 8:20 9:28 10:36 11:44 1:07 2:15 3:28 4:51 5:59 7:07 8:30 9:38"],
["AMT","7:18 8:41 9:49 10:57 12:05 1:28 2:36 3:49 5:12 6:20 7:28 8:51 9:59"],
["KST","7:20 8:43 9:51 10:59 12:07 1:30 2:43 3:51 5:14 6:22 7:30 8:53 10:01"],
["DTC","7:22 8:45 9:53 11:01 12:09 1:32 2:45 3:53 5:16 6:24 7:32 8:55 10:03"],
["TPO","R R R R R R R R R R R R R"],
["RST","7:38 9:01 10:09 11:17 12:25 1:48 3:01 4:09 5:32 6:40 7:48 9:11 R"]]},
YX:{name:"Yosemite Express",color:"#b7791f",days:"Mon to Fri",url:"https://taps.ucmerced.edu/node/4846",rows:[
["MOR","9:00 9:27 9:54 10:36 11:03 11:30 11:57 12:24 12:51 1:18 2:00 2:27 2:54 3:21 4:03 4:35 5:02 5:29 5:56 6:38 7:05 7:32 7:59 8:26 8:53 9:20 10:02"],
["UTC","9:07 9:34 10:16 10:43 11:10 11:37 12:04 12:31 12:58 1:40 2:07 2:34 3:01 3:43 4:10 4:42 5:09 5:36 6:18 6:45 7:12 7:39 8:06 8:33 9:00 9:42 10:09"],
["FTH","R R R R R R R R R R R R R R R R R R R R R R R R R R R"],
["MER","9:16 9:43 10:25 10:52 11:19 11:46 12:13 12:40 1:07 1:49 2:16 2:43 3:10 3:52 4:24 4:51 5:18 5:45 6:27 6:54 7:21 7:48 8:15 8:42 9:09 9:51 R"],
["GSS","9:19 9:46 10:28 10:55 11:22 11:49 12:16 12:43 1:10 1:52 2:19 2:46 3:13 3:55 4:27 4:54 5:21 5:48 6:30 6:57 7:24 7:51 8:18 8:45 9:12 9:54 R"],
["USC","9:24 9:51 10:33 11:00 11:27 11:54 12:21 12:48 1:15 1:57 2:24 2:51 3:18 4:00 4:32 4:59 5:26 5:53 6:35 7:02 7:29 7:56 8:23 8:50 9:17 9:59 R"],
["MOR","9:27 9:54 10:36 11:03 11:30 11:57 12:24 12:51 1:18 2:00 2:27 2:54 3:21 4:03 4:35 5:02 5:29 5:56 6:38 7:05 7:32 7:59 8:26 8:53 9:20 10:02 R"]]},
E1:{name:"E-1 Line",color:"#6d4c41",days:"Sat and Sun",url:"https://taps.ucmerced.edu/node/4826",rows:[
["UTC","8:30 9:42 10:39 11:51 12:48 2:00 2:57 3:54 4:54 6:06 7:03 8:00 9:12 10:09 11:06"],
["GSS","8:39 9:51 10:48 12:00 12:57 2:09 3:06 4:03 5:03 6:15 7:12 8:09 9:21 10:18 R"],
["AMT","8:46 9:58 10:55 12:07 1:04 2:16 3:13 4:10 5:10 6:22 7:19 8:16 9:28 10:25 R"],
["KST","8:48 10:00 10:57 12:09 1:06 2:18 3:15 4:15 5:12 6:24 7:21 8:18 9:30 10:27 R"],
["WMT","9:01 10:13 11:10 12:22 1:19 2:31 3:28 4:28 5:25 6:37 7:34 8:31 9:43 10:40 R"],
["FMX","9:03 10:15 11:12 12:24 1:21 2:33 3:30 4:30 5:27 6:39 7:36 8:33 9:45 10:42 R"],
["MAL","9:07 10:19 11:16 12:28 1:25 2:37 3:34 4:34 5:31 6:43 7:40 8:37 9:49 10:46 R"],
["RIT","9:14 10:26 11:23 12:35 1:32 2:44 3:41 4:41 5:38 6:50 7:47 8:44 9:56 10:53 R"],
["YXC","9:18 10:30 11:27 12:39 1:36 2:48 3:45 4:45 5:42 6:54 7:51 8:48 10:00 10:57 R"]]},
E2:{name:"E-2 Line",color:"#546e7a",days:"Sat and Sun",url:"https://taps.ucmerced.edu/node/4851",rows:[
["UTC","11:05 12:09 12:58 1:47 2:36 3:40 4:29 5:18 6:25 7:14 8:18 9:07 9:56"],
["WNG","11:14 12:18 1:07 1:56 2:45 3:49 4:38 5:27 6:34 7:23 8:27 9:16 R"],
["RST","11:20 12:24 1:13 2:02 2:51 3:55 4:44 5:36 6:40 7:29 8:33 9:22 R"],
["ELR","11:23 12:27 1:16 2:05 2:54 3:58 4:47 5:39 6:43 7:32 8:36 9:25 R"],
["CMP","11:25 12:29 1:18 2:07 2:56 4:00 4:49 5:41 6:45 7:34 8:38 9:27 R"],
["MAL","11:31 12:35 1:24 2:13 3:02 4:06 4:55 5:47 6:51 7:40 8:44 9:33 R"],
["MSV","11:33 12:37 1:26 2:15 3:04 4:08 4:57 5:49 6:53 7:42 8:46 9:35 R"],
["IRN","11:37 12:41 1:30 2:19 3:08 4:12 5:01 5:53 6:57 7:46 8:50 9:39 R"],
["YCO","11:43 12:47 1:36 2:25 3:14 4:18 5:07 5:59 7:03 7:52 8:56 9:45 R"],
["MOR","11:46 12:50 1:39 2:28 3:17 4:21 5:10 6:02 7:06 7:55 8:59 9:48 R"]]}
};
const WEEKDAY=["BX","C1","C2","FC","FC2","G","YX"],WEEKEND=["E1","E2"];

// Turn columns into timed trips, then chain columns that the same bus runs back to back
for(const id in R){
  const r=R[id],grid=r.rows.map(([s,t])=>[s,t.trim().split(/\s+/)]);
  const n=Math.max(...grid.map(g=>g[1].length));
  const cols=[];let base=240;
  for(let j=0;j<n;j++){
    const c=[];let last=null;
    for(const [s,arr] of grid){
      const v=arr[j];
      if(!v||v==="-")continue;
      if(v==="R"){c.push({s,t:last??base,req:true});continue}
      const [h,m]=v.split(":").map(Number),raw=(h%12)*60+m,floor=last==null?base:last-15;
      let t=raw;while(t<floor)t+=720;
      c.push({s,t,req:false});last=t;
    }
    const first=c.find(e=>!e.req);
    if(first){base=first.t;cols.push(c)}
  }
  r.cols=cols;
  const blocks=[];
  for(const c of cols){
    const b=blocks[blocks.length-1],end=b&&b[b.length-1];
    if(end&&!end.req&&end.s===c[0].s&&Math.abs(end.t-c[0].t)<=2)b.push(...c.slice(1));
    else blocks.push(c.slice());
  }
  r.blocks=blocks;
}

const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const hexc=(c,f)=>{c=String(c||"").trim();if(/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(c))c="#"+c;return /^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(c)?c:f};
const fmt=m=>{m=((m%1440)+1440)%1440;const h=Math.floor(m/60),mm=String(m%60).padStart(2,"0");return `${h%12||12}:${mm} <small>${h<12?"AM":"PM"}</small>`};
const fmtPlain=m=>{const h=Math.floor(m/60)%24;return `${h%12||12}:${String(m%60).padStart(2,"0")} ${h<12?"AM":"PM"}`};
const fg=c=>{const m=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(c||"");if(!m)return "#fff";let h=m[1];if(h.length===3)h=[...h].map(x=>x+x).join("");const v=[0,2,4].map(i=>{const x=parseInt(h.slice(i,i+2),16)/255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4}),l=.2126*v[0]+.7152*v[1]+.0722*v[2];return l>.36?"#111317":"#fff"};
const chip=id=>`<span class="chip" style="background:${R[id].color};--fg:${fg(R[id].color)}">${esc(R[id].name)}</span>`;

function laNow(){
  const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Los_Angeles",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  return {date:`${p.year}-${p.month}-${p.day}`,min:(+p.hour)*60+(+p.minute)};
}
const dow=d=>{const [y,m,dd]=d.split("-").map(Number);return new Date(Date.UTC(y,m-1,dd)).getUTCDay()};
const nice=d=>{const [y,m,dd]=d.split("-").map(Number);return new Date(Date.UTC(y,m-1,dd)).toLocaleDateString("en-US",{weekday:"long",month:"short",day:"numeric",timeZone:"UTC"})};
const inRange=(d,a,b)=>d>=a&&d<=b;

function catSvc(d){
  const w=dow(d),wkend=w===0||w===6,reg=wkend?WEEKEND:WEEKDAY;
  const RS="The Resident Special also runs, but TAPS hasn't posted its times for this break, so it isn't shown here.";
  if(d==="2026-12-12")return{ids:WEEKDAY,msg:"Finals Saturday: weekday routes run."};
  if(d==="2026-12-13")return{ids:WEEKEND,msg:"E-1 and E-2 weekend service."};
  if(inRange(d,"2026-12-14","2026-12-18"))return{ids:WEEKDAY,msg:"Regular weekday service."};
  if(inRange(d,"2026-12-19","2026-12-20"))return{ids:WEEKEND,msg:"E-1 and E-2 weekend service."};
  if(inRange(d,"2026-12-21","2026-12-23"))return{ids:["BX","FC"],msg:"Winter break: only Bobcat Express and FastCat. "+RS,warn:"TAPS lists Dec 21 to 23 as \"Mon. & Wed.\", so Tuesday Dec 22 is a little unclear. TAPS doesn't say whether break days use a reduced timetable, so these are the regular times."};
  if(inRange(d,"2026-12-24","2026-12-27"))return{ids:[],msg:"No CatTracks service today (holiday break)."};
  if(inRange(d,"2026-12-28","2026-12-31"))return{ids:["BX","FC"],msg:"Winter break: only Bobcat Express and FastCat. "+RS,warn:"TAPS doesn't say whether break days use a reduced timetable, so these are the regular times."};
  if(d==="2027-01-01")return{ids:[],msg:"No CatTracks service today (New Year's Day)."};
  if(inRange(d,"2027-01-02","2027-01-15")){
    if(wkend)return{ids:[],msg:"No service listed for this weekend.",warn:"The TAPS break calendar lists Jan 2 to 15 without saying anything about weekends. Check the live map before heading out."};
    return{ids:["BX","FC"],msg:"Winter break: only Bobcat Express and FastCat.",warn:"TAPS doesn't say whether break days use a reduced timetable, so these are the regular times."};
  }
  if(inRange(d,"2027-01-16","2027-01-18"))return{ids:WEEKEND,msg:d==="2027-01-18"?"MLK Day: E-1 and E-2 weekend service.":"E-1 and E-2 weekend service."};
  if(d>="2027-01-19")return{ids:reg,msg:(wkend?"Weekend service.":"Weekday service.")+" Spring 2027 starts Jan 19.",warn:"These are the Fall 2026 timetables. Spring 2027 times could change, so check TAPS once the semester starts."};
  return{ids:reg,msg:wkend?"Weekend service: E-1 and E-2.":"Regular weekday service."};
}
// Merced city buses (The Bus): Route UC and the M routes, loaded from data/thebus.json
const CITY={ok:false,ids:[],svc:{},rt:{},stops:{}};
// Published holiday exceptions override the GTFS weekday pattern for the actual local date.
// December 2026: https://www.mercedthebus.com/287/Free-Fares
// January 1, 2027: https://mercedthebus.com/ImageRepository/Document?documentID=1836
const CITY_HOLIDAYS={
  "2026-12-24":"sunday",
  "2026-12-25":"closed",
  "2026-12-31":"sunday",
  "2027-01-01":"closed"
};
function cityRun(d){
  if(!CITY.ok||CITY_HOLIDAYS[d]==="closed")return [];
  const k=d.replace(/-/g,""),w=CITY_HOLIDAYS[d]==="sunday"?6:(dow(d)+6)%7;
  const on=sid=>{const v=CITY.svc[sid];if(!v||v.remove.includes(k))return false;return v.add.includes(k)||(k>=v.start&&k<=v.end&&v.days[w]==="1")};
  // TAPS: no Route UC on Finals Saturday or from Dec 24 to Jan 1
  const ucOff=d==="2026-12-12"||inRange(d,"2026-12-24","2027-01-01");
  return CITY.ids.filter(id=>on(R[id].sid)&&!(R[id].uc&&ucOff));
}
function service(d){
  const c=catSvc(d),city=cityRun(d),holiday=CITY_HOLIDAYS[d];
  if(!CITY.ok&&!holiday)return c;
  const uc=city.some(id=>R[id].uc),m=city.some(id=>!R[id].uc),names=[uc&&"Route UC",m&&"the M routes"].filter(Boolean).join(" and ");
  let msg=c.msg;
  if(holiday==="closed")msg+=" No Merced city bus service today (holiday).";
  else if(holiday==="sunday")msg+=" Merced city buses follow the Sunday holiday timetable today.";
  else if(city.length)msg+=c.ids.length?` City buses run too: ${names}.`:` Merced city buses still run: ${names}.`;
  if(inRange(d,"2026-12-24","2027-01-01"))msg+=" Route UC is off from Dec 24 to Jan 1.";
  let warn=c.warn;
  if(holiday==="sunday"&&!CITY.ok){const h="The city timetable could not be loaded; check The Bus before you go.";warn=warn?warn+" "+h:h}
  return{ids:[...c.ids,...city],msg,warn};
}

// Stop list: campus and Amtrak first, then A to Z
function stopOpts(){
  const used=new Set(),cu=new Set(),o=s=>`<option value="${s}">${esc(S[s])}</option>`,by=(a,b)=>S[a].localeCompare(S[b]);
  for(const id in R){if(R[id].city){for(const b of R[id].blocks)for(const e of b)cu.add(e.s)}else for(const [s] of R[id].rows)used.add(s)}
  const order=["UTC","AMT",...[...used].filter(s=>s!=="UTC"&&s!=="AMT").sort(by)],city=[...cu].filter(s=>!used.has(s)).sort(by);
  return order.map(o).join("")+(city.length?`<optgroup label="City bus stops (The Bus, not CatTracks)">${city.map(o).join("")}</optgroup>`:"");
}
const opts=stopOpts();
$("stop").innerHTML=opts;$("from").innerHTML=opts;$("to").innerHTML=opts;

let st={tab:"p-stop",stop:"UTC",from:"UTC",to:"AMT",day:null,allDeps:false,allTrips:false};
const EMBED=document.documentElement.classList.contains("embed");
if(!EMBED)try{Object.assign(st,JSON.parse(localStorage.getItem("cattracks")||"{}"),{day:null,allDeps:false,allTrips:false})}catch(e){}
{const q=new URLSearchParams(location.search),t={next:"p-stop",ab:"p-ab",places:"p-place",map:"p-live",routes:"p-routes"}[q.get("tab")];
  if(t)st.tab=t;for(const k of ["stop","from","to"]){const v=(q.get(k)||"").toUpperCase();if(S[v])st[k]=v;else if(/^B[A-Z0-9]+$/.test(v))st[k]=v}}
const save=()=>{if(EMBED)return;try{localStorage.setItem("cattracks",JSON.stringify({tab:st.tab,stop:st.stop,from:st.from,to:st.to,pfrom:st.pfrom,place:st.place}))}catch(e){}};

const presets=[["UTC","AMT","Campus to Amtrak"],["AMT","UTC","Amtrak to campus"],["UTC","RST","Campus to R St. Village"],["RST","UTC","R St. Village to campus"],["UTC","MAL","Campus to Merced Mall"]];
$("presets").innerHTML=presets.map((p,i)=>`<button type="button" data-i="${i}">${esc(p[2])}</button>`).join("");

function cd(t,now,isToday){
  if(!isToday)return "";
  const d=t-now;
  if(d<0)return `<div class="cd">${-d} min<small>ago</small></div>`;
  if(d===0)return `<div class="cd soon">Now</div>`;
  if(d<60)return `<div class="cd ${d<=10?"soon":""}">${d} min<small>away</small></div>`;
  return `<div class="cd">${Math.floor(d/60)}h ${d%60}m<small>away</small></div>`;
}

function render(){
  openInfo=null;
  const {date:today,min:now}=laNow();
  const day=st.day||today,isToday=day===today,sv=service(day);
  $("clock").textContent=fmtPlain(now).toUpperCase();
  $("day").value=day;
  const live=st.tab==="p-live",hd=live?today:day,hsv=live?service(today):sv;
  $("svc").innerHTML=`<b>${esc(nice(hd))}${hd===today?" (today)":""}</b> · ${esc(hsv.msg)}`;
  $("warn").innerHTML=hsv.warn?`<div class="warn">${esc(hsv.warn)}</div>`:"";
  for(const b of document.querySelectorAll("nav button"))b.setAttribute("aria-selected",b.dataset.p===st.tab);
  for(const p of document.querySelectorAll(".panel"))p.hidden=p.id!==st.tab;
  $("stop").value=st.stop;$("from").value=st.from;$("to").value=st.to;
  const cut=isToday?now-2:-1;

  // From a stop
  const deps=[];
  for(const id of sv.ids)R[id].blocks.forEach((b,bi)=>{for(let p=0;p<b.length-1;p++){
    const e=b[p];if(e.s!==st.stop||e.req||e.end)continue;
    const rest=b.slice(p+1).filter(x=>!x.req&&!x.end),next=rest.slice(0,3).map(x=>S[x.s]);
    if(!next.length)continue;
    deps.push({id,t:e.t,next,more:rest.length>3,bi,p,k:`d|${id}|${bi}|${p}`});
  }});
  deps.sort((a,b)=>a.t-b.t);
  const up=deps.filter(d=>d.t>=cut),showD=st.allDeps?up:up.slice(0,8);
  let h="";
  if(!sv.ids.length)h=`<div class="empty">No buses run on this day.</div>`;
  else if(!deps.length)h=`<div class="empty">None of today's routes pick up at ${esc(S[st.stop])}. Try the A to B tab or another stop.</div>`;
  else if(!up.length)h=`<div class="empty">No more buses from here ${isToday?"today":"on this day"}. The last one left at ${fmtPlain(deps[deps.length-1].t)}.</div>`;
  else h=showD.map(d=>`<button type="button" class="dep tap" data-k="${d.k}" aria-expanded="${st.open===d.k}"><div class="t">${fmt(d.t)}</div><div>${chip(d.id)}<div class="via">to <b>${esc(d.next[0])}</b>${d.next.length>1?", then "+esc(d.next.slice(1).join(", ")):""}${d.more?"…":""}</div></div>${cd(d.t,now,isToday)}</button>${st.open===d.k?detail(d.id,d.bi,d.p,null,isToday,now):""}`).join("");
  if(st.stop==="UTC"&&sv.ids.includes("BX")&&deps.length)h+=`<p class="hint">Bobcat Express buses that reach campus before 11 AM end there and don't continue to Amtrak or town, so they aren't listed as departures.</p>`;
  $("deps").innerHTML=h;
  $("moreDeps").hidden=st.allDeps||up.length<=8;

  // A to B
  const trips=[];
  if(st.from!==st.to)for(const id of sv.ids)R[id].blocks.forEach((b,bi)=>{for(let p=0;p<b.length-1;p++){
    const e=b[p];if(e.s!==st.from||e.req||e.end)continue;
    for(let q=p+1;q<b.length;q++){
      if(b[q].t-e.t>120)break;
      if(b[q].s===st.to){trips.push({id,dep:e.t,arr:b[q].t,req:b[q].req,stops:q-p,bi,p,q,k:`t|${id}|${bi}|${p}|${q}`});break}
    }
  }});
  trips.sort((a,b)=>a.dep-b.dep||a.arr-b.arr);
  const upT=trips.filter(t=>t.dep>=cut),showT=st.allTrips?upT:upT.slice(0,8);
  let k="";
  if(st.from===st.to)k=`<div class="empty">Pick two different stops.</div>`;
  else if(!sv.ids.length)k=`<div class="empty">No buses run on this day.</div>`;
  else if(!trips.length)k=`<div class="empty">No single bus goes from ${esc(S[st.from])} to ${esc(S[st.to])} on this day. You may need to change buses, for example at UTC or Merced Transpo.</div>`;
  else if(!upT.length)k=`<div class="empty">No more direct buses ${isToday?"today":"on this day"}. The last one left at ${fmtPlain(trips[trips.length-1].dep)}.</div>`;
  else k=showT.map(t=>`<button type="button" class="dep tap" data-k="${t.k}" aria-expanded="${st.open===t.k}"><div class="t">${fmt(t.dep)}</div><div>${chip(t.id)}<div class="via">arrives <b>${t.req?"on request":fmtPlain(t.arr)}</b>${t.req?"":" · "+(t.arr-t.dep)+" min"}, ${t.stops} stop${t.stops>1?"s":""}</div></div>${cd(t.dep,now,isToday)}</button>${st.open===t.k?detail(t.id,t.bi,t.p,t.q,isToday,now):""}`).join("");
  $("trips").innerHTML=k;
  $("moreTrips").hidden=st.allTrips||upT.length<=8;

  // Routes
  $("routes").innerHTML=Object.keys(R).filter(id=>!R[id].city).map(id=>{
    const r=R[id],on=sv.ids.includes(id),c=r.cols;
    const first=Math.min(...c.map(x=>x[0].t)),lastT=Math.max(...c.flatMap(x=>x.filter(e=>!e.req).map(e=>e.t)));
    const head=`<tr><th>Stop</th>${c.map((_,i)=>`<th>${i+1}</th>`).join("")}</tr>`;
    const body=r.rows.map(([s],ri)=>`<tr><td>${esc(S[s])}</td>${c.map(col=>{const e=col.find(x=>x.row===ri);return `<td>${e?(e.req?"req":fmtPlain(e.t)):""}</td>`}).join("")}</tr>`).join("");
    return `<details class="route"><summary><span class="bar" style="background:${r.color}"></span><div><h3>${esc(r.name)}</h3><p>${esc(r.days)}, ${fmtPlain(first)} to ${fmtPlain(lastT)}</p></div><span class="tag ${on?"on":"off"}">${on?"Running":"Not running"}</span></summary><div class="scroll"><table>${head}${body}</table></div><p class="hint" style="padding:0 12px 12px">req = drop-off on request only. <a href="${r.url}">Official timetable ↗</a></p></details>`;
  }).join("")+cityRoutes(sv);
}
const DAYS={"1111100":"Mon to Fri","0000011":"Sat and Sun","0000010":"Sat","0000001":"Sun","1111111":"Every day","1111110":"Mon to Sat"};
function cityRoutes(sv){
  const list=CITY.list||[];if(!list.length)return "";
  return `<h3 class="grp">Merced city buses (The Bus)</h3><p class="hint grp">These are Merced County Transit routes, not CatTracks. TAPS says they're free with your Cat Card. Times are from The Bus's published schedule and show only the main timed stops. Live tracking isn't available for them here.</p>`+list.map(rt=>{
    const on=sv.ids.some(id=>R[id].city&&R[id].rid===rt.id);
    const spans=rt.tables.map(tb=>tb.label).filter((v,i,a)=>a.indexOf(v)===i);
    const tables=rt.tables.map(tb=>{
      const head=`<tr><th>Stop</th>${tb.cols.map((_,i)=>`<th>${i+1}</th>`).join("")}</tr>`;
      const body=tb.rows.map((s,ri)=>`<tr><td>${esc(S[s])}</td>${tb.cols.map(col=>{const e=col.find(x=>x.row===ri);return `<td>${e?fmtPlain(e.t):""}</td>`}).join("")}</tr>`).join("");
      return `<p class="hint" style="padding:10px 12px 0"><b>${esc(tb.label)}</b>, to ${esc(S[tb.rows[tb.rows.length-1]])}</p><div class="scroll"><table>${head}${body}</table></div>`}).join("");
    return `<details class="route"><summary><span class="bar" style="background:${rt.color}"></span><div><h3>${esc(rt.title)} <span class="city">city bus</span></h3><p>${esc(rt.long)} · ${esc(spans.join(", "))}</p></div><span class="tag ${on?"on":"off"}">${on?"Running":"Not running"}</span></summary>${tables}<p class="hint" style="padding:0 12px 12px">From The Bus's schedule feed. <a href="https://taps.ucmerced.edu/transportation/cattracks-and-route-uc/routes">Route UC and city routes on TAPS ↗</a></p></details>`;
  }).join("");
}

// Remember which table row each stop came from, for the Routes tab
for(const id in R){const r=R[id],grid=r.rows;for(const c of r.cols){let ri=0;for(const e of c){while(ri<grid.length&&grid[ri][0]!==e.s)ri++;e.row=ri;ri++}}}

// ---------- Trip details ----------
// Which stops in the live tracker match each timetable stop
const ADDR={UTC:[41],AMT:[27],RST:[17],ELR:[36],CMP:[18],MCC:[22],BEL:[48],KST:[28],DTC:[47],TPO:[38],WNG:[26],MAL:[20],WMT:[4,35],RIT:[7],ELP:[8,13],USC:[33,34],YXC:[52],MER:[9,12],CAR:[32,49,51],YCO:[29,56],MOR:[31,57],GRN:[3],GAL:[6,14],BVD:[19],MSV:[21],FTH:[40,50],GSS:[46,53],FMX:[],IRN:[55]};
let openInfo=null,detTimer=null,detLive=null,detBusy=false;
function detail(id,bi,p,q,isToday,now){
  const r=R[id],b=r.blocks[bi];
  let end=q??b.length-1;
  if(q==null)for(let j=p+1;j<b.length;j++)if(b[j].s===b[p].s){end=j;break}
  const items=b.slice(p,end+1).map((e,i)=>{const j=p+i,hi=j===p||j===q,dim=false;return `<li class="${hi?"hi":dim?"dim":""}"><span class="tm">${e.req?"req":fmtPlain(e.t).replace(" ","&nbsp;")}</span><span>${esc(S[e.s])}${j===p?" (you get on)":j===q?" (you get off)":e.end?" (bus waits here)":""}</span></li>`}).join("");
  if(r.city){openInfo={id,stop:b[p].s,t:b[p].t,isToday,city:true};
    const more=end<b.length-1?(q==null?`After that it starts another loop.`:`After ${esc(S[b[q].s])} it keeps going.`):`The bus ends its run here.`;
    return `<div class="det" style="--rc:${r.color}"><h4>${esc(r.name)} · ${esc(r.days)}</h4><ol>${items}</ol><p class="hint">${more}</p><div class="livebox" id="detLive">${isToday?detLive||`<span class="dot"></span>Checking The Bus's live estimates…`:"Live estimates are only shown for today's buses."}</div><p class="hint">This is a Merced city bus (The Bus), not CatTracks. Stops between the timed ones aren't listed.</p><button type="button" class="go" data-go="${id}">See it on the live map</button><p class="hint"><a href="${r.url}">Route UC and city routes on TAPS ↗</a></p></div>`}
  const stop=b[p].s,mins=b[p].t-now;
  openInfo={id,stop,t:b[p].t,isToday};
  let live;
  if(!isToday)live=`Live info is only shown for today's buses.`;
  else if(mins<-5)live=`This bus has already left ${esc(S[stop].replace(/\.$/,""))}.`;
  else live=detLive||`<span class="dot"></span>Checking where the ${esc(r.name)} buses are…`;
  const more=end<b.length-1?(q==null?`After that it starts another loop.`:`After ${esc(S[b[q].s])} it keeps going to ${esc(S[b[q+1].s].replace(/\.$/,""))}.`):`The bus ends its run here.`;
  return `<div class="det" style="--rc:${r.color}"><h4>${esc(r.name)} · ${esc(r.days)}</h4><ol>${items}</ol><p class="hint">${more}</p><div class="livebox" id="detLive">${live}</div><button type="button" class="go" data-go="${id}">See it on the live map</button><p class="hint"><a href="${r.url}">Official ${esc(r.name)} timetable ↗</a></p></div>`;
}
function feedIds(id){return Object.values(lroutes).filter(o=>o.key===id||(o.keys||[]).includes(id)).map(o=>o.id)}
function matchBus(){
  // The live bus on this route whose estimate for this stop is closest to the scheduled time
  const {id,stop,t}=openInfo,{min:now}=laNow(),ids=feedIds(id),addrs=ADDR[stop]||[];
  const age=(Date.now()-arrAt)/1000,target=(t-now)*60;let best=null;
  for(const a of arrivals){if(!ids.includes(a.RouteID))continue;const inf=rsInfo[a.RouteStopID];if(!inf||!addrs.includes(inf.addr))continue;
    for(const v of a.VehicleEstimates||[]){if(v.OnRoute===false)continue;const sec=Math.max(0,v.SecondsToStop-age),d=Math.abs(sec-target);if(!best||d<best.d)best={vid:v.VehicleID,sec,d}}}
  const onRoute=vehicles.filter(v=>ids.includes(v.RouteID));
  return {best,onRoute};
}
function detLiveText(){
  const {id,stop}=openInfo,r=R[id],{best,onRoute}=matchBus();
  if(best){const v=vehicles.find(x=>x.VehicleID===best.vid);const who=`the next ${esc(r.name)} bus${v?` (${esc(v.Name)})`:""}`;return best.sec<60?`<span class="dot"></span>Live: ${who} is <b>arriving</b> at ${esc(S[stop])} now.`:`<span class="dot"></span>Live: ${who} reaches ${esc(S[stop])} in <b>${eta(best.sec)}</b>.`}
  if(onRoute.length)return `<span class="dot"></span>${onRoute.length} ${esc(r.name)} bus${onRoute.length>1?"es are":" is"} out, but the tracker has no estimate for ${esc(S[stop].replace(/\.$/,""))} yet.`;
  return `No ${esc(r.name)} bus is out on the tracker right now.`;
}
async function routeData(){
  if(Object.keys(lroutes).length)return;
  const rs=await api("GetRoutesForMapWithScheduleWithEncodedLine");rawRoutes=rs;
  for(const r of rs){
    if(r.IsVisibleOnMap===false)continue;
    const id=LMAP[r.Description],color=id?R[id].color:hexc(r.MapLineColor,"#444");
    lroutes[r.RouteID]={id:r.RouteID,key:id||null,name:id?R[id].name:r.Description,short:id?SHORT[id]:r.Description.split(/\s+/).map(w=>w[0]).join("").slice(0,3).toUpperCase(),color,running:r.IsRunning!==false,raw:r};
    for(const s of r.Stops||[]){if(/buffer/i.test(s.Name||s.Description||""))continue;rsInfo[s.RouteStopID]={name:s.Name||s.Description,addr:s.AddressID,route:r.RouteID}}
  }
}
async function refreshDet(){
  if(!openInfo||!openInfo.isToday||document.hidden||detBusy)return;
  if(openInfo.city){
    if(openInfo.t-laNow().min<-60)return;
    detBusy=true;const o=openInfo,same=()=>openInfo&&openInfo.id===o.id&&openInfo.stop===o.stop&&openInfo.t===o.t;
    try{await Promise.all([cityStops(),cityVehicles()]);if(same())detLive=cityLiveText()}catch(e){detLive="Couldn't reach The Bus's live feed right now."}
    detBusy=false;const el=$("detLive");if(el&&same())el.innerHTML=detLive;return}
  if(openInfo.t-laNow().min<-5)return;
  detBusy=true;
  try{
    await routeData();
    vehicles=(await api("GetMapVehiclePoints","&isPublicMap=true")).concat(cityVeh);vehAt=Date.now();
    arrivals=await api("GetRouteStopArrivals");arrAt=Date.now();
    detLive=detLiveText();
  }catch(e){detLive="Couldn't reach the live tracker right now."}
  detBusy=false;
  const el=$("detLive");if(el)el.innerHTML=detLive;
}
function setOpen(k){
  st.open=st.open===k?null:k;detLive=null;openInfo=null;render();
  clearInterval(detTimer);detTimer=null;
  if(st.open&&openInfo&&openInfo.isToday){refreshDet();detTimer=setInterval(refreshDet,15000)}
  if(st.open){const el=document.querySelector(`[data-k="${CSS.escape(st.open)}"]`);if(el&&el.scrollIntoView)el.scrollIntoView({block:"nearest",behavior:"smooth"})}
}
function goLive(id){
  let vid=null;
  if(openInfo&&openInfo.id===id&&openInfo.city){const e=cityEst(id,openInfo.stop,openInfo.t);if(e&&e.vid)vid="c"+e.vid}
  else{const {best,onRoute}=openInfo&&openInfo.id===id?matchBus():{best:null,onRoute:[]};vid=best?best.vid:onRoute.length===1?onRoute[0].VehicleID:null}
  for(const fid of feedIds(id))hiddenR.delete(fid);
  followId=vid;pendingRoute=vid?null:id;
  st.tab="p-live";clearInterval(detTimer);detTimer=null;save();render();syncLive();
  window.scrollTo({top:0,behavior:"smooth"});
}
for(const el of [$("deps"),$("trips")])el.addEventListener("click",e=>{
  const g=e.target.closest("[data-go]");if(g){goLive(g.dataset.go);return}
  if(e.target.closest("a"))return;
  const b=e.target.closest("[data-k]");if(b)setOpen(b.dataset.k);
});

// ---------- Live map ----------
const LIVE="https://cattracks.transloc.com/Services/JSONPRelay.svc/",KEY="8882812681";
const RT="https://rt.mercednextbus.com/vehicles";
let CITYPTS=null,cityVeh=[],cityAt=0,cityTrips=[],G2C=null;
// The Bus's stop ids for each timed stop code, from data/thebus-stops.geojson
async function cityStops(){
  if(G2C)return;
  try{const r=await fetch("data/thebus-stops.geojson");if(!r.ok)return;const g=await r.json(),m={};
    const pts=[];for(const f of g.features||[]){const p=f.properties||{};if(p.code&&p.gtfsStopId)m[String(p.gtfsStopId)]=p.code;
      const c=f.geometry&&f.geometry.coordinates;if(p.code&&c)pts.push({id:String(p.gtfsStopId||pts.length),code:p.code,lat:+c[1],lng:+c[0],crt:new Set(p.routes||[])})}
    G2C=m;CITYPTS=pts}catch(e){}
}
const cityCode=sid=>(G2C&&G2C[sid])||(S["B"+sid]?"B"+sid:null);
// The Bus's own predicted arrival for a scheduled city trip at a stop: the prediction
// on that route and stop closest to the scheduled time (t, minutes after midnight)
function cityEst(id,stop,t){
  const r=R[id],short=(CITY.rt[r.rid]||{}).title,rs=short==="Route UC"?"UC":short,now=Date.now()/1000,{min}=laNow();
  let best=null;
  for(const tr of cityTrips){if(tr.r!==rs)continue;
    for(const [sid,at] of tr.s||[]){if(cityCode(sid)!==stop||at<now-60)continue;
      const pm=min+(at-now)/60,late=pm-t;if(late<-10||late>45)continue;
      if(!best||Math.abs(late)<Math.abs(best.late))best={sec:Math.max(0,at-now),late,pm,vid:tr.vid}}}
  return best;
}
function cityLiveText(){
  const {id,stop,t}=openInfo,e=cityEst(id,stop,t),{min}=laNow(),nm=esc(S[stop].replace(/\.$/,"")),rn=esc(R[id].name.replace(" (city bus)",""));
  if(e){const l=Math.round(e.late),how=l>=1?`${l} min late`:l<=-1?`${-l} min early`:"on time";
    return e.sec<60?`<span class="dot"></span>Live estimate from The Bus: this ${rn} bus is <b>arriving</b> at ${nm} now (${how}).`:`<span class="dot"></span>Live estimate from The Bus: this ${rn} bus reaches ${nm} in <b>${eta(e.sec)}</b>, at ${fmtPlain(Math.round(e.pm))} (${how}).`}
  if(t-min<-5)return `This bus is past its scheduled time at ${nm} and The Bus has no estimate for it, so it has most likely left.`;
  return `The Bus has no live estimate for this trip yet, so the times above are its published schedule.`;
}
// Merced city buses (Route UC, M1 to M7): The Bus's live feed, passed through our relay
async function cityVehicles(){
  if(!CITY.ok)return;
  try{
    const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),6000);
    const r=await fetch(RT,{cache:"no-store",signal:ctl.signal});clearTimeout(to);if(!r.ok)throw new Error(r.status);
    const d=await r.json(),now=Date.now()/1000;
    cityTrips=Array.isArray(d.trips)?d.trips:[];
    cityVeh=(d.vehicles||[]).filter(v=>v.r&&lroutes["C:"+v.r]&&isFinite(v.lat)&&isFinite(v.lon)&&now-v.ts<300).map(v=>({VehicleID:"c"+(v.vid||v.id),Name:String(v.label||v.vid||"Bus"),Latitude:v.lat,Longitude:v.lon,Heading:v.bearing||0,GroundSpeed:(v.speed||0)*2.237,Seconds:Math.max(0,Math.round(now-v.ts)),RouteID:"C:"+v.r,IsOnRoute:true,city:true}));
    cityAt=Date.now();
  }catch(e){if(Date.now()-cityAt>60000){cityVeh=[];cityTrips=[]}}
}
async function cityLines(){
  cityStops();
  if(!CITY.ok||Object.values(lroutes).some(o=>o.city))return;
  try{
    const r=await fetch("data/thebus-routes.geojson");if(!r.ok)return;const g=await r.json();
    for(const f of g.features||[]){
      const p=f.properties||{},gm=f.geometry||{};if(!/^(UC|M[1-7])$/.test(p.name))continue;
      const ls=gm.type==="MultiLineString"?gm.coordinates:gm.type==="LineString"?[gm.coordinates]:[];
      lroutes["C:"+p.name]={id:"C:"+p.name,key:null,keys:CITY.ids.filter(k=>R[k].rid===String(p.id)),city:true,name:(p.name==="UC"?"Route UC":p.name)+" (city bus)",short:p.name,color:hexc(p.color,"#2e7d32"),running:true,coords:ls.map(l=>l.map(([x,y])=>[y,x]))};
    }
  }catch(e){}
}
const LMAP={"C1":"C1","C2":"C2","FastCat":"FC","FastCat 2":"FC2","G Route":"G","BobCat Express":"BX","E1":"E1","E2":"E2","Yosemite Express":"YX"};
const SHORT={BX:"BX",C1:"C1",C2:"C2",FC:"FC",FC2:"FC2",G:"G",YX:"YX",E1:"E1",E2:"E2"};
let rawRoutes=null,pendingRoute=null,routesDrawn=false,map=null,lroutes={},rsInfo={},stopMarkers={},vMarkers={},vehicles=[],arrivals=[],arrAt=0,vehAt=0,followId=null,liveTimer=null,tickN=0,hiddenR=new Set(),liveBusy=false;
const ts=v=>{const m=/Date\((-?\d+)/.exec(v||"");return m?+m[1]:0};
async function api(m,q=""){
  const url=`${LIVE}${m}?apiKey=${KEY}${q}`;
  const r=await fetch(url,{cache:"no-store"});if(!r.ok)throw new Error(r.status);return r.json();
}
function loadLeaflet(){
  if(window.L)return Promise.resolve();
  return new Promise((res,rej)=>{
    const c=document.createElement("link");c.rel="stylesheet";c.href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css";c.integrity="sha512-Zcn6bjR/8RZbLEpLIeOwNtzREBAJnUKESxces60Mpoj+2okopSAcSUIUOseddDm0cxnGQzxIR7vJgsLZbdLE3w==";c.crossOrigin="anonymous";c.referrerPolicy="no-referrer";document.head.appendChild(c);
    const s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js";s.integrity="sha512-BwHfrr4c9kmRkLw6iXFdzcdWV/PGkVgiIyIWLLlTSXzWQzxuSg4DiQUCpauz/EWjgk5TYQqX/kvn9pG1NpYfqg==";s.crossOrigin="anonymous";s.referrerPolicy="no-referrer";s.onload=res;s.onerror=rej;document.head.appendChild(s);
  });
}
function decode(str){let i=0,lat=0,lng=0;const out=[];while(i<str.length){for(const k of[0,1]){let b,sh=0,r=0;do{b=str.charCodeAt(i++)-63;r|=(b&31)<<sh;sh+=5}while(b>=32);const d=r&1?~(r>>1):r>>1;if(k)lng+=d;else lat+=d}out.push([lat/1e5,lng/1e5])}return out}
const eta=s=>s<60?"arriving":`${Math.round(s/60)} min`;
const liveMsg=t=>{$("liveMsg").textContent=t};
function failMsg(){
  liveMsg("Couldn't reach the live tracker right now. It will keep trying.");
}
async function startLive(){
  if(liveBusy)return;liveBusy=true;
  try{
    if(!map){
      await loadLeaflet();
      map=L.map("map",{zoomControl:true}).setView([37.333,-120.468],13);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"&copy; OpenStreetMap contributors"}).addTo(map);
      map.on("dragstart",()=>{if(followId!=null){followId=null;drawLive()}});
    }
    setTimeout(()=>map.invalidateSize(),50);
    const focus=()=>{const f=vehicles.find(v=>v.VehicleID===followId);
      if(f)map.setView([f.Latitude,f.Longitude],15);
      else if(pendingRoute){const ls=feedIds(pendingRoute).map(i=>lroutes[i].line).filter(l=>l&&l.getLatLngs().length);if(ls.length)map.fitBounds(L.featureGroup(ls).getBounds(),{padding:[10,10]})}};
    if(!routesDrawn)await loadRoutes();
    else if(vehicles.length&&Date.now()-vehAt<60000){drawLive();focus()}
    await tick(true);
    focus();pendingRoute=null;
    clearInterval(liveTimer);liveTimer=setInterval(()=>tick(false),15000);
  }catch(e){failMsg()}
  liveBusy=false;
}
function stopLive(){clearInterval(liveTimer);liveTimer=null}
async function loadRoutes(){
  await routeData();await cityLines();
  const group=L.featureGroup();
  for(const o of Object.values(lroutes)){
    const r=o.raw||{},color=o.color;
    o.line=L.polyline(o.city?o.coords:r.EncodedPolyline?decode(r.EncodedPolyline):[],o.city?{color,weight:4,opacity:.6,dashArray:"8 6"}:{color,weight:4,opacity:.7}).addTo(map);
    if(r.EncodedPolyline)group.addLayer(o.line);
    for(const s of r.Stops||[]){
      if(/buffer/i.test(s.Name||s.Description||""))continue;
      if(!stopMarkers[s.AddressID]){
        const m=L.circleMarker([s.Latitude,s.Longitude],{radius:6,color:"#002856",weight:2,fillColor:"#fff",fillOpacity:1}).addTo(map);
        m.bindPopup("");m.on("click",()=>m.setPopupContent(stopPopup(s.AddressID,s.Name||s.Description)));
        stopMarkers[s.AddressID]=m;
      }
    }
  }
  routesDrawn=true;
  if(group.getLayers().length)map.fitBounds(group.getBounds(),{padding:[10,10]});
  $("liveChips").innerHTML=Object.values(lroutes).map(o=>`<button type="button" data-r="${esc(o.id)}" aria-pressed="${!hiddenR.has(o.id)}"><span class="chip" style="background:${o.color};--fg:${fg(o.color)}">${esc(o.short)}</span>${esc(o.name)}</button>`).join("");
}
function stopPopup(addr,name){
  const age=(Date.now()-arrAt)/1000,rows=[];
  for(const a of arrivals){const inf=rsInfo[a.RouteStopID];if(!inf||inf.addr!==addr)continue;for(const v of a.VehicleEstimates||[])if(v.OnRoute!==false)rows.push({r:lroutes[a.RouteID],sec:Math.max(0,v.SecondsToStop-age)})}
  rows.sort((a,b)=>a.sec-b.sec);
  const list=rows.filter(x=>x.r&&!hiddenR.has(x.r.id)).slice(0,5).map(x=>`<div><span class="chip" style="background:${x.r.color};--fg:${fg(x.r.color)}">${esc(x.r.short)}</span>${eta(x.sec)}</div>`).join("");
  return `<b>${esc(name)}</b>${list||"<div>No live estimates right now.</div>"}`;
}
function nextFor(vid){
  if(typeof vid==="string"&&vid[0]==="c"){
    const now=Date.now()/1000,out=[];
    for(const tr of cityTrips)if("c"+tr.vid===vid)for(const [sid,at] of tr.s||[]){const c=cityCode(sid);if(c&&S[c]&&at>=now-30)out.push({name:S[c],sec:Math.max(0,at-now)})}
    out.sort((a,b)=>a.sec-b.sec);const seen=new Set();return out.filter(x=>!seen.has(x.name)&&seen.add(x.name)).slice(0,4);
  }
  const age=(Date.now()-arrAt)/1000,out=[];
  for(const a of arrivals)for(const v of a.VehicleEstimates||[])if(v.VehicleID===vid&&v.OnRoute!==false&&rsInfo[a.RouteStopID])out.push({name:rsInfo[a.RouteStopID].name,sec:Math.max(0,v.SecondsToStop-age)});
  out.sort((a,b)=>a.sec-b.sec);
  const seen=new Set();return out.filter(x=>!seen.has(x.name)&&seen.add(x.name)).slice(0,4);
}
async function tick(first){
  if(document.hidden||st.tab!=="p-live")return;
  try{
    const cv=cityVehicles();
    vehicles=await api("GetMapVehiclePoints","&isPublicMap=true");vehAt=Date.now();
    if(first||tickN%2===0){try{arrivals=await api("GetRouteStopArrivals");arrAt=Date.now()}catch(e){}}
    await cv;vehicles=vehicles.concat(cityVeh);
    tickN++;drawLive();
  }catch(e){failMsg()}
}
function drawLive(){
  const seen=new Set();
  for(const v of vehicles){
    const r=lroutes[v.RouteID]||{color:"#555",short:"?",name:"Unknown route",id:v.RouteID};
    if(hiddenR.has(r.id))continue;seen.add(String(v.VehicleID));
    const html=`<div class="vb${v.VehicleID===followId?" sel":""}" style="--c:${r.color}"><span class="ar" style="transform:rotate(${+v.Heading||0}deg)"></span>${esc(r.short)}</div>`;
    const icon=L.divIcon({html,className:"",iconSize:[34,34],iconAnchor:[17,17]});
    let m=vMarkers[v.VehicleID];
    if(!m){m=vMarkers[v.VehicleID]=L.marker([v.Latitude,v.Longitude],{icon,zIndexOffset:1000}).addTo(map);m.on("click",()=>follow(v.VehicleID))}
    else{m.setLatLng([v.Latitude,v.Longitude]);m.setIcon(icon)}
  }
  for(const k in vMarkers)if(!seen.has(k)){map.removeLayer(vMarkers[k]);delete vMarkers[k]}
  for(const o of Object.values(lroutes)){const show=!hiddenR.has(o.id);if(show&&!map.hasLayer(o.line))o.line.addTo(map);if(!show&&map.hasLayer(o.line))map.removeLayer(o.line)}
  const f=vehicles.find(v=>v.VehicleID===followId);
  if(f)map.panTo([f.Latitude,f.Longitude],{animate:true});
  const vis=vehicles.filter(v=>!hiddenR.has((lroutes[v.RouteID]||{}).id??v.RouteID));
  liveMsg(`Updated ${new Date(vehAt).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",second:"2-digit",timeZone:"America/Los_Angeles"})} · ${vis.length} bus${vis.length===1?"":"es"} out`);
  $("buses").innerHTML=vis.length?vis.slice().sort((a,b)=>(lroutes[a.RouteID]?.name||"").localeCompare(lroutes[b.RouteID]?.name||"")).map(v=>{
    const r=lroutes[v.RouteID]||{color:"#555",short:"?",name:"Unknown route"},n=nextFor(v.VehicleID)[0];
    const where=!v.IsOnRoute?"Off route":n?`Next: ${esc(n.name)}, ${eta(n.sec)}`:"No estimate yet";
    return `<button type="button" class="busrow${v.VehicleID===followId?" on":""}" data-v="${esc(v.VehicleID)}"><div>${chip_r(r)}<b>${esc(v.Name)}</b><div class="via">${where}</div></div><div class="cd">${(+v.GroundSpeed||0)>1?"Moving":"Stopped"}<small>${(v.Seconds|0)}s ago</small></div></button>`}).join(""):`<div class="empty">No buses are out right now.</div>`;
  if(f){
    const r=lroutes[f.RouteID]||{name:"Unknown route"},n=nextFor(f.VehicleID);
    $("follow").innerHTML=`<div class="fol"><h3>Following ${esc(f.Name)} · ${esc(r.name)}</h3>${n.length?`<ol>${n.map(x=>`<li>${esc(x.name)}: ${eta(x.sec)}</li>`).join("")}</ol>${f.city?`<p class="hint">The Bus's own estimates, for its timed stops only.</p>`:""}`:f.city?"<p>The Bus has no stop estimates for this bus right now.</p>":"<p>No stop estimates for this bus yet.</p>"}<button type="button" id="unfollow">Stop following</button></div>`;
  }else $("follow").innerHTML="";
}
const chip_r=r=>`<span class="chip" style="background:${r.color};--fg:${fg(r.color)}">${esc(r.short)}</span>`;
function follow(id){followId=id;drawLive();const f=vehicles.find(v=>v.VehicleID===id);if(f)map.setView([f.Latitude,f.Longitude],Math.max(map.getZoom(),15));$("map").scrollIntoView({behavior:"smooth",block:"start"})}
const vkey=x=>/^\d+$/.test(x)?+x:x;
$("buses").addEventListener("click",e=>{const b=e.target.closest("[data-v]");if(b)follow(vkey(b.dataset.v))});
$("follow").addEventListener("click",e=>{if(e.target.id==="unfollow"){followId=null;drawLive()}});
$("liveChips").addEventListener("click",e=>{const b=e.target.closest("[data-r]");if(!b)return;const id=vkey(b.dataset.r);hiddenR.has(id)?hiddenR.delete(id):hiddenR.add(id);b.setAttribute("aria-pressed",!hiddenR.has(id));if(map)drawLive()});
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&st.tab==="p-live")tick(false)});
const syncLive=()=>{if(st.tab==="p-live")startLive();else stopLive();if(st.tab==="p-live"||!st.open){clearInterval(detTimer);detTimer=null}};

// ---------- Places ----------
const PH="https://photon.komoot.io/api/",OSRM="https://routing.openstreetmap.de/routed-foot/",FOOT=OSRM+"route/v1/driving/";
const CODE={};for(const c in ADDR)for(const a of ADDR[c])CODE[a]=c;
let pmap=null,player=null,stopGeo=null,sugs=[],sugAbort=null,sugT=null,planN=0;const walkCache={},tableCache={};
if(!st.pfrom||(st.pfrom!=="ME"&&!S[st.pfrom]&&!/^B[A-Z0-9]+$/.test(st.pfrom)))st.pfrom="UTC";
$("pfrom").innerHTML=`<option value="ME">My current location</option>`+opts;$("pfrom").value=st.pfrom;
if(st.place&&st.place.name)$("pq").value=st.place.name;else st.place=null;
const hav=(a,b)=>{const r=Math.PI/180,dLa=(b.lat-a.lat)*r,dLo=(b.lng-a.lng)*r,x=Math.sin(dLa/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dLo/2)**2;return 12742000*Math.asin(Math.sqrt(x))};
const dist=m=>m<300?`${Math.max(50,Math.round(m*3.281/50)*50)} ft`:`${(m/1609.34).toFixed(1)} mi`;
const estWalk=m=>Math.max(1,Math.round(m*1.3/80));
const walkTxt=(w,f)=>f==="card"?`a ${w.min} min walk (${dist(w.m)})`:f==="walk"?`${w.min} min walk (${dist(w.m)})`:`${w.min} min (${dist(w.m)})`;
async function stopsGeo(){
  if(stopGeo)return stopGeo;
  await routeData();if(CITY.ok)await cityStops();
  const seen={};
  for(const r of rawRoutes||[]){if(r.IsVisibleOnMap===false)continue;const rid=LMAP[r.Description]||null;
    for(const s of r.Stops||[]){if(/buffer/i.test(s.Name||s.Description||"")||!s.Latitude)continue;
      if(seen[s.AddressID]){if(rid)seen[s.AddressID].rt.add(rid);continue}
      const code=CODE[s.AddressID]||null;seen[s.AddressID]={addr:s.AddressID,name:code?S[code]:(s.Name||s.Description),lat:+s.Latitude,lng:+s.Longitude,code,rt:new Set(rid?[rid]:[])}}}
  // City bus stops, one point per side of the street, each with the city routes that stop there
  if(CITYPTS&&CITYPTS.length){for(const x of CITYPTS)if(S[x.code])seen["g"+x.id]={addr:"g"+x.id,name:S[x.code],lat:x.lat,lng:x.lng,code:x.code,city:true,crt:x.crt}}
  else for(const c in CITY.stops){const x=CITY.stops[c];seen["c"+c]={addr:"c"+c,name:S[c],lat:x.lat,lng:x.lng,code:c,city:true}}
  stopGeo=Object.values(seen);if(!stopGeo.length)throw new Error("no stops");return stopGeo;
}
function plabel(f){const p=f.properties||{},street=[p.housenumber,p.street].filter(Boolean).join(" ");
  const name=p.name||street||p.city||"Unnamed place",sub=[p.name?street:"",p.city||p.county,p.state].filter(Boolean).join(", ");
  return {name,sub,lat:f.geometry.coordinates[1],lng:f.geometry.coordinates[0]}}
async function searchPlaces(q){
  if(sugAbort)sugAbort.abort();sugAbort=new AbortController();
  const r=await fetch(`${PH}?q=${encodeURIComponent(q)}&lat=37.33&lon=-120.47&limit=6&lang=en&bbox=-120.75,37.15,-120.25,37.5`,{signal:sugAbort.signal});
  if(!r.ok)throw new Error(r.status);const d=await r.json();
  const out=[],k=new Set();for(const f of d.features||[]){const p=plabel(f),key=p.name+"|"+p.sub;if(!k.has(key)){k.add(key);out.push(p)}}return out;
}
async function searchNomi(q){
  const r=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=6&bounded=1&viewbox=-120.75,37.5,-120.25,37.15&q=${encodeURIComponent(q)}`);
  if(!r.ok)throw new Error(r.status);const d=await r.json();
  return d.map(x=>{const a=x.address||{},street=[a.house_number,a.road].filter(Boolean).join(" ");return {name:x.name||street||String(x.display_name||"").split(",")[0],sub:[x.name?street:"",a.city||a.town||a.village||a.county,a.state].filter(Boolean).join(", "),lat:+x.lat,lng:+x.lon}});
}
async function localStops(q){
  let g;try{g=await stopsGeo()}catch(e){return []}
  const words=q.toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>1);if(!words.length)return [];
  const out=[],seen=new Set();
  for(const s of g){if(!s.code||seen.has(s.code))continue;const n=S[s.code].toLowerCase();if(words.every(w=>n.includes(w))){seen.add(s.code);out.push({name:S[s.code],sub:s.city?"City bus stop (The Bus)":"CatTracks bus stop",lat:s.lat,lng:s.lng})}if(out.length>=3)break}
  return out;
}
// Google place search (optional). The key lives in places-key.js. With no key, or if Google
// stops answering (bad key, daily limit), search falls back to Photon and Nominatim.
const GKEY=String(window.GMAPS_KEY||"").trim();let gLib=null,gTok=null,gDead=!GKEY;
const MERCED_BOX={west:-120.75,south:37.15,east:-120.25,north:37.5};
function loadGoogle(){
  if(gDead)return Promise.reject(new Error("off"));
  if(!gLib)gLib=new Promise((res,rej)=>{
    window.gm_authFailure=()=>{gDead=true;gLib=null};
    window.__gmReady=()=>google.maps.importLibrary("places").then(res,rej);
    const sc=document.createElement("script");
    sc.src=`https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(GKEY)}&v=weekly&loading=async&callback=__gmReady`;
    sc.async=true;sc.onerror=()=>rej(new Error("load"));document.head.appendChild(sc);
    setTimeout(()=>rej(new Error("timeout")),8000);
  }).catch(e=>{gDead=true;gLib=null;throw e});
  return gLib;
}
async function searchGoogle(q){
  const lib=await loadGoogle();
  if(!gTok)gTok=new lib.AutocompleteSessionToken();
  const {suggestions}=await lib.AutocompleteSuggestion.fetchAutocompleteSuggestions({input:q,sessionToken:gTok,locationRestriction:MERCED_BOX,includedRegionCodes:["us"],language:"en"});
  if(gDead)throw new Error("auth");
  return (suggestions||[]).filter(x=>x.placePrediction).map(x=>{const pp=x.placePrediction,main=pp.mainText?pp.mainText.text:pp.text.text;
    return {name:main,sub:String(pp.secondaryText?pp.secondaryText.text:"").replace(/, (USA|United States)$/,""),gp:pp}});
}
// A chain with several places in Merced (like Starbucks): one Google text search gets every one of them with its
// location and whether it's open for business, so they can be ranked by bus. Kept per name for the visit.
const chainCache={};
async function googleChain(name){
  const k=norm(name);if(chainCache[k])return chainCache[k];
  const lib=await loadGoogle();
  const {places}=await lib.Place.searchByText({textQuery:name,fields:["displayName","formattedAddress","location","businessStatus","primaryTypeDisplayName"],locationRestriction:MERCED_BOX,maxResultCount:20,language:"en",region:"us"});
  const out=(places||[]).filter(p=>p.location&&(!p.businessStatus||p.businessStatus==="OPERATIONAL")&&norm(p.displayName).startsWith(k))
    .map(p=>({name:p.displayName,sub:[p.primaryTypeDisplayName,String(p.formattedAddress||"").replace(/, (USA|United States)$/,"")].filter(Boolean).join(" \u00b7 "),lat:p.location.lat(),lng:p.location.lng(),g:true}));
  return chainCache[k]=out;
}
// Google suggestions have no location until one is picked, which is fetched once per search session
async function gLocate(p){
  const place=p.gp.toPlace();await place.fetchFields({fields:["location","formattedAddress"]});gTok=null;
  if(!place.location)throw new Error("no location");
  return {name:p.name,sub:place.formattedAddress?String(place.formattedAddress).replace(/, (USA|United States)$/,""):p.sub,lat:place.location.lat(),lng:place.location.lng()};
}
const sameSpot=(l,r)=>{const a=norm(l.name),b=norm(r.name);if(!(a===b||a.includes(b)||b.includes(a)))return false;
  if(r.lat!=null)return hav(l,r)<150;
  const num=String(l.addr||"").match(/^\d+/);return !l.addr||!num||String(r.sub).startsWith(num[0])};
let placeList=null,placeLoad=null;
const norm=t=>String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/&/g," and ").replace(/['\u2019.]/g,"").replace(/[^a-z0-9]+/g," ").trim();
function loadPlaces(){
  if(!placeLoad)placeLoad=fetch("data/places.json").then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(d=>{
    placeList=(d.places||[]).map(([name,lat,lng,cat,addr,conf])=>{const n=norm(name);return {name,lat,lng,cat,addr,conf:conf||0,n,w:n.split(" "),c:n.replace(/ /g,"")}});return placeList})
    .catch(e=>{placeLoad=null;throw e});
  return placeLoad;
}
async function localPlaces(q){
  let list;try{list=await loadPlaces()}catch(e){return []}
  const nq=norm(q);if(nq.length<2)return [];const qw=nq.split(" "),qc=nq.replace(/ /g,""),ctr={lat:37.322,lng:-120.47};
  const hits=[];
  for(const p of list){let sc=0;
    if(p.n===nq)sc=100;else if(p.n.startsWith(nq+" "))sc=85;
    else if(qw.every(w=>p.w.some(x=>x.startsWith(w))))sc=p.w[0].startsWith(qw[0])?70:60;
    else if(qc.length>=4&&p.c.includes(qc))sc=40;
    if(sc&&sc<100&&qw.every(w=>p.w.includes(w)))sc+=15;
    if(sc)hits.push([sc+p.conf*10-Math.min(hav(ctr,p)/2000,8),p])}
  hits.sort((a,b)=>b[0]-a[0]);
  const out=[];for(const [,p] of hits){if(out.some(o=>o.name===p.name&&hav(o,p)<150))continue;
    const sub=[p.cat?p.cat[0].toUpperCase()+p.cat.slice(1):"",p.addr].filter(Boolean).join(" \u00b7 ");
    out.push({name:p.name,sub:sub||"Merced",lat:p.lat,lng:p.lng,addr:p.addr||""});if(out.length>=5)break}
  return out;
}
// When several places share a name (like four Taco Bells), put the one that's easiest to reach by bus first
async function rankSame(hits){
  const groups={};hits.forEach((p,i)=>{const k=norm(p.name);(groups[k]||=[]).push(i)});
  const multi=Object.values(groups).filter(g=>g.length>1);if(!multi.length)return hits;
  let stops;try{stops=(await stopsGeo()).filter(s=>s.code)}catch(e){return hits}
  const {date:today,min:now}=laNow(),day=st.day||today,sv=service(day),start=day===today?now:-1;
  const from=st.pfrom&&st.pfrom!=="ME"&&S[st.pfrom]?st.pfrom:null,out=hits.slice();
  for(const g of multi){
    const sc=g.map(i=>{const p=hits[i],near=stops.map(s=>({s,d:hav(p,s)})).sort((a,b)=>a.d-b.d).slice(0,6);let best=null;
      // Earliest arrival, with each walking minute counted as one and a half so a long walk only wins if it's really faster
      if(from)for(const {s,d} of near){if(d>2000)break;const w=estWalk(d),t=s.code===from?{arr:Math.max(start,0)}:nextTrip(sv,from,s.code,start);if(!t)continue;const arr=t.arr+w,score=arr+w*0.5;if(!best||score<best.score)best={arr,score,s,w}}
      return {p,n0:near[0],best,key:best?best.score:1e6+(near[0]?near[0].d:1e6)}});
    sc.sort((a,b)=>a.key-b.key);
    const bus=sc[0].best;
    sc.forEach((x,j)=>{let near="";
      if(x.best)near=`Bus stop: ${x.best.s.name}, ${x.best.w} min walk${start>=0?` · there by about ${fmtPlain(x.best.arr)}`:""}`;
      else if(x.n0)near=x.n0.d>3000?`The nearest bus stop is ${dist(x.n0.d)} away`:(from?`No direct bus from ${S[from]}${start>=0?" for the rest of today":""} · nearest stop ${x.n0.s.name}`:`Bus stop: ${x.n0.s.name}`)+`, about ${estWalk(x.n0.d)} min walk`;
      out[g[j]]={...x.p,tag:j===0?(bus?"Easiest by bus":"Closest to a bus stop"):"",near}});
  }
  return out;
}
function showSug(msg){const b=$("psug");
  if(!sugs.length&&!msg){b.hidden=true;b.innerHTML="";return}
  b.hidden=false;const fromG=sugs.some(p=>p.gp||p.g);b.innerHTML=sugs.map((p,i)=>`<button type="button" role="option" data-i="${i}"${p.tag?' class="top"':""}>${esc(p.name)}${p.tag?` <em>${esc(p.tag)}</em>`:""}${p.sub?`<span>${esc(p.sub)}</span>`:""}${p.near?`<span class="nr">${esc(p.near)}</span>`:""}</button>`).join("")+(msg?`<p>${esc(msg)}</p>`:"")+(fromG?`<span class="gattr">Google Maps</span>`:"")}
async function runSearch(q,pickFirst){
  const [stopHits,placeHits0]=await Promise.all([localStops(q),localPlaces(q)]);
  let remote=[],failed=false,viaG=false;
  // Google Maps comes first. The Overture list fills in only what Google doesn't have, or everything if Google is down.
  if(!gDead){try{remote=await searchGoogle(q);viaG=true}catch(err){gDead=true}}
  if(viaG){
    const cnt={};for(const r of remote){const k=norm(r.name);cnt[k]=(cnt[k]||0)+1}
    const chains=Object.keys(cnt).filter(k=>cnt[k]>1);
    for(const k of chains){let all=null;try{all=await googleChain(remote.find(r=>norm(r.name)===k).name)}catch(e){}
      if(!all||all.length<2)continue;const i=remote.findIndex(r=>norm(r.name)===k);
      remote=remote.filter(r=>norm(r.name)!==k);remote.splice(i,0,...await rankSame(all))}
    if($("pq").value.trim()!==q)return;
    const gNames=new Set(remote.map(r=>norm(r.name)));
    const extra=placeHits0.filter(l=>!gNames.has(norm(l.name))&&!remote.some(r=>sameSpot(l,r)));
    const local=stopHits.slice(0,2);
    sugs=[...local,...remote,...await rankSame(extra)].slice(0,10);
  }else{
    const placeHits=await rankSame(placeHits0);
    const local=[...stopHits.slice(0,placeHits.length?2:3),...placeHits];
    try{remote=await searchPlaces(q)}catch(err){if(err.name==="AbortError")return;failed=true}
    if(failed&&pickFirst){try{remote=await searchNomi(q);failed=false}catch(e){}}
    if($("pq").value.trim()!==q)return;
    remote=remote.filter(r=>!local.some(l=>sameSpot(l,r)));
    if(local.length&&failed)failed=false;
    sugs=[...local,...remote].slice(0,8);
  }
  if(pickFirst&&sugs[0]){pick(sugs[0]);return}
  showSug(failed?(pickFirst?"Place search isn't responding right now. Try again in a moment.":"Press Enter or Search on your keyboard to look this up."):sugs.length?null:"No matches around Merced. Try a street address or another name.");
}
$("pq").addEventListener("focus",()=>{stopsGeo().catch(()=>{});loadPlaces().catch(()=>{})},{once:true});
$("pq").addEventListener("input",e=>{clearTimeout(sugT);const q=e.target.value.trim();if(q.length<3){sugs=[];showSug();return}sugT=setTimeout(()=>runSearch(q,false),350)});
$("pq").addEventListener("keydown",e=>{if(e.key==="Escape"){sugs=[];showSug();return}if(e.key!=="Enter")return;e.preventDefault();clearTimeout(sugT);const q=e.target.value.trim();if(q.length>=2)runSearch(q,true)});
$("psug").addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(b)pick(sugs[+b.dataset.i])});
document.addEventListener("click",e=>{if(!e.target.closest(".srch")){sugs=[];showSug()}});
async function pick(p){$("pq").value=p.name;sugs=[];showSug();$("pq").blur();
  if(p.gp){$("pmap").hidden=true;$("pres").innerHTML=`<div class="livebox"><span class="dot"></span>Looking up ${esc(p.name)}…</div>`;
    try{p=await gLocate(p)}catch(e){gTok=null;$("pres").innerHTML=`<div class="empty">Couldn't look up that place right now. Try again, or search for its street address.</div>`;return}}
  st.place={name:p.name,sub:p.sub,lat:p.lat,lng:p.lng};save();plan()}
$("pfrom").addEventListener("change",e=>{st.pfrom=e.target.value;save();plan()});
if(!gDead&&$("placesNote"))$("placesNote").textContent="Place search looks first in Google Maps, then in a list of Merced restaurants, shops and other places from the Overture Maps Foundation places data for anything Google doesn't have, and in Photon or OpenStreetMap's Nominatim search if Google isn't available. What you type in the search box is sent to those services. Walking routes come from the OpenStreetMap routing service run by FOSSGIS. If you choose My current location, your location is sent only to that routing service.";
function myLoc(){return new Promise((res,rej)=>{if(!navigator.geolocation)return rej(new Error("none"));navigator.geolocation.getCurrentPosition(p=>res({lat:p.coords.latitude,lng:p.coords.longitude}),rej,{enableHighAccuracy:true,timeout:12000,maximumAge:60000})})}
function nextTrip(sv,from,to,after){
  let best=null;
  for(const id of sv.ids)R[id].blocks.forEach((b,bi)=>{for(let p=0;p<b.length-1;p++){const e=b[p];if(e.s!==from||e.req||e.end||e.t<after)continue;
    for(let q=p+1;q<b.length;q++){if(b[q].t-e.t>120)break;if(b[q].s===to){if(!best||b[q].t<best.arr||(b[q].t===best.arr&&e.t>best.dep))best={id,dep:e.t,arr:b[q].t,req:b[q].req};break}}}});
  return best;
}
async function walkRoute(a,b){
  const key=[a.lat,a.lng,b.lat,b.lng].map(x=>(+x).toFixed(5)).join(",");if(walkCache[key])return walkCache[key];
  const r=await fetch(`${FOOT}${a.lng},${a.lat};${b.lng},${b.lat}?overview=full&geometries=geojson`);if(!r.ok)throw new Error(r.status);
  const d=await r.json(),x=d.routes&&d.routes[0];if(!x)throw new Error("no route");
  return walkCache[key]={m:x.distance,min:Math.max(1,Math.round(x.duration/60)),line:x.geometry.coordinates.map(c=>[c[1],c[0]])};
}
// Real walking time and distance from one point to many, in one call. Falls back to a rough estimate.
async function walkTable(a,list){
  const out=list.map(s=>({m:hav(a,s)*1.3,min:estWalk(hav(a,s)),est:true}));if(!list.length)return out;
  const key=[a,...list].map(p=>(+p.lat).toFixed(5)+","+(+p.lng).toFixed(5)).join(";");
  try{let d=tableCache[key];
    if(!d){const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),8000);
      const r=await fetch(`${OSRM}table/v1/driving/${[a,...list].map(p=>p.lng+","+p.lat).join(";")}?sources=0&annotations=duration,distance`,{signal:ctl.signal});clearTimeout(to);
      if(!r.ok)throw new Error(r.status);d=await r.json();if(d.code!=="Ok")throw new Error(d.code);tableCache[key]=d}
    list.forEach((s,i)=>{const sec=d.durations[0][i+1],m=d.distances&&d.distances[0][i+1];if(sec!=null&&m!=null)out[i]={m,min:Math.max(1,Math.round(sec/60)),est:false}});
  }catch(e){}
  return out;
}
function byCode(list,max,slack){const out=[],seen=new Set();for(const s of list){if(!s.code||seen.has(s.code))continue;seen.add(s.code);if(out.length<2||(out.length<max&&s.w.min<=list[0].w.min+slack))out.push(s);else break}return out}
function gLinks(o,P){
  const dst=`${P.lat},${P.lng}`,org=o&&o.lat!=null?`&origin=${o.lat},${o.lng}`:"";
  return `<div class="plinks"><a class="go" href="https://www.google.com/maps/dir/?api=1${org}&destination=${dst}&travelmode=transit" target="_blank" rel="noopener">Transit directions in Google Maps ↗</a><a class="go alt" href="https://www.google.com/maps/dir/?api=1${org}&destination=${dst}&travelmode=walking" target="_blank" rel="noopener">Walking directions in Google Maps ↗</a></div>`;
}
// Every way there with one bus, or two buses that share a stop, from each starting stop to each stop near the place
// Which side of the street a route stops on: a stop code can stand for two points (one each way).
// The route's own point is used for walking, so a walk never starts on the wrong side of the road.
let knownRt=new Set();
const cShort=id=>R[id].uc?"UC":R[id].name.replace(" (city bus)","");
function serves(s,id){if(R[id].city)return !!s.city&&(!s.crt||!s.crt.size||s.crt.has(cShort(id)));
  return !s.city&&(!knownRt.has(id)||(s.rt&&s.rt.has(id)))}
const at=(list,id)=>list.find(s=>serves(s,id))||list[0];
function planTrips(sv,oc,dests,start,me){
  const destSet=new Set(dests.map(c=>c.code)),dBy={};for(const c of dests)(dBy[c.code]||=[]).push(c);
  const oCodes=new Set(oc.map(o=>o.code)),into={},opts=[];
  for(const id of sv.ids)for(const b of R[id].blocks)for(let p=0;p<b.length-1;p++){const e=b[p];if(e.req||e.end)continue;const seen=new Set();
    for(let q=p+1;q<b.length;q++){const x=b[q];if(x.t-e.t>120||x.s===e.s)break;if(destSet.has(x.s)&&!seen.has(x.s)){seen.add(x.s);((into[x.s]||={})[e.s]||=[]).push({id,dep:e.t,arr:x.t,req:x.req})}}}
  for(const c in into)for(const k in into[c])into[c][k].sort((a,b)=>a.dep-b.dep);
  const add=(o,wo,legs,c)=>{const last=legs[legs.length-1],arrive=last.arr+c.w.min,walk=wo+c.w.min;
    opts.push({o,c,legs,wo,wd:c.w.min,arrive,walk,dep:legs[0].dep,score:arrive+Math.max(0,walk-20)*0.5+(legs.length-1)*8})};
  for(const o0 of oc)for(const id of sv.ids){const o=me&&o0.all?at(o0.all,id):o0,wo=me?o.w.min:0,after=start<0?-1:start+wo;
    for(const b of R[id].blocks)for(let p=0;p<b.length-1;p++){const e=b[p];if(e.s!==o.code||e.req||e.end||e.t<after)continue;const seen=new Set();
      for(let q=p+1;q<b.length;q++){const x=b[q];if(x.t-e.t>120||oCodes.has(x.s))break;if(seen.has(x.s))continue;seen.add(x.s);
        const l1={id,dep:e.t,arr:x.t,req:x.req,from:o.code,to:x.s};
        if(destSet.has(x.s))add(o,wo,[l1],at(dBy[x.s],id));
        else if(!x.req)for(const code in dBy){const L=into[code]&&into[code][x.s];if(!L)continue;
          const l2=L.find(y=>y.dep>=x.t+3&&y.dep<=x.t+60&&y.id!==id);if(l2)add(o,wo,[l1,{...l2,from:x.s,to:code}],at(dBy[code],l2.id))}}}}
  opts.sort((a,b)=>a.score-b.score||a.walk-b.walk||b.dep-a.dep);
  const out=[],seen=new Set();
  for(const x of opts){x.pat=x.o.code+"|"+x.legs.map(l=>l.id+":"+l.from+">"+l.to).join("|");const k=x.pat+"@"+x.dep;if(seen.has(k))continue;
    if(out.some(y=>y.dep>=x.dep&&y.arrive<=x.arrive&&y.legs.length<=x.legs.length&&y.walk<=x.walk))continue;
    seen.add(k);out.push(x)}
  return out;
}
async function plan(){
  const P=st.place;
  if(!P){$("pres").innerHTML="";$("pmap").hidden=true;return}
  const my=++planN;
  $("pres").innerHTML=`<div class="livebox"><span class="dot"></span>Finding the closest stops to ${esc(P.name)}…</div>`;
  let stops,me=null;
  try{stops=await stopsGeo()}catch(e){if(my===planN){$("pmap").hidden=true;$("pres").innerHTML=`<div class="empty">Couldn't load the bus stop locations from the live tracker right now. Try again in a moment.</div>${gLinks(null,P)}`}return}
  if(st.pfrom!=="ME"&&!S[st.pfrom])st.pfrom="UTC";
  if(st.pfrom==="ME"){try{me=await myLoc()}catch(e){if(my===planN){$("pmap").hidden=true;$("pres").innerHTML=`<div class="empty">Couldn't get your location. Allow location for this page, or pick a stop under Leaving from.</div>`}return}}
  if(my!==planN)return;
  const {date:today,min:now}=laNow(),day=st.day||today,isToday=day===today,sv=service(day),start=isToday?now:-1;
  const coded=stops.filter(s=>s.code);
  let origin=null,og=null;
  if(me)origin={...me,name:"your location"};
  else{og=coded.filter(s=>s.code===st.pfrom).map(s=>({...s,d:hav(P,s)})).sort((a,b)=>a.d-b.d)[0];if(og)origin={lat:og.lat,lng:og.lng,name:S[st.pfrom]}}
  // Stops near the place, by real walking time (the straight line can cross rail tracks, canals and fences)
  knownRt=new Set();for(const s of stops)if(s.rt)for(const r of s.rt)knownRt.add(r);
  // A point that no route in the live tracker stops at today (like the far side of the street) isn't a place to get off
  const usable=stops.filter(s=>s.city||!knownRt.size||!s.code||(s.rt&&s.rt.size));
  const cand=usable.map(s=>({...s,d:hav(P,s)})).sort((a,b)=>a.d-b.d).filter((s,i)=>i<14&&s.d<5000);
  if(!cand.length)cand.push(usable.map(s=>({...s,d:hav(P,s)})).sort((a,b)=>a.d-b.d)[0]);
  const wP=await walkTable(P,origin?[...cand,origin]:cand);if(my!==planN)return;
  cand.forEach((s,i)=>s.w=wP[i]);const directW=origin?wP[cand.length]:null;
  const near=cand.sort((a,b)=>a.w.min-b.w.min||a.w.m-b.w.m);
  const dests=byCode(near,4,15);
  let oc;
  if(me){const oc0=coded.filter(s=>usable.includes(s)).map(s=>({...s,d:hav(me,s)})).sort((a,b)=>a.d-b.d).filter((s,i)=>i<12);const wM=await walkTable(me,oc0);if(my!==planN)return;
    oc0.forEach((s,i)=>s.w=wM[i]);oc0.sort((a,b)=>a.w.min-b.w.min||a.w.m-b.w.m);oc=byCode(oc0,3,12).map(o=>({...o,all:oc0.filter(s=>s.code===o.code)}))}
  else oc=[{code:st.pfrom,name:S[st.pfrom],lat:og?.lat,lng:og?.lng,d:0,w:{m:0,min:0}}];
  const dCodes=new Set(byCode(near,6,20).map(s=>s.code));
  const all0=planTrips(sv,oc,near.filter(s=>dCodes.has(s.code)),start,me),dir1=all0.filter(y=>y.legs.length===1),minDW=Math.min(...dir1.map(y=>y.walk));
  // A change of bus only stays if it saves real walking, or no single bus around the same time does about as well
  const all=all0.filter(x=>x.legs.length===1||x.walk<=minDW-5||!dir1.some(y=>y.dep>=x.dep-15&&y.arrive<=x.arrive+10&&y.walk<=x.walk+5));
  // Quickest: gets you there first. Least walking: the least walking in total, then the earliest of those.
  const quick=all.slice().sort((a,b)=>a.arrive-b.arrive||a.walk-b.walk||a.legs.length-b.legs.length)[0]||null;
  // Walks within 3 minutes of the shortest count as the same, so a minute saved never costs a much later trip
  const minW=Math.min(...all.map(y=>y.walk)),lessW=all.filter(y=>y.walk<=minW+3).sort((a,b)=>a.arrive-b.arrive||a.walk-b.walk||a.legs.length-b.legs.length)[0]||null;
  const best=quick;
  // The list: trips that take the same buses to the same stop are one line, with their other times
  const pats={};for(const y of all.slice().sort((a,b)=>a.arrive-b.arrive||b.dep-a.dep))(pats[y.pat]||=[]).push(y);
  let groups=Object.values(pats).sort((a,b)=>a[0].arrive-b[0].arrive||a[0].walk-b[0].walk).slice(0,6);
  for(const z of [quick,lessW])if(z&&!groups.some(g=>g[0].pat===z.pat))groups.push(pats[z.pat]);
  const n0=near[0],direct=directW&&!(me==null&&og==null)?directW:null;
  // The closest stop counts only if one bus goes there from where you leave, with no change of bus
  const wd=nice(day).split(",")[0],dayTxt=isToday?"for the rest of today":"on "+wd,fromTxt=me?"the stops near you":S[st.pfrom];
  const oSet=new Set(oc.map(o=>o.code)),oAfter={};for(const o of oc)oAfter[o.code]=start<0?-1:start+(me?o.w.min:0);
  const reach={};
  for(const id of sv.ids)for(const bl of R[id].blocks)for(let p=0;p<bl.length-1;p++){const e=bl[p];if(!oSet.has(e.s)||e.req||e.end||e.t<oAfter[e.s])continue;
    for(let q=p+1;q<bl.length;q++){const x=bl[q];if(x.t-e.t>120)break;(reach[x.s]||=new Set()).add(id)}}
  const nd=near.find(s=>s.code&&(oSet.has(s.code)||(reach[s.code]&&[...reach[s.code]].some(id=>serves(s,id)))))||null;
  const stopLine=(s,lead)=>`<p>${lead}: <b>${esc(s.name)}</b>, ${s.w.est?"about ":""}<span data-wk="${s.addr}" data-f="card">${walkTxt(s.w,"card")}</span>.</p>`;
  let why="";
  if((!nd||nd.code!==n0.code)&&sv.ids.length){let any=false,later=false;
    if(n0.code)for(const id of sv.ids)for(const bl of R[id].blocks)for(const e of bl){if(e.s!==n0.code||e.end)continue;any=true;if(e.t>=start)later=true}
    const near0=`${esc(n0.name)} is closer (${n0.w.est?"about ":""}${n0.w.min} min walk)`;
    if(!n0.code||!any)why=`${near0}, but it has no buses ${isToday?"today":"on "+wd}.`;
    else if(isToday&&!later)why=`${near0}, but it has no more buses today.`;
    else if(all.some(y=>y.c.code===n0.code))why=`${near0}, but getting there needs a change of bus.`;
    else why=`${near0}, but no bus from ${esc(fromTxt)} gets there ${dayTxt}, even with one change.`}
  let h=`<div class="pcard"><h3>${esc(P.name)}</h3>${P.sub?`<div class="via">${esc(P.sub)}</div>`:""}`+
    (nd?stopLine(nd,`Closest stop with a direct bus from ${esc(fromTxt)}`)+(why?`<p class="nob">${why}</p>`:""):
      stopLine(n0,"Closest stop")+(sv.ids.length&&best?`<p class="nob">No single bus from ${esc(fromTxt)} gets to a stop near here ${dayTxt}, so every trip below changes buses.</p>`:""))+`</div>`;
  const walkWins=direct&&(direct.min<=20||(best&&direct.min<=best.arrive-(isToday?now:best.dep)));
  if(walkWins)h+=`<div class="opt${best?"":" best"}"><div class="ot">Walk instead</div>It's ${direct.est?"about ":""}<span data-wo="1" data-f="card">${walkTxt(direct,"card")}</span> from ${esc(origin.name)}.</div>`;
  if(!sv.ids.length)h+=`<div class="empty">No buses run on this day.</div>`;
  else if(n0.w.m>4000)h+=`<div class="empty">This place is ${walkTxt(n0.w,"card")} from the nearest bus stop, so the bus may not be the best way there.</div>`;
  else if(!best){
    const sameStop=oc.some(o=>near.slice(0,2).some(c=>c.code===o.code));
    h+=`<div class="empty">${sameStop?`${esc(oc[0].name)} is already the closest stop, so you can walk from there.`:`No bus, even with one change, goes from ${esc(me?"the stops near you":S[st.pfrom])} to the stops near this place ${isToday?"for the rest of today":"on this day"}. Google Maps may show other ways.`}</div>`;
  }else{
    if(!isToday)h+=`<p class="hint" style="margin:0 0 8px">Showing the first buses on ${esc(nice(day))}. Pick today to see the next ones from now.</p>`;
    const dur=y=>{const d=y.arrive-(y.dep-y.wo);return d<60?d+" min":Math.floor(d/60)+"h "+d%60+"m"};
    const card=(x,title)=>{const wait=x.dep-now,l1=x.legs[0],l2=x.legs[1],last=x.legs[x.legs.length-1];
      return `<div class="opt best"><div class="ot">${title}</div><ol class="steps">`+
      (me?`<li>Walk to <b>${esc(x.o.name)}</b>: <span data-ws="${x.o.addr}">${walkTxt(x.o.w)}</span></li>`:"")+
      `<li>${chip(l1.id)}Leave <b>${esc(x.o.name)}</b> at <b>${fmtPlain(l1.dep)}</b>${isToday?(wait<=0?" (now)":` (in ${wait<60?wait+" min":Math.floor(wait/60)+"h "+wait%60+"m"})`):""}</li>`+
      (l2?`<li>Get off at <b>${esc(S[l1.to])}</b> at ${fmtPlain(l1.arr)} and change buses</li><li>${chip(l2.id)}Leave <b>${esc(S[l2.from])}</b> at <b>${fmtPlain(l2.dep)}</b> (${l2.dep-l1.arr} min wait)</li>`:"")+
      `<li>Get off at <b>${esc(x.c.name)}</b>${last.req?" (tell the driver, drop-off is on request)":` at ${fmtPlain(last.arr)}`}</li>`+
      `<li>Walk to ${esc(P.name)}: <span data-wk="${x.c.addr}">${walkTxt(x.c.w)}</span></li></ol>`+
      `<p class="hint" style="margin-top:6px">You get there around <b>${fmtPlain(x.arrive)}</b>, ${dur(x)} in all with ${x.walk} min of walking.</p>`+
      (l2?"":`<button type="button" class="ab2" data-ab="${x.o.code}|${x.c.code}">See every bus on this trip in A to B</button>`)+`</div>`};
    const same=lessW.pat===quick.pat&&lessW.dep===quick.dep;
    h+=same?card(quick,"Quickest and least walking"):card(quick,"Quickest")+card(lessW,"Least walking");
    if(groups.length>1||groups[0].length>1){
      h+=`<div class="opt tall"><div class="ot">All transit options</div><ul class="tlist">`+groups.map(g=>{const y=g[0],m1=y.legs[0],m2=y.legs[1],last=y.legs[y.legs.length-1];
        const tags=[y.pat===quick.pat?"quickest":"",y.pat===lessW.pat?"least walking":""].filter(Boolean).join(", ");
        const more=g.slice(1,5).map(z=>fmtPlain(z.dep-z.wo));
        return `<li${tags?' class="on"':""}><div class="tl1"><span><b>${fmtPlain(y.dep-y.wo)}</b> to <b>${fmtPlain(y.arrive)}</b></span><span class="dur">${dur(y)}${tags?" · "+tags:""}</span></div><div class="tl2">`+
          (me?`Walk ${y.wo} min to ${esc(y.o.name)}, then `:"")+
          `${chip(m1.id)}`+(m2?` to ${esc(S[m1.to])}, change to ${chip(m2.id)}`:"")+
          ` to ${esc(y.c.name)}${last.req?" (on request)":""}, then walk ${y.wd} min</div>`+
          (more.length?`<div class="tl3">Also leaves at ${more.join(", ")}${g.length>5?" and later":""}</div>`:"")+`</li>`}).join("")+
        `</ul><p class="hint" style="margin-top:6px">Sorted by when you get there. Trips on the same buses are grouped, with their other times. Includes city buses and trips with one change of bus at a shared stop. Times are from the printed timetables and The Bus's schedule, not live.</p></div>`;
    }
  }
  h+=gLinks(origin,P);
  $("pres").innerHTML=h;
  // Map
  try{
    await loadLeaflet();if(my!==planN)return;
    $("pmap").hidden=false;
    if(!pmap){pmap=L.map("pmap");L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"&copy; OpenStreetMap contributors"}).addTo(pmap)}
    pmap.invalidateSize();
    if(player)player.remove();player=L.featureGroup().addTo(pmap);
    const focusC=best?best.c:n0;
    L.marker([P.lat,P.lng],{icon:L.divIcon({className:"",html:'<div class="ppin"></div>',iconSize:[22,22],iconAnchor:[11,24]}),zIndexOffset:1000}).bindPopup(`<b>${esc(P.name)}</b>`).addTo(player);
    for(const s of near.slice(0,6)){const on=s.addr===focusC.addr;L.circleMarker([s.lat,s.lng],{radius:on?8:6,color:"#002856",weight:2,fillColor:on?"#f2b705":"#fff",fillOpacity:1}).bindPopup(`<b>${esc(s.name)}</b><div>${s.w.est?"About ":""}${walkTxt(s.w,"walk")} to ${esc(P.name)}</div>`).addTo(player)}
    if(me)L.marker([me.lat,me.lng],{icon:L.divIcon({className:"",html:'<div class="mepin"></div>',iconSize:[16,16],iconAnchor:[8,8]})}).bindPopup("You are here").addTo(player);
    if(best&&me)L.circleMarker([best.o.lat,best.o.lng],{radius:8,color:"#002856",weight:2,fillColor:"#f2b705",fillOpacity:1}).bindPopup(`<b>${esc(best.o.name)}</b><div>Get on here</div>`).addTo(player);
    const pts=[[P.lat,P.lng],[focusC.lat,focusC.lng]];if(me)pts.push([me.lat,me.lng]);
    pmap.fitBounds(L.latLngBounds(pts),{padding:[40,40],maxZoom:16});
    setTimeout(()=>pmap.invalidateSize(),60);
    // Real walking routes
    const legs=[[focusC,P,`[data-wk="${focusC.addr}"]`]];if(best&&me)legs.push([me,best.o,`[data-ws="${best.o.addr}"]`]);
    else if(!best&&walkWins)legs.push([origin,P,`[data-wo="1"]`]);
    for(const [a,b,sel] of legs){
      walkRoute(a,b).then(w=>{if(my!==planN)return;
        L.polyline(w.line,{color:"#002856",weight:4,opacity:.85,dashArray:"2 8",lineCap:"round"}).addTo(player);
        // Only fill in the line on the map; times and distances already come from the same walking router
      }).catch(()=>{});
    }
  }catch(e){}
}
$("pres").addEventListener("click",e=>{const b=e.target.closest("[data-ab]");if(!b)return;const [f,t]=b.dataset.ab.split("|");st.from=f;st.to=t;st.allTrips=false;st.tab="p-ab";save();render();syncLive();window.scrollTo({top:0,behavior:"smooth"})});


// ---------- Merced city buses (The Bus) ----------
function addCity(d){
  const rts={};for(const r of d.routes||[])if(/^(UC|M\d)$/.test(r.short))rts[r.id]=r;
  const groups={};
  for(const [rid,sid,dir,head,blk,seq] of d.trips||[]){if(!rts[rid]||!seq.length)continue;
    const t=[];for(const [c,m] of seq){if(t.length&&t[t.length-1].s===c){t[t.length-1].t=m;continue}t.push({s:c,t:m,req:false})}
    if(t.length<2)continue;(groups[rid+"|"+sid]||=[]).push({dir:String(dir),blk:blk||"",t})}
  const used=new Set();
  for(const key in groups){
    const [rid,sid]=key.split("|"),rt=rts[rid],sv=(d.services||{})[sid];if(!sv)continue;
    const trips=groups[key].sort((a,b)=>a.t[0].t-b.t[0].t);
    // Chain trips that the same bus runs back to back (same block, same stop, short layover)
    const byBlk={},blocks=[];
    for(const tr of trips){const k=tr.blk||Math.random();const cur=byBlk[k];const last=cur&&cur[cur.length-1],f=tr.t[0];
      const ents=tr.t.map(e=>({...e}));
      if(last&&last.s===f.s&&f.t>=last.t&&f.t-last.t<=20){if(f.t===last.t)cur.push(...ents.slice(1));else{last.end=true;cur.push(...ents)}}
      else{byBlk[k]=ents.slice();blocks.push(byBlk[k])}}
    for(const b of blocks)for(const e of b)used.add(e.s);
    const id="TB_"+rid+"_"+sid,short=rt.short==="UC"?"Route UC":rt.short;
    R[id]={name:short+" (city bus)",color:hexc(rt.color,"#2e7d32"),days:DAYS[sv.days]||"Some days",url:"https://taps.ucmerced.edu/transportation/cattracks-and-route-uc/routes",city:true,uc:rt.short==="UC",rid,sid,rows:[],cols:[],blocks};
    CITY.ids.push(id);CITY.svc[sid]=sv;
    // Timetable tables for the Routes tab, one per direction
    const o=(CITY.rt[rid]||={id:rid,title:short,long:String(rt.long||"").replace(/^\S+\s*-\s*/,""),color:hexc(rt.color,"#2e7d32"),tables:[],n:rt.short==="UC"?0:+rt.short.slice(1)});
    const dirs={};for(const tr of trips)(dirs[tr.dir]||=[]).push(tr);
    for(const dir of Object.keys(dirs).sort()){
      const list=dirs[dir],cnt={};for(const tr of list){const k=tr.t.map(e=>e.s).join(",");cnt[k]=(cnt[k]||0)+1}
      const rows=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]||b.length-a.length)[0].split(",");
      const cols=list.map(tr=>{let ri=0;const out=[];for(const e of tr.t){let j=ri;while(j<rows.length&&rows[j]!==e.s)j++;if(j<rows.length){out.push({s:e.s,t:e.t,row:j});ri=j+1}}return out});
      o.tables.push({label:DAYS[sv.days]||"Some days",sid,rows,cols});
    }
  }
  CITY.list=Object.values(CITY.rt).sort((a,b)=>a.n-b.n);for(const r of CITY.list)r.tables.sort((a,b)=>a.sid.localeCompare(b.sid));
  for(const c of used){const x=(d.stops||{})[c];if(x&&!S[c]){S[c]=x[0];CITY.stops[c]={lat:x[1],lng:x[2]}}}
  CITY.ok=CITY.ids.length>0;stopGeo=null;
}
async function loadCity(){
  try{const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),5000);
    const r=await fetch("data/thebus.json",{signal:ctl.signal});clearTimeout(to);if(!r.ok)return;addCity(await r.json())}catch(e){}
  const h=stopOpts();for(const k of ["stop","from","to"])$(k).innerHTML=h;
  $("pfrom").innerHTML=`<option value="ME">My current location</option>`+h;
  for(const k of ["stop","from","to"])if(!S[st[k]])st[k]=k==="to"?"AMT":"UTC";
  if(st.pfrom!=="ME"&&!S[st.pfrom])st.pfrom="UTC";$("pfrom").value=st.pfrom;
}

for(const b of document.querySelectorAll("nav button"))b.addEventListener("click",()=>{st.tab=b.dataset.p;save();render();syncLive();if(st.tab==="p-place")plan()});
$("stop").addEventListener("change",e=>{st.stop=e.target.value;st.allDeps=false;save();render()});
$("from").addEventListener("change",e=>{st.from=e.target.value;st.allTrips=false;save();render()});
$("to").addEventListener("change",e=>{st.to=e.target.value;st.allTrips=false;save();render()});
$("swap").addEventListener("click",()=>{[st.from,st.to]=[st.to,st.from];save();render()});
$("presets").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const p=presets[+b.dataset.i];st.from=p[0];st.to=p[1];st.allTrips=false;save();render()});
$("day").addEventListener("change",e=>{st.day=e.target.value||null;render();if(st.tab==="p-place")plan()});
$("todayBtn").addEventListener("click",()=>{st.day=null;render();if(st.tab==="p-place")plan()});
$("moreDeps").addEventListener("click",()=>{st.allDeps=true;render()});
$("moreTrips").addEventListener("click",()=>{st.allTrips=true;render()});
const ready=[st.stop,st.from,st.to,st.pfrom==="ME"?"UTC":st.pfrom].every(c=>S[c]);
if(ready){render();syncLive();if(st.tab==="p-place")plan()}
loadCity().then(()=>{render();if(!ready)syncLive();if(st.tab==="p-place")plan()});
setInterval(render,30000);
}
