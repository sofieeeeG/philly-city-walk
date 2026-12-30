/* Coordinates are approximate public-place locations. Lines are illustrative. */
const stops = [
  {name:"34th Street 站 · 集合", time:"13:00", pos:[39.9559,-75.1915], address:"34th Street Station, Market Street, Philadelphia PA", note:"在 Market St 与 34th St 的 L 线车站集合。坐向东开往 Frankford Transit Center 的 L 线。家到车站不计。"},
  {name:"13th Street 站 · 下车", time:"约 13:25", pos:[39.95218,-75.16153], address:"13th Street Station, Market Street, Philadelphia PA", note:"L 线向东，在 13th Street 下车。11th Street 因施工关闭。车程含候车时间为估算。"},
  {name:"Reading Terminal Market", time:"13:25–14:20", pos:[39.95314,-75.15905], address:"Reading Terminal Market, 51 N 12th St, Philadelphia PA", note:"从 13th Street 出站后沿 Market St 向东，到 12th St 向北，约 0.3 英里。午餐、厕所。市场通常 8:00–18:00，摊位时间各异。", link:"https://readingterminalmarket.org/visit-us/"},
  {name:"Asianfresh 家和超市", time:"14:20–15:00", pos:[39.95445,-75.1558], address:"Asianfresh Food Market, 142 N 10th St, Philadelphia PA", note:"沿 Arch St 向东到 10th St，再向北，约 0.3 英里。官网列每日 8:00–20:00，购物自选。", link:"https://www.asianfreshfood.com/weekly-ad"},
  {name:"Race Street Pier", time:"15:35–16:00", pos:[39.95310,-75.13866], address:"Race Street Pier, Philadelphia PA", note:"沿 10th St 到 Race St，再向东走，经指定人行通道，约 1.2 英里。看河景，官网列 7:00–23:00。", link:"https://www.delawareriverwaterfront.com/where-to-go/race-street-pier"},
  {name:"RiverRink Winterfest · 滑冰", time:"约 16:20–17:45", pos:[39.9465,-75.1413], address:"Independence Blue Cross RiverRink Winterfest, 101 S Columbus Blvd, Philadelphia PA", note:"沿开放的河滨人行道向南，约 0.8 英里。周四场地通常 13:00–23:00。门票 $5，租鞋 $12。场次和余票需自行确认，施工可能绕行。", link:"https://www.delawareriverwaterfront.com/where-to-go/blue-cross-riverrink-winterfest/ice-skating-tickets"},
  {name:"Nan Zhou · 晚餐推荐", time:"18:30–20:00", pos:[39.95539,-75.15680], address:"Nan Zhou Hand Drawn Noodle House, 1022 Race St, Philadelphia PA", note:"经开放的人行出口回到市区，沿主要街道向西、向北到 Race St，约 1.4 英里。晚餐预算 $25 含税和小费，也可选下方其他餐厅。", link:"https://www.nanzhounoodle.com/"},
  {name:"13th Street 站 · 返程", time:"20:30", pos:[39.95218,-75.16153], address:"13th Street Station, Market Street, Philadelphia PA", note:"饭后可在唐人街主街短走约 0.3 英里，再沿 10th / 13th Street 和 Market St 到车站，约 0.4 英里。坐向西开往 69th Street Transit Center 的 L 线。"},
  {name:"34th Street 站 · 结束", time:"约 21:00", pos:[39.9559,-75.1915], address:"34th Street Station, Market Street, Philadelphia PA", note:"在 34th Street 下车结束。往返按单程 $2.90、共 $5.80 估算。出发前查看 SEPTA 公告。", link:"https://www.septa.org/alerts/"}
];
const options = [
  {type:"bar",name:"Bar-Ly Chinatown",pos:[39.95415,-75.15762],address:"101 N 11th St, Philadelphia PA",hours:"周一至周四 15:00–次日 1:00",price:"酒约 $7–16/杯，含税及约 20% 小费约 $9–21，估算",distance:"距 Nan Zhou 约 0.2–0.3 英里",note:"附近的精酿和鸡尾酒选择。饮酒须满 21 岁，带有效政府签发的带照片身份证件。",link:"https://www.bar-ly.com/drinks",source:"https://www.bar-ly.com/happy-hour"},
  {type:"bar",name:"Urban Village Brewing",pos:[39.96705,-75.13985],address:"1001 N 2nd St, Philadelphia PA",hours:"周日至周四酒吧 12:00–23:00，厨房至 22:00",price:"精酿约 $5–9/杯，含税及约 20% 小费约 $7–12，估算",distance:"距 Race Street Pier 约 1.2–1.6 英里，单程",note:"Northern Liberties，明显向北绕行。提供自酿啤酒，具体德式酒款需现场确认。留意额外时间与交通费。酒类须满 21 岁，带有效政府照片证件。",link:"https://www.urbanvillagebrewing.com/beer",source:"https://www.urbanvillagebrewing.com/contact"},
  {type:"food",name:"Sang Kee Peking Duck House",pos:[39.9564,-75.15417],address:"238 N 9th St, Philadelphia PA",hours:"通常每日 11:00–20:00，晚餐留意关门时间",price:"约 $25–30/人，含税和小费估算",distance:"距 Nan Zhou 约 0.2–0.3 英里",note:"烧鸭、叉烧和共享炒菜。若选这里，可替代主路线晚餐；建议 18:30 左右到。",link:"https://www.sangkeechinatown.com/",source:"https://restaurantguru.com/Sang-Kee-Peking-Duck-House-Philadelphia"},
  {type:"food",name:"Heng Feng 手拉面",pos:[39.95416,-75.15590],address:"123 N 10th St, Philadelphia PA",hours:"官网列约 10:30–22:00，具体以店方为准",price:"约 $20–25/人，含税和小费估算",distance:"距 Nan Zhou 约 0.1 英里",note:"手拉面、小笼包和小菜，可替代主路线晚餐。",link:"https://www.hengfengpa.com/",source:"https://restaurantguru.com/Shanghai-1-Philadelphia"},
  {type:"sweet",name:"Mango Mango Dessert",pos:[39.95464,-75.15663],address:"1013 Cherry St, Philadelphia PA",hours:"第三方列每日 12:00–23:00",price:"约 $11–15/份，税费另计，参考外卖菜单",distance:"距 Nan Zhou 约 0.1 英里",note:"芒果西米露、千层蛋糕等。作为饭后甜品另计预算。",link:"https://www.ubereats.com/store/mango-mango-dessert-philly-chinatown/6GRvJBRYQ4u77-bwps__MQ",source:"https://www.restaurantji.com/pa/philadelphia/mango-mango-dessert-/"}
];
const labels = {bar:"酒吧",food:"备选餐厅",sweet:"夜宵甜品"};
const ratings = {
  s6:[4.5,"https://restaurantguru.com/Nan-Zhou-Hand-Drawn-Noodle-House-Philadelphia"],
  o2:[4.4,"https://restaurantguru.com/Sang-Kee-Peking-Duck-House-Philadelphia"],
  o3:[4.3,"https://restaurantguru.com/Shanghai-1-Philadelphia"]
};
const all = stops.map((s,i)=>({...s,id:"s"+i,number:i+1,type:"main"})).concat(options.map((s,i)=>({...s,id:"o"+i})));
const markers = {};
let map, optionalLayers = {}, activeFilter = "all";
let visited = {};
try { visited = JSON.parse(localStorage.getItem("philly-walk-visited") || "{}") || {}; } catch (_) {}
function save(){try{localStorage.setItem("philly-walk-visited",JSON.stringify(visited));}catch(_){}}
function nav(s){return "https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(s.address)+"&travelmode=walking";}
function link(text,url){const a=document.createElement("a");a.textContent=text;a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a;}
function updateProgress(){
  document.getElementById("progress").textContent=stops.filter((_,i)=>visited["s"+i]).length+" / "+stops.length+" 去过";
}
function focusPlace(id, scrollMap){
  const s=all.find(x=>x.id===id);
  if(!s)return;
  document.querySelectorAll(".card.selected").forEach(x=>x.classList.remove("selected"));
  document.getElementById(id)?.classList.add("selected");
  if(map && markers[id]){
    if(s.type!=="main" && !map.hasLayer(optionalLayers[s.type])) setFilter(s.type);
    map.setView(s.pos,16,{animate:true});
    markers[id].openPopup();
  }
  if(scrollMap && window.innerWidth<850)document.querySelector(".map-panel").scrollIntoView({behavior:"smooth",block:"start"});
}
function renderCard(s){
  const card=document.createElement("article");
  card.id=s.id;card.className="card "+s.type+(visited[s.id]?" visited":"");
  const head=document.createElement("div");head.className="card-head";
  const number=document.createElement("span");number.className="number "+s.type;number.textContent=s.number||({bar:"酒",food:"餐",sweet:"甜"}[s.type]);
  const title=document.createElement("div");
  const time=document.createElement("div");time.className="time";time.textContent=s.time||labels[s.type];
  const h=document.createElement("h3");h.textContent=s.name;
  title.append(time,h);head.append(number,title);card.append(head);
  const p=document.createElement("p");p.textContent=s.note;card.append(p);
  if(s.hours){const info=document.createElement("p");info.textContent=s.hours+" · "+s.price+" · "+s.distance;card.append(info);}
  if(ratings[s.id]){
    const rating=document.createElement("p");
    rating.append(link("Google 评分 "+ratings[s.id][0]+"/5（第三方记录）",ratings[s.id][1]));
    card.append(rating);
  }
  const actions=document.createElement("div");actions.className="actions";
  const locate=document.createElement("button");locate.type="button";locate.className="primary";locate.textContent="地图定位";locate.onclick=()=>focusPlace(s.id,true);
  const go=link("Google Maps 导航",nav(s));go.className="button";
  actions.append(locate,go);
  if(s.link){const src=link("信息 / 菜单",s.link);actions.append(src);}
  if(s.source)actions.append(link("来源",s.source));
  const check=document.createElement("label");check.className="check";
  const input=document.createElement("input");input.type="checkbox";input.checked=!!visited[s.id];
  input.onchange=()=>{visited[s.id]=input.checked;save();card.classList.toggle("visited",input.checked);updateProgress();};
  check.append(input,document.createTextNode("去过了"));actions.append(check);
  card.append(actions);return card;
}
function setFilter(type){
  activeFilter=type;
  document.querySelectorAll("#filters button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.type===type)));
  document.querySelectorAll("#options .card").forEach(c=>{c.hidden=type!=="all"&&!c.classList.contains(type);});
  Object.keys(optionalLayers).forEach(k=>{
    if(type==="all"||type===k)optionalLayers[k].addTo(map);
    else map.removeLayer(optionalLayers[k]);
  });
}
stops.forEach((s,i)=>document.getElementById("stops").append(renderCard(all[i])));
options.forEach((s,i)=>document.getElementById("options").append(renderCard(all[stops.length+i])));
updateProgress();
if(typeof L==="undefined"){
  document.getElementById("map-error").hidden=false;
}else{
  map=L.map("map",{scrollWheelZoom:false}).setView([39.953,-75.158],13);
  let loaded=false;
  const tiles=L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
  tiles.on("tileload",()=>{loaded=true;document.getElementById("map-error").hidden=true;});
  tiles.on("tileerror",()=>{if(!loaded)document.getElementById("map-error").hidden=false;});
  ["bar","food","sweet"].forEach(k=>optionalLayers[k]=L.layerGroup().addTo(map));
  // Approximate street-following geometry. Transit is shown separately.
  const marketLine=[[39.9559,-75.1915],[39.9553,-75.1815],[39.9543,-75.172],[39.9532,-75.1615],[39.95218,-75.16153]];
  // Market Street station-to-station line is schematic and not a track survey.
  L.polyline([stops[0].pos,stops[1].pos],{color:"#1769aa",weight:4,dashArray:"7 9",opacity:.7}).addTo(map);
  const walk=[
    [stops[1].pos,[39.95218,-75.16153],[39.9524,-75.1595],stops[2].pos],
    [stops[2].pos,[39.9540,-75.1591],[39.9544,-75.1559],stops[3].pos],
    [stops[3].pos,[39.9553,-75.1559],[39.9537,-75.1412],stops[4].pos],
    [stops[4].pos,[39.9536,-75.1398],[39.9501,-75.1408],stops[5].pos],
    [stops[5].pos,[39.9482,-75.1423],[39.9488,-75.1578],[39.9552,-75.1569],stops[6].pos],
    [stops[6].pos,[39.9553,-75.1559],[39.9544,-75.1559],[39.9524,-75.1595],stops[7].pos]
  ];
  walk.forEach(points=>L.polyline(points,{color:"#1769aa",weight:4,opacity:.85}).addTo(map));
  stops.forEach((s,i)=>{
    if(i===7 || i===8)return;
    const kind="main";
    const icon=L.divIcon({className:"",html:'<span class="pin '+kind+'">'+(i===0?"1/9":i===1?"2/8":i+1)+'</span>',iconSize:[32,32],iconAnchor:[16,16]});
    const m=L.marker(s.pos,{icon}).addTo(map);markers["s"+i]=m;
    if(i===0)markers.s8=m;
    const popup=document.createElement("div");const strong=document.createElement("strong");strong.textContent=s.name;popup.append(strong);
    const p=document.createElement("p");p.textContent=s.note;popup.append(p,link("Google Maps 导航",nav(s)));
    m.bindPopup(popup);m.on("click",()=>{map.setView(s.pos,16);document.getElementById(s.id).scrollIntoView({behavior:"smooth",block:"nearest"});});
  });
  markers.s7=markers.s1;
  options.forEach((s,i)=>{
    const id="o"+i;
    const icon=L.divIcon({className:"",html:'<span class="pin '+s.type+'">'+({bar:"酒",food:"餐",sweet:"甜"}[s.type])+'</span>',iconSize:[32,32],iconAnchor:[16,16]});
    const m=L.marker(s.pos,{icon}).addTo(optionalLayers[s.type]);markers[id]=m;
    const popup=document.createElement("div");const b=document.createElement("strong");b.textContent=s.name;
    const p=document.createElement("p");p.textContent=s.hours+" · "+s.price;popup.append(b,p,link("Google Maps 导航",nav(s)));
    m.bindPopup(popup);m.on("click",()=>document.getElementById(id).scrollIntoView({behavior:"smooth",block:"nearest"}));
  });
  const bounds=L.latLngBounds(stops.map(s=>s.pos));
  document.getElementById("fit").onclick=()=>map.fitBounds(bounds,{paddingTopLeft:[55,40],paddingBottomRight:[28,30],maxZoom:14});
  map.fitBounds(bounds,{paddingTopLeft:[55,40],paddingBottomRight:[28,30],maxZoom:14});
  [["all","全部"],["bar","酒吧"],["food","餐厅"],["sweet","甜品"]].forEach(([k,label])=>{
    const b=document.createElement("button");b.type="button";b.dataset.type=k;b.textContent=label;b.setAttribute("aria-pressed",String(k==="all"));
    b.onclick=()=>{setFilter(k);if(k!=="all")map.fitBounds(L.latLngBounds(options.filter(s=>s.type===k).map(s=>s.pos).concat(stops.map(s=>s.pos))),{padding:[28,28],maxZoom:14});};
    document.getElementById("filters").append(b);
  });
}
