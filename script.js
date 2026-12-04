/* =====================================================================
   CRICKET ARCHIVES – script.js
   Stat arrays (null = not verified → shown as "Unavailable"):
   t (Test): [Mat, Inn, Runs, HS, Avg, 100s, 50s, Wkts, BowlAvg]
   o (ODI) : [Mat, Inn, Runs, HS, Avg, 100s, 50s, Wkts]
   p (T20I): [Mat, Inn, Runs, HS, Avg, SR, 100s, 50s, Wkts]
   Photos: fetched live from Wikipedia (Wikimedia Commons) by article title.
   ===================================================================== */

const N = null;
// P(name, country, role, dob, batting, bowling, debut, overview, achievements, t, o, p, wikiTitle)
const P = (n,c,r,d,b,bw,db,ov,ach,t,o,p,w)=>({n,c,r,d,b,bw,db,ov,ach,t,o,p,w});

const PLAYERS = [
P("Sachin Tendulkar","India","Batsman","24 Apr 1973","Right-hand bat","Right-arm leg-break / off-break","Test: 1989",
 "Widely regarded as one of the greatest batsmen ever; played international cricket for 24 years.",
 ["2011 World Cup winner","First batsman to score an ODI double century (200*)","100 international centuries"],
 [200,329,15921,"248*",53.78,51,68,46,54.17],[463,452,18426,"200*",44.83,49,96,154],[N,N,N,N,N,N,N,N,N],"Sachin_Tendulkar"),
P("MS Dhoni","India","Wicketkeeper","7 Jul 1981","Right-hand bat","Right-arm medium","ODI: 2004",
 "Wicketkeeper-batsman and captain who led India to every ICC white-ball title of his era.",
 ["2007 T20 World Cup winner (captain)","2011 World Cup winner (captain)","2013 Champions Trophy winner (captain)"],
 [90,144,4876,224,38.09,6,33,0,N],[350,297,10773,"183*",50.57,10,73,N],[98,85,1617,56,37.60,126.13,0,2,N],"MS_Dhoni"),
P("Virat Kohli","India","Batsman","5 Nov 1988","Right-hand bat","Right-arm medium","ODI: 2008",
 "Modern great known for chasing and consistency across formats.",
 ["2011 World Cup winner","2024 T20 World Cup winner","Former India captain in all formats"],
 [123,210,9230,"254*",46.85,30,31,0,N],[N,N,N,N,N,N,N,N],[125,117,4188,"122*",48.69,137.04,1,38,4],"Virat_Kohli"),
P("Rahul Dravid","India","Batsman","11 Jan 1973","Right-hand bat","Right-arm off-break","Test: 1996",
 "Nicknamed 'The Wall' for his technique and defensive resilience.",
 ["13,000+ Test runs","Coached India to 2024 T20 World Cup title","Wisden Cricketer of the Year"],
 [164,286,13288,270,52.31,36,63,1,N],[344,318,10889,153,39.16,12,83,4],[N,N,N,N,N,N,N,N,N],"Rahul_Dravid"),
P("Sourav Ganguly","India","Batsman","8 Jul 1972","Left-hand bat","Right-arm medium","Test: 1996",
 "Aggressive left-hander and transformative India captain.",
 ["Hundred on Test debut at Lord's","2002 NatWest Series winning captain","Led India to the 2003 World Cup final"],
 [113,188,7212,239,42.17,16,35,32,52.53],[311,300,11363,183,41.02,22,72,100],[N,N,N,N,N,N,N,N,N],"Sourav_Ganguly"),
P("Kapil Dev","India","All-rounder","6 Jan 1959","Right-hand bat","Right-arm fast-medium","Test: 1978",
 "Pace all-rounder who captained India to its first World Cup.",
 ["1983 World Cup winning captain","First to 400 Test wickets (at the time a world record)","175* vs Zimbabwe, 1983"],
 [131,184,5248,163,31.05,8,27,434,29.64],[225,198,3783,"175*",23.79,1,14,253],[N,N,N,N,N,N,N,N,N],"Kapil_Dev"),
P("Yuvraj Singh","India","All-rounder","12 Dec 1981","Left-hand bat","Slow left-arm orthodox","ODI: 2000",
 "Left-handed all-rounder and white-ball match-winner.",
 ["Six sixes in an over, 2007 T20 World Cup","Player of the Tournament, 2011 World Cup","2007 T20 and 2011 World Cup winner"],
 [40,62,1900,169,33.92,3,11,9,N],[304,278,8701,150,36.55,14,52,111],[58,51,1177,77,28.02,136.38,0,8,28],"Yuvraj_Singh"),
P("Anil Kumble","India","Bowler","17 Oct 1970","Right-hand bat","Right-arm leg-break","Test: 1990",
 "India's leading Test wicket-taker.",
 ["619 Test wickets","10 wickets in an innings vs Pakistan, 1999","Former India captain and coach"],
 [132,173,2506,"110*",17.77,1,5,619,29.65],[N,N,N,N,N,N,N,337],[N,N,N,N,N,N,N,N,N],"Anil_Kumble"),
P("Brian Lara","West Indies","Batsman","2 May 1969","Left-hand bat","Right-arm leg-break","Test: 1990",
 "Elegant left-hander and holder of the highest individual scores in Tests and first-class cricket.",
 ["400* – highest Test score","501* – highest first-class score","Over 11,900 Test runs"],
 [131,232,11953,"400*",52.88,34,48,0,N],[299,289,10405,169,40.48,19,63,4],[N,N,N,N,N,N,N,N,N],"Brian_Lara"),
P("Ricky Ponting","Australia","Batsman","19 Dec 1974","Right-hand bat","Right-arm medium","ODI: 1995",
 "Dominant Australian captain across two World Cup victories.",
 ["Won the 2003 and 2007 World Cups as captain","Over 13,000 Test runs","Three-time ICC Player of the Year"],
 [168,287,13378,257,51.85,41,62,5,N],[375,365,13704,164,42.03,30,82,3],[N,N,N,N,N,N,N,N,N],"Ricky_Ponting"),
P("Jacques Kallis","South Africa","All-rounder","16 Oct 1975","Right-hand bat","Right-arm fast-medium","Test: 1995",
 "One of the finest all-rounders in the history of the game.",
 ["13,000+ Test runs and 290+ wickets","Over 11,500 ODI runs","Wisden Leading Cricketer"],
 [166,280,13289,224,55.37,45,58,292,32.65],[328,314,11579,139,44.36,17,86,273],[25,23,666,"73*",35.05,N,0,5,12],"Jacques_Kallis"),
P("AB de Villiers","South Africa","Wicketkeeper","17 Feb 1984","Right-hand bat","Right-arm medium","Test: 2004",
 "Innovative '360-degree' batsman, former South Africa captain.",
 ["Fastest ODI 100 (31 balls)","ODI average above 53","ICC ODI Player of the Year 2010, 2014, 2015"],
 [114,191,8765,"278*",50.66,22,46,2,N],[228,218,9577,176,53.50,25,53,7],[78,75,1672,"79*",26.12,135.16,0,10,0],"AB_de_Villiers"),
P("Kumar Sangakkara","Sri Lanka","Wicketkeeper","27 Oct 1977","Left-hand bat","Right-arm off-break","Test: 2000",
 "Elegant left-handed batsman and wicketkeeper, among the highest run-scorers in all formats.",
 ["Over 12,000 Test runs at 57+","2014 T20 World Cup winner","Four consecutive World Cup knockout/finals campaigns"],
 [134,233,12400,319,57.40,38,52,0,N],[404,380,14234,169,41.98,25,93,0],[N,N,N,N,N,N,N,N,N],"Kumar_Sangakkara"),
P("Mahela Jayawardene","Sri Lanka","Batsman","27 May 1977","Right-hand bat","Right-arm medium","Test: 1997",
 "Stylish stroke-maker and tactically astute Sri Lanka captain.",
 ["374 vs South Africa, 2006 (Sri Lanka's highest Test score)","2014 T20 World Cup winner","1996 World Cup winner"],
 [149,252,11814,374,49.84,34,50,6,N],[448,418,12650,144,33.37,19,77,8],[N,N,N,N,N,N,N,N,N],"Mahela_Jayawardene"),
P("Shane Warne","Australia","Bowler","13 Sep 1969","Right-hand bat","Right-arm leg-break","Test: 1992",
 "Leg-spinner who revived the art of wrist-spin.",
 ["708 Test wickets","'Ball of the Century', 1993","1999 World Cup winner"],
 [145,199,3154,99,17.32,0,12,708,25.41],[N,N,N,N,N,N,N,293],[N,N,N,N,N,N,N,N,N],"Shane_Warne"),
P("Muttiah Muralitharan","Sri Lanka","Bowler","17 Apr 1972","Right-hand bat","Right-arm off-break","Test: 1992",
 "Off-spinner with the most wickets in Test and ODI cricket.",
 ["800 Test wickets – world record","534 ODI wickets","1996 World Cup winner"],
 [133,164,1261,67,11.67,0,1,800,22.72],[N,N,N,N,N,N,N,534],[N,N,N,N,N,N,N,N,13],"Muttiah_Muralitharan"),
P("Wasim Akram","Pakistan","Bowler","3 Jun 1966","Left-hand bat","Left-arm fast","Test: 1985",
 "Left-arm swing pioneer, widely regarded as one of the best fast bowlers ever.",
 ["1992 World Cup winner (Player of the Final)","414 Test and 502 ODI wickets","Hat-tricks in both Test and ODI cricket"],
 [104,147,2898,"257*",22.64,3,7,414,23.62],[356,280,3717,86,16.52,0,6,502],[N,N,N,N,N,N,N,N,N],"Wasim_Akram"),
P("Glenn McGrath","Australia","Bowler","9 Feb 1970","Right-hand bat","Right-arm fast-medium","Test: 1993",
 "Metronomic seamer and mainstay of Australia's golden era.",
 ["563 Test wickets","World Cup winner 1999, 2003, 2007","Player of the Tournament, 2007 World Cup"],
 [124,138,641,61,7.36,0,1,563,21.64],[N,N,N,N,N,N,N,381],[N,N,N,N,N,N,N,N,N],"Glenn_McGrath"),
P("Adam Gilchrist","Australia","Wicketkeeper","14 Nov 1971","Left-hand bat","Right-arm off-break (occasional)","Test: 1999",
 "Explosive left-handed wicketkeeper-opener who redefined the role.",
 ["Over 5,500 Test runs and 9,600 ODI runs","World Cup winner 1999, 2003, 2007","149 in the 2007 World Cup final"],
 [96,137,5570,"204*",47.60,17,26,0,N],[287,279,9619,172,35.89,16,55,0],[N,N,N,N,N,N,N,N,N],"Adam_Gilchrist"),
P("Chris Gayle","West Indies","Batsman","21 Sep 1979","Left-hand bat","Right-arm off-break","Test: 2000",
 "Destructive opener and the 'Universe Boss' of T20 cricket.",
 ["333 and 317 in Tests","Highest score in ODIs for West Indies (215)","First T20I century (117 vs South Africa, 2007)"],
 [103,182,7214,333,42.19,15,37,73,37.18],[301,294,10480,215,37.83,25,54,167],[79,77,1899,117,31.65,137.51,2,14,19],"Chris_Gayle")
];

const FEATURED = ["Sachin Tendulkar","Brian Lara","Shane Warne","MS Dhoni"];
const RECORDS = [
 ["15,921","Most Test runs in a career – Sachin Tendulkar"],
 ["800","Most Test wickets – Muttiah Muralitharan"],
 ["534","Most ODI wickets – Muttiah Muralitharan"],
 ["400*","Highest individual Test score – Brian Lara"],
 ["264","Highest individual ODI score – Rohit Sharma"],
 ["100","International centuries – Sachin Tendulkar"]
];
const WC = [[1975,"West Indies"],[1979,"West Indies"],[1983,"India"],[1987,"Australia"],[1992,"Pakistan"],
 [1996,"Sri Lanka"],[1999,"Australia"],[2003,"Australia"],[2007,"Australia"],[2011,"India"],
 [2015,"Australia"],[2019,"England"],[2023,"Australia"]];

const FORMATS = {
 t:["Test",["Matches","Innings","Runs","Highest Score","Batting Avg","Centuries","Half-centuries","Wickets","Bowling Avg"]],
 o:["ODI",["Matches","Innings","Runs","Highest Score","Batting Avg","Centuries","Half-centuries","Wickets"]],
 p:["T20 International",["Matches","Innings","Runs","Highest Score","Batting Avg","Strike Rate","Centuries","Half-centuries","Wickets"]]
};

const $ = id => document.getElementById(id);
const hasFormat = (p,f) => p[f] && p[f].some(v => v !== null);

/* ---------- Photos: Wikipedia REST API with inline SVG fallback ---------- */
const photoCache = {};
function fallbackImg(name){
  const ini = name.split(" ").map(w=>w[0]).slice(0,2).join("");
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='360'><rect width='100%' height='100%' fill='#16223f'/><text x='50%' y='54%' fill='#d4af37' font-size='90' font-family='Arial' text-anchor='middle'>${ini}</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}
async function getPhoto(p){
  if(photoCache[p.w]) return photoCache[p.w];
  try{
    const r = await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+p.w);
    const j = await r.json();
    photoCache[p.w] = (j.thumbnail && j.thumbnail.source) || fallbackImg(p.n);
  }catch(e){ photoCache[p.w] = fallbackImg(p.n); }
  return photoCache[p.w];
}
function loadPhoto(img,p){
  img.src = fallbackImg(p.n);
  getPhoto(p).then(u=>{ img.src = u; });
  img.onerror = () => { img.onerror=null; img.src = fallbackImg(p.n); };
}

/* ---------- Cards ---------- */
function makeCard(p){
  const el = document.createElement("article");
  el.className = "card";
  el.innerHTML = `<img alt="${p.n}" loading="lazy"><div><h3>${p.n}</h3><small>${p.c}</small><br><span class="tag">${p.r}</span></div>`;
  loadPhoto(el.querySelector("img"),p);
  el.onclick = () => openProfile(p);
  return el;
}

/* ---------- Filtering / sorting ---------- */
function render(){
  const q = $("search").value.trim().toLowerCase();
  let list = PLAYERS.filter(p =>
    p.n.toLowerCase().includes(q) &&
    (!$("fCountry").value || p.c === $("fCountry").value) &&
    (!$("fRole").value || p.r === $("fRole").value) &&
    (!$("fFormat").value || hasFormat(p,$("fFormat").value)));
  list.sort((a,b)=> $("fSort").value==="za" ? b.n.localeCompare(a.n) : a.n.localeCompare(b.n));
  const g = $("grid"); g.innerHTML = "";
  list.forEach(p=>g.appendChild(makeCard(p)));
  $("count").textContent = list.length + " cricketer" + (list.length===1?"":"s") + " found";
}

/* ---------- Profile modal ---------- */
const val = v => v===null || v===undefined ? '<td class="na">Unavailable</td>' : `<td>${v}</td>`;
function statTable(p,f){
  const [title,labels] = FORMATS[f];
  const rows = labels.map((l,i)=>`<tr><td>${l}</td>${val(p[f][i])}</tr>`).join("");
  return `<h3>${title}</h3><table class="tbl"><tbody>${rows}</tbody></table>`;
}
function openProfile(p){
  $("detail").innerHTML = `
   <div class="head"><img alt="${p.n}">
    <div><h2 style="border:0;padding:0">${p.n}</h2>
    <table class="facts"><tr><td>Nationality</td><td>${p.c}</td></tr>
     <tr><td>Born</td><td>${p.d}</td></tr><tr><td>Role</td><td>${p.r}</td></tr>
     <tr><td>Batting</td><td>${p.b}</td></tr><tr><td>Bowling</td><td>${p.bw}</td></tr>
     <tr><td>Debut</td><td>${p.db}</td></tr></table></div></div>
   <h3>Career Overview</h3><p>${p.ov}</p>
   <h3>Major Achievements</h3><ul>${p.ach.map(a=>`<li>${a}</li>`).join("")}</ul>
   ${statTable(p,"t")}${statTable(p,"o")}${statTable(p,"p")}
   <p class="muted">"Unavailable" = figure not verified for this site. Active players' numbers change over time.</p>`;
  loadPhoto($("detail").querySelector("img"),p);
  $("modal").hidden = false;
}

/* ---------- Init ---------- */
[...new Set(PLAYERS.map(p=>p.c))].sort().forEach(c=>{
  const o=document.createElement("option"); o.textContent=c; $("fCountry").appendChild(o);
});
FEATURED.forEach(n=>$("featured").appendChild(makeCard(PLAYERS.find(p=>p.n===n))));
$("recordList").innerHTML = RECORDS.map(r=>`<div><b>${r[0]}</b>${r[1]}</div>`).join("");
$("wcBody").innerHTML = WC.map(w=>`<tr><td>${w[0]}</td><td>${w[1]}</td></tr>`).join("");

["search","fCountry","fRole","fFormat","fSort"].forEach(id=>$(id).addEventListener("input",render));
document.querySelectorAll(".cats button").forEach(b=>b.onclick=()=>{
  $("fRole").value=b.dataset.role; render(); $("legends").scrollIntoView();
});
$("reset").onclick = () => { ["search","fCountry","fRole","fFormat"].forEach(id=>$(id).value=""); $("fSort").value="az"; render(); };
$("close").onclick = () => $("modal").hidden = true;
$("modal").onclick = e => { if(e.target.id==="modal") $("modal").hidden = true; };
document.addEventListener("keydown",e=>{ if(e.key==="Escape") $("modal").hidden = true; });
window.addEventListener("scroll",()=>{ $("top").style.display = scrollY>500 ? "block":"none"; });
$("top").onclick = () => scrollTo({top:0,behavior:"smooth"});
render();
