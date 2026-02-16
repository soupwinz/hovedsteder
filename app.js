/**********************
  Hovedsteder – 198 land, kontinenter, flagg, toppscore per kontinent
  - Norsk standard (vises)
  - Engelske/vanlige aliaser godtas
  - Aksenter/tegn ignoreres i svar (via normalize)
  - Tilbake, Pass, Hoppet over, Avslutt runde, Fullfør, Nullstill
  - Fasit alfabetisk etter land
**********************/

const FLAG_URL = (iso2) => `https://flagcdn.com/${iso2.toLowerCase()}.svg`;

// bump disse hvis du endrer datasett senere
const LS_STATE_PREFIX = "capquiz_state_v1_";
const LS_TOP_PREFIX   = "capquiz_top_v1_";

// ---------- Normalisering: snill på aksenter/tegn ----------
function normalize(s) {
  return String(s).toLowerCase().trim()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")      // fjern aksenter
    .replace(/[^a-z0-9]+/g, " ")                           // alt annet -> mellomrom
    .replace(/\s+/g, " ")
    .trim();
}

// ---------- Data: kontinenter -> [{country, iso2, capital, aliases[]}] ----------
const QUIZ = {
  EUROPA: {
    label: "Europa",
    items: [
      {country:"Albania", iso2:"AL", capital:"Tirana", aliases:[]},
      {country:"Andorra", iso2:"AD", capital:"Andorra la Vella", aliases:[]},
      {country:"Belarus", iso2:"BY", capital:"Minsk", aliases:[]},
      {country:"Belgia", iso2:"BE", capital:"Brussel", aliases:["Brussels"]},
      {country:"Bosnia-Hercegovina", iso2:"BA", capital:"Sarajevo", aliases:[]},
      {country:"Bulgaria", iso2:"BG", capital:"Sofia", aliases:[]},
      {country:"Danmark", iso2:"DK", capital:"København", aliases:["Copenhagen"]},
      {country:"Estland", iso2:"EE", capital:"Tallinn", aliases:[]},
      {country:"Finland", iso2:"FI", capital:"Helsingfors", aliases:["Helsinki"]}, // ønsket
      {country:"Frankrike", iso2:"FR", capital:"Paris", aliases:[]},
      {country:"Hellas", iso2:"GR", capital:"Athen", aliases:["Athens"]},
      {country:"Irland", iso2:"IE", capital:"Dublin", aliases:[]},
      {country:"Island", iso2:"IS", capital:"Reykjavík", aliases:["Reykjavik"]},
      {country:"Italia", iso2:"IT", capital:"Roma", aliases:["Rome"]},
      {country:"Kosovo", iso2:"XK", capital:"Pristina", aliases:["Prishtina"]},
      {country:"Kroatia", iso2:"HR", capital:"Zagreb", aliases:[]},
      {country:"Latvia", iso2:"LV", capital:"Riga", aliases:[]},
      {country:"Liechtenstein", iso2:"LI", capital:"Vaduz", aliases:[]},
      {country:"Litauen", iso2:"LT", capital:"Vilnius", aliases:[]},
      {country:"Luxembourg", iso2:"LU", capital:"Luxembourg", aliases:[]},
      {country:"Malta", iso2:"MT", capital:"Valletta", aliases:[]},
      {country:"Moldova", iso2:"MD", capital:"Chișinău", aliases:["Chisinau"]},
      {country:"Monaco", iso2:"MC", capital:"Monaco", aliases:[]},
      {country:"Montenegro", iso2:"ME", capital:"Podgorica", aliases:[]},
      {country:"Nederland", iso2:"NL", capital:"Amsterdam", aliases:[]},
      {country:"Nord-Makedonia", iso2:"MK", capital:"Skopje", aliases:[]},
      {country:"Norge", iso2:"NO", capital:"Oslo", aliases:[]},
      {country:"Polen", iso2:"PL", capital:"Warszawa", aliases:["Warsaw"]},
      {country:"Portugal", iso2:"PT", capital:"Lisboa", aliases:["Lisbon"]},
      {country:"Romania", iso2:"RO", capital:"București", aliases:["Bucharest"]},
      {country:"Russland", iso2:"RU", capital:"Moskva", aliases:["Moscow"]},
      {country:"San Marino", iso2:"SM", capital:"San Marino", aliases:[]},
      {country:"Serbia", iso2:"RS", capital:"Beograd", aliases:["Belgrade"]},
      {country:"Slovakia", iso2:"SK", capital:"Bratislava", aliases:[]},
      {country:"Slovenia", iso2:"SI", capital:"Ljubljana", aliases:[]},
      {country:"Spania", iso2:"ES", capital:"Madrid", aliases:[]},
      {country:"Storbritannia", iso2:"GB", capital:"London", aliases:[]},
      {country:"Sveits", iso2:"CH", capital:"Bern", aliases:[]},
      {country:"Sverige", iso2:"SE", capital:"Stockholm", aliases:[]},
      {country:"Tsjekkia", iso2:"CZ", capital:"Praha", aliases:["Prague"]},
      {country:"Tyskland", iso2:"DE", capital:"Berlin", aliases:[]},
      {country:"Ukraina", iso2:"UA", capital:"Kyiv", aliases:["Kiev"]},
      {country:"Ungarn", iso2:"HU", capital:"Budapest", aliases:[]},
      {country:"Vatikanstaten", iso2:"VA", capital:"Vatikanstaten", aliases:["Vatican City"]},
      {country:"Østerrike", iso2:"AT", capital:"Wien", aliases:["Vienna"]},
      {country:"Kypros", iso2:"CY", capital:"Nikosia", aliases:["Nicosia"]}
    ]
  },

  ASIA: {
    label: "Asia",
    items: [
      {country:"Afghanistan", iso2:"AF", capital:"Kabul", aliases:[]},
      {country:"Armenia", iso2:"AM", capital:"Jerevan", aliases:["Yerevan"]},
      {country:"Aserbajdsjan", iso2:"AZ", capital:"Baku", aliases:[]},
      {country:"Bahrain", iso2:"BH", capital:"Manama", aliases:[]},
      {country:"Bangladesh", iso2:"BD", capital:"Dhaka", aliases:["Dacca"]},
      {country:"Bhutan", iso2:"BT", capital:"Thimphu", aliases:[]},
      {country:"Brunei", iso2:"BN", capital:"Bandar Seri Begawan", aliases:[]},
      {country:"De forente arabiske emirater", iso2:"AE", capital:"Abu Dhabi", aliases:["Abu Dhabi"]},
      {country:"Filippinene", iso2:"PH", capital:"Manila", aliases:[]},
      {country:"Georgia", iso2:"GE", capital:"Tbilisi", aliases:["Tiflis"]},
      {country:"India", iso2:"IN", capital:"New Delhi", aliases:["Delhi"]},
      {country:"Indonesia", iso2:"ID", capital:"Jakarta", aliases:[]},
      {country:"Irak", iso2:"IQ", capital:"Bagdad", aliases:["Baghdad"]},
      {country:"Iran", iso2:"IR", capital:"Teheran", aliases:["Tehran"]},
      {country:"Israel", iso2:"IL", capital:"Jerusalem", aliases:["Jerusalem"]},
      {country:"Japan", iso2:"JP", capital:"Tokyo", aliases:[]},
      {country:"Jordan", iso2:"JO", capital:"Amman", aliases:[]},
      {country:"Kambodsja", iso2:"KH", capital:"Phnom Penh", aliases:[]},
      {country:"Kasakhstan", iso2:"KZ", capital:"Astana", aliases:["Nur-Sultan","Nursultan"]},
      {country:"Kina", iso2:"CN", capital:"Beijing", aliases:["Peking"]},
      {country:"Kirgisistan", iso2:"KG", capital:"Bisjkek", aliases:["Bishkek"]},
      {country:"Kuwait", iso2:"KW", capital:"Kuwait", aliases:["Kuwait City"]},
      {country:"Laos", iso2:"LA", capital:"Vientiane", aliases:[]},
      {country:"Libanon", iso2:"LB", capital:"Beirut", aliases:[]},
      {country:"Malaysia", iso2:"MY", capital:"Kuala Lumpur", aliases:[]},
      {country:"Maldivene", iso2:"MV", capital:"Malé", aliases:["Male"]},
      {country:"Mongolia", iso2:"MN", capital:"Ulaanbaatar", aliases:["Ulan Bator","Ulanbaatar"]},
      {country:"Myanmar", iso2:"MM", capital:"Naypyidaw", aliases:["Nay Pyi Taw"]},
      {country:"Nepal", iso2:"NP", capital:"Kathmandu", aliases:["Katmandu"]},
      {country:"Nord-Korea", iso2:"KP", capital:"Pyongyang", aliases:[]},
      {country:"Oman", iso2:"OM", capital:"Muskat", aliases:["Muscat"]},
      {country:"Pakistan", iso2:"PK", capital:"Islamabad", aliases:[]},
      {country:"Palestina", iso2:"PS", capital:"Øst-Jerusalem", aliases:["East Jerusalem","Jerusalem"]},
      {country:"Qatar", iso2:"QA", capital:"Doha", aliases:[]},
      {country:"Saudi-Arabia", iso2:"SA", capital:"Riyadh", aliases:["Riyad"]},
      {country:"Singapore", iso2:"SG", capital:"Singapore", aliases:[]},
      {country:"Sri Lanka", iso2:"LK", capital:"Sri Jayawardenepura Kotte", aliases:["Sri Jayawardenapura Kotte"]},
      {country:"Sør-Korea", iso2:"KR", capital:"Seoul", aliases:[]},
      {country:"Syria", iso2:"SY", capital:"Damaskus", aliases:["Damascus"]},
      {country:"Tadsjikistan", iso2:"TJ", capital:"Dusjanbe", aliases:["Dushanbe"]},
      {country:"Thailand", iso2:"TH", capital:"Bangkok", aliases:[]},
      {country:"Timor-Leste", iso2:"TL", capital:"Dili", aliases:[]},
      {country:"Turkmenistan", iso2:"TM", capital:"Asjgabat", aliases:["Ashgabat"]},
      {country:"Tyrkia", iso2:"TR", capital:"Ankara", aliases:[]},
      {country:"Usbekistan", iso2:"UZ", capital:"Tasjkent", aliases:["Tashkent"]},
      {country:"Vietnam", iso2:"VN", capital:"Hanoi", aliases:[]},
      {country:"Yemen", iso2:"YE", capital:"Sana", aliases:["Sanaa"]},
      {country:"Taiwan", iso2:"TW", capital:"Taipei", aliases:["Taipeh"]}
    ]
  },

  AFRIKA: {
    label: "Afrika",
    items: [
      {country:"Algerie", iso2:"DZ", capital:"Alger", aliases:["Algiers"]},
      {country:"Angola", iso2:"AO", capital:"Luanda", aliases:[]},
      {country:"Benin", iso2:"BJ", capital:"Porto-Novo", aliases:[]},
      {country:"Botswana", iso2:"BW", capital:"Gaborone", aliases:[]},
      {country:"Burkina Faso", iso2:"BF", capital:"Ouagadougou", aliases:[]},
      {country:"Burundi", iso2:"BI", capital:"Gitega", aliases:["Bujumbura"]},
      {country:"Den sentralafrikanske republikk", iso2:"CF", capital:"Bangui", aliases:[]},
      {country:"Den demokratiske republikken Kongo", iso2:"CD", capital:"Kinshasa", aliases:[]},
      {country:"Djibouti", iso2:"DJ", capital:"Djibouti", aliases:[]},
      {country:"Egypt", iso2:"EG", capital:"Kairo", aliases:["Cairo"]},
      {country:"Ekvatorial-Guinea", iso2:"GQ", capital:"Malabo", aliases:[]},
      {country:"Elfenbenskysten", iso2:"CI", capital:"Yamoussoukro", aliases:[]},
      {country:"Eritrea", iso2:"ER", capital:"Asmara", aliases:[]},
      {country:"Eswatini", iso2:"SZ", capital:"Mbabane", aliases:[]},
      {country:"Etiopia", iso2:"ET", capital:"Addis Abeba", aliases:["Addis Ababa"]},
      {country:"Gabon", iso2:"GA", capital:"Libreville", aliases:[]},
      {country:"Gambia", iso2:"GM", capital:"Banjul", aliases:[]},
      {country:"Ghana", iso2:"GH", capital:"Accra", aliases:[]},
      {country:"Guinea", iso2:"GN", capital:"Conakry", aliases:[]},
      {country:"Guinea-Bissau", iso2:"GW", capital:"Bissau", aliases:[]},
      {country:"Kamerun", iso2:"CM", capital:"Yaoundé", aliases:["Yaounde"]},
      {country:"Kapp Verde", iso2:"CV", capital:"Praia", aliases:[]},
      {country:"Kenya", iso2:"KE", capital:"Nairobi", aliases:[]},
      {country:"Komorene", iso2:"KM", capital:"Moroni", aliases:[]},
      {country:"Kongo", iso2:"CG", capital:"Brazzaville", aliases:[]},
      {country:"Lesotho", iso2:"LS", capital:"Maseru", aliases:[]},
      {country:"Liberia", iso2:"LR", capital:"Monrovia", aliases:[]},
      {country:"Libya", iso2:"LY", capital:"Tripoli", aliases:[]},
      {country:"Madagaskar", iso2:"MG", capital:"Antananarivo", aliases:["Tananarive"]},
      {country:"Malawi", iso2:"MW", capital:"Lilongwe", aliases:[]},
      {country:"Mali", iso2:"ML", capital:"Bamako", aliases:[]},
      {country:"Marokko", iso2:"MA", capital:"Rabat", aliases:[]},
      {country:"Mauritania", iso2:"MR", capital:"Nouakchott", aliases:[]},
      {country:"Mauritius", iso2:"MU", capital:"Port Louis", aliases:[]},
      {country:"Mosambik", iso2:"MZ", capital:"Maputo", aliases:[]},
      {country:"Namibia", iso2:"NA", capital:"Windhoek", aliases:[]},
      {country:"Niger", iso2:"NE", capital:"Niamey", aliases:[]},
      {country:"Nigeria", iso2:"NG", capital:"Abuja", aliases:[]},
      {country:"Rwanda", iso2:"RW", capital:"Kigali", aliases:[]},
      {country:"São Tomé og Príncipe", iso2:"ST", capital:"São Tomé", aliases:["Sao Tome"]},
      {country:"Senegal", iso2:"SN", capital:"Dakar", aliases:[]},
      {country:"Seychellene", iso2:"SC", capital:"Victoria", aliases:[]},
      {country:"Sierra Leone", iso2:"SL", capital:"Freetown", aliases:[]},
      {country:"Somalia", iso2:"SO", capital:"Mogadishu", aliases:[]},
      {country:"Sudan", iso2:"SD", capital:"Khartoum", aliases:["Khartum"]},
      {country:"Sør-Afrika", iso2:"ZA", capital:"Pretoria", aliases:["Cape Town","Bloemfontein"]},
      {country:"Sør-Sudan", iso2:"SS", capital:"Juba", aliases:[]},
      {country:"Tanzania", iso2:"TZ", capital:"Dodoma", aliases:["Dar es Salaam","Dar-es-Salaam"]},
      {country:"Togo", iso2:"TG", capital:"Lomé", aliases:["Lome"]},
      {country:"Tsjad", iso2:"TD", capital:"N'Djamena", aliases:["NDjamena","N Djamena"]},
      {country:"Tunisia", iso2:"TN", capital:"Tunis", aliases:[]},
      {country:"Uganda", iso2:"UG", capital:"Kampala", aliases:[]},
      {country:"Vest-Sahara", iso2:"EH", capital:"El Aaiún", aliases:["El Aaiun","Laayoune","El Ayoun"]},
      {country:"Zambia", iso2:"ZM", capital:"Lusaka", aliases:[]},
      {country:"Zimbabwe", iso2:"ZW", capital:"Harare", aliases:[]}
    ]
  },

  AMERIKA: {
    label: "Amerika",
    items: [
      {country:"Antigua og Barbuda", iso2:"AG", capital:"Saint John's", aliases:["St Johns","Saint Johns"]},
      {country:"Argentina", iso2:"AR", capital:"Buenos Aires", aliases:[]},
      {country:"Bahamas", iso2:"BS", capital:"Nassau", aliases:[]},
      {country:"Barbados", iso2:"BB", capital:"Bridgetown", aliases:[]},
      {country:"Belize", iso2:"BZ", capital:"Belmopan", aliases:[]},
      {country:"Bolivia", iso2:"BO", capital:"La Paz", aliases:["Sucre"]},
      {country:"Brasil", iso2:"BR", capital:"Brasília", aliases:["Brasilia"]},
      {country:"Canada", iso2:"CA", capital:"Ottawa", aliases:[]},
      {country:"Chile", iso2:"CL", capital:"Santiago", aliases:[]},
      {country:"Colombia", iso2:"CO", capital:"Bogotá", aliases:["Bogota"]},
      {country:"Costa Rica", iso2:"CR", capital:"San José", aliases:["San Jose"]},
      {country:"Cuba", iso2:"CU", capital:"Havanna", aliases:["Havana"]},
      {country:"Den dominikanske republikk", iso2:"DO", capital:"Santo Domingo", aliases:[]},
      {country:"Dominica", iso2:"DM", capital:"Roseau", aliases:[]},
      {country:"Ecuador", iso2:"EC", capital:"Quito", aliases:[]},
      {country:"El Salvador", iso2:"SV", capital:"San Salvador", aliases:[]},
      {country:"Grenada", iso2:"GD", capital:"Saint George's", aliases:["St George's","Saint Georges","St Georges"]},
      {country:"Guatemala", iso2:"GT", capital:"Guatemala by", aliases:["Guatemala City"]},
      {country:"Guyana", iso2:"GY", capital:"Georgetown", aliases:[]},
      {country:"Haiti", iso2:"HT", capital:"Port-au-Prince", aliases:["Port au Prince"]},
      {country:"Honduras", iso2:"HN", capital:"Tegucigalpa", aliases:[]},
      {country:"Jamaica", iso2:"JM", capital:"Kingston", aliases:[]},
      {country:"Mexico", iso2:"MX", capital:"Mexico by", aliases:["Mexico City"]},
      {country:"Nicaragua", iso2:"NI", capital:"Managua", aliases:[]},
      {country:"Panama", iso2:"PA", capital:"Panama by", aliases:["Panama City"]},
      {country:"Paraguay", iso2:"PY", capital:"Asunción", aliases:["Asuncion"]},
      {country:"Peru", iso2:"PE", capital:"Lima", aliases:[]},
      {country:"Saint Kitts og Nevis", iso2:"KN", capital:"Basseterre", aliases:[]},
      {country:"Saint Lucia", iso2:"LC", capital:"Castries", aliases:[]},
      {country:"Saint Vincent og Grenadinene", iso2:"VC", capital:"Kingstown", aliases:[]},
      {country:"Surinam", iso2:"SR", capital:"Paramaribo", aliases:[]},
      {country:"Trinidad og Tobago", iso2:"TT", capital:"Port of Spain", aliases:[]},
      {country:"Uruguay", iso2:"UY", capital:"Montevideo", aliases:[]},
      {country:"USA", iso2:"US", capital:"Washington, D.C.", aliases:["Washington DC","Washington D C","Washington"]},
      {country:"Venezuela", iso2:"VE", capital:"Caracas", aliases:[]}
    ]
  },

  OSEANIA: {
    label: "Oseania",
    items: [
      {country:"Australia", iso2:"AU", capital:"Canberra", aliases:[]},
      {country:"Fiji", iso2:"FJ", capital:"Suva", aliases:[]},
      {country:"Kiribati", iso2:"KI", capital:"Tarawa", aliases:["South Tarawa"]},
      {country:"Marshalløyene", iso2:"MH", capital:"Majuro", aliases:[]},
      {country:"Mikronesia", iso2:"FM", capital:"Palikir", aliases:[]},
      {country:"Nauru", iso2:"NR", capital:"Yaren", aliases:[]},
      {country:"New Zealand", iso2:"NZ", capital:"Wellington", aliases:[]},
      {country:"Palau", iso2:"PW", capital:"Ngerulmud", aliases:[]},
      {country:"Papua Ny-Guinea", iso2:"PG", capital:"Port Moresby", aliases:[]},
      {country:"Salomonøyene", iso2:"SB", capital:"Honiara", aliases:[]},
      {country:"Samoa", iso2:"WS", capital:"Apia", aliases:[]},
      {country:"Tonga", iso2:"TO", capital:"Nukuʻalofa", aliases:["Nukualofa","Nuku alofa"]},
      {country:"Tuvalu", iso2:"TV", capital:"Funafuti", aliases:[]},
      {country:"Vanuatu", iso2:"VU", capital:"Port Vila", aliases:[]}
    ]
  }
};

// bygg "ALLE"
QUIZ.ALLE = {
  label: "Alle",
  items: [
    ...QUIZ.EUROPA.items,
    ...QUIZ.ASIA.items,
    ...QUIZ.AFRIKA.items,
    ...QUIZ.AMERIKA.items,
    ...QUIZ.OSEANIA.items
  ]
};

// ---------- UI elements ----------
const homeScreen = document.getElementById("homeScreen");
const gameScreen = document.getElementById("gameScreen");
const resultScreen = document.getElementById("resultScreen");

const continentGrid = document.getElementById("continentGrid");

const progressText = document.getElementById("progressText");
const correctText  = document.getElementById("correctText");
const modeBadge    = document.getElementById("modeBadge");
const skippedInfo  = document.getElementById("skippedInfo");
const contextLine  = document.getElementById("contextLine");

const flagImg = document.getElementById("flagImg");
const countryName = document.getElementById("countryName");
const answerInput = document.getElementById("answerInput");
const feedback = document.getElementById("feedback");

const backBtn = document.getElementById("backBtn");
const passBtn = document.getElementById("passBtn");
const goSkippedBtn = document.getElementById("goSkippedBtn");
const exitRoundBtn = document.getElementById("exitRoundBtn");
const finishBtn = document.getElementById("finishBtn");
const resetBtnGame = document.getElementById("resetBtnGame");
const backHomeBtn = document.getElementById("backHomeBtn");

const resultTitle = document.getElementById("resultTitle");
const scoreLine = document.getElementById("scoreLine");
const remainLine = document.getElementById("remainLine");
const topScores = document.getElementById("topScores");
const topScope = document.getElementById("topScope");
const showAnswerKeyBtn = document.getElementById("showAnswerKeyBtn");
const answerKey = document.getElementById("answerKey");
const continueBtn = document.getElementById("continueBtn");
const backToHomeBtn = document.getElementById("backToHomeBtn");

// ---------- State ----------
let scopeKey = null;     // "EUROPA" | ...
let game = null;         // current game state
let answerIndex = null;  // Map normalizedCapital -> set of acceptable normalized answers per item

function lsStateKey(k){ return LS_STATE_PREFIX + k; }
function lsTopKey(k){ return LS_TOP_PREFIX + k; }

// ---------- Top score ----------
function loadTop(k){
  try{
    const raw = localStorage.getItem(lsTopKey(k));
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  }catch{ return []; }
}

function saveTop(k, arr){
  localStorage.setItem(lsTopKey(k), JSON.stringify(arr));
}

function addTop(k, score, total){
  const arr = loadTop(k);
  arr.push({score, total, at: Date.now()});
  arr.sort((a,b)=> (b.score-a.score) || (b.at-a.at));
  const top10 = arr.slice(0,10);
  saveTop(k, top10);
  return top10;
}

function renderTop(arr){
  topScores.innerHTML = "";
  if(!arr.length){
    topScores.textContent = "Ingen toppscore ennå.";
    return;
  }
  arr.forEach((r,i)=>{
    const row = document.createElement("div");
    row.className = "topRow";
    const left = document.createElement("div");
    left.textContent = `#${i+1}  ${r.score}/${r.total}`;
    const right = document.createElement("div");
    right.className = "mini muted";
    right.textContent = new Date(r.at).toLocaleDateString("no-NO");
    row.appendChild(left);
    row.appendChild(right);
    topScores.appendChild(row);
  });
}

// ---------- Build continent cards ----------
function bestScoreText(k){
  const tops = loadTop(k);
  if(!tops.length) return "Beste: –";
  return `Beste: ${tops[0].score}/${tops[0].total}`;
}

function stateProgressText(k){
  const s = loadState(k);
  if(!s) return "Fremdrift: –";
  const total = s.total || QUIZ[k].items.length;
  const seen = Math.min(s.deckPos || 0, total);
  return `Fremdrift: ${seen}/${total}`;
}

function buildHome(){
  continentGrid.innerHTML = "";

  const order = ["EUROPA","ASIA","AFRIKA","AMERIKA","OSEANIA","ALLE"];
  for(const k of order){
    const meta = QUIZ[k];
    const tile = document.createElement("div");
    tile.className = "tile";

    const top = document.createElement("div");
    top.className = "tileTop";

    const title = document.createElement("div");
    title.className = "tileTitle";
    title.textContent = `${meta.label} (${meta.items.length})`;

    const right = document.createElement("div");
    right.className = "mini muted";
    right.textContent = bestScoreText(k);

    top.appendChild(title);
    top.appendChild(right);

    const metaLine = document.createElement("div");
    metaLine.className = "tileMeta";
    metaLine.textContent = stateProgressText(k);

    const btnRow = document.createElement("div");
    btnRow.className = "tileBtnRow";

    const btn = document.createElement("button");
    btn.textContent = "Start";
    btn.addEventListener("click", ()=> startScope(k));
    btnRow.appendChild(btn);

    const resetBtn = document.createElement("button");
    resetBtn.className = "secondary";
    resetBtn.textContent = "Nullstill";
    resetBtn.addEventListener("click", ()=> resetScope(k));
    btnRow.appendChild(resetBtn);

    tile.appendChild(top);
    tile.appendChild(metaLine);
    tile.appendChild(btnRow);

    continentGrid.appendChild(tile);
  }
}

// ---------- Answer acceptance per item ----------
function acceptableSet(item){
  const set = new Set();
  set.add(normalize(item.capital));
  for(const a of (item.aliases || [])) set.add(normalize(a));
  return set;
}

function buildAcceptIndex(items){
  // returns Map country -> Set acceptableNormalized
  const idx = new Map();
  for(const it of items) idx.set(it.country, acceptableSet(it));
  return idx;
}

// ---------- Game persistence ----------
function saveState(k){
  localStorage.setItem(lsStateKey(k), JSON.stringify(game));
}

function loadState(k){
  try{
    const raw = localStorage.getItem(lsStateKey(k));
    if(!raw) return null;
    const s = JSON.parse(raw);
    if(!s || !Array.isArray(s.deck)) return null;
    s.correct = Array.isArray(s.correct) ? s.correct : [];
    s.skipped = Array.isArray(s.skipped) ? s.skipped : [];
    s.history = Array.isArray(s.history) ? s.history : [];
    s.mode = (s.mode === "skipped") ? "skipped" : "round";
    return s;
  }catch{ return null; }
}

// ---------- Game engine ----------
function shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

function freshGame(items){
  const deck = shuffle(items.map(it=>it.country));
  return {
    scopeKey,
    total: items.length,
    deck,
    deckPos: 0,
    mode: "round", // "round" | "skipped"
    current: null,
    correct: [],
    skipped: [],
    history: [],
    createdAt: Date.now()
  };
}

function pushHistory(){
  game.history.push({
    deckPos: game.deckPos,
    mode: game.mode,
    current: game.current,
    skipped: game.skipped.slice(),
    correct: game.correct.slice()
  });
  if(game.history.length>900) game.history.shift();
}

function nextFromDeck(){
  while(game.deckPos < game.deck.length){
    const c = game.deck[game.deckPos];
    game.deckPos += 1;
    if(!game.correct.includes(c)) return c;
  }
  return null;
}

function nextFromSkipped(){
  let guard = 0;
  while(game.skipped.length>0 && guard < game.skipped.length+2){
    const c = game.skipped.shift();
    guard++;
    if(!game.correct.includes(c)){
      game.skipped.push(c);
      return c;
    }
  }
  return null;
}

function isAllDone(){
  const roundDone = game.deckPos >= game.deck.length;
  const noSkipped = game.skipped.length === 0;
  return roundDone && noSkipped && game.current === null;
}

function setFeedback(msg, ok){
  feedback.textContent = msg || "";
  feedback.className = "feedback " + (msg ? (ok ? "ok" : "bad") : "");
}

function updateUI(){
  const total = game.total;
  const seen = Math.min(game.deckPos, total);
  progressText.textContent = `${seen}/${total}`;
  correctText.textContent = `Godkjent: ${game.correct.length}`;
  skippedInfo.textContent = `Hoppet over: ${game.skipped.length}`;
  modeBadge.textContent = (game.mode==="round") ? "Runde" : "Hoppet over";
  contextLine.textContent = `${QUIZ[scopeKey].label} • ${total} land`;

  goSkippedBtn.hidden = (game.skipped.length===0);
  backBtn.disabled = (game.history.length===0);

  const done = isAllDone();
  finishBtn.hidden = !done;
  exitRoundBtn.hidden = done;
}

function findItem(country){
  return QUIZ[scopeKey].items.find(it=>it.country===country) || null;
}

function showCurrent(){
  updateUI();

  if(!game.current){
    flagImg.src = "";
    countryName.textContent = "";
    answerInput.disabled = true;
    passBtn.disabled = true;

    if(isAllDone()) setFeedback("Ferdig! Trykk Fullfør.", true);
    else setFeedback("Ingen flere her. Trykk Avslutt runde eller Hoppet over.", true);
    return;
  }

  const it = findItem(game.current);
  if(!it){
    setFeedback("Fant ikke data for dette landet. Hopper videre.", false);
    setTimeout(()=> moveNext(), 200);
    return;
  }

  flagImg.src = FLAG_URL(it.iso2);
  countryName.textContent = it.country;
  answerInput.disabled = false;
  passBtn.disabled = false;
  answerInput.value = "";
  answerInput.focus();
}

function moveNext(){
  pushHistory();

  if(game.mode==="round"){
    game.current = nextFromDeck();
    if(!game.current) game.current = null;
  }else{
    game.current = nextFromSkipped();
    if(!game.current) game.current = null;
  }

  saveState(scopeKey);
  setFeedback("", true);
  showCurrent();
}

function goBack(){
  if(game.history.length===0) return;
  const prev = game.history.pop();
  game.deckPos = prev.deckPos;
  game.mode = prev.mode;
  game.current = prev.current;
  game.skipped = prev.skipped;
  game.correct = prev.correct;

  saveState(scopeKey);
  setFeedback("", true);
  showCurrent();
}

function pass(){
  if(!game.current) return;

  if(!game.correct.includes(game.current) && !game.skipped.includes(game.current)){
    game.skipped.push(game.current);
  }

  saveState(scopeKey);
  setFeedback("", true);
  moveNext();
}

function goSkipped(){
  if(game.skipped.length===0) return;
  pushHistory();
  game.mode = "skipped";
  game.current = nextFromSkipped();
  saveState(scopeKey);
  setFeedback("Hoppet over", true);
  showCurrent();
}

function submit(){
  if(!game.current) return;
  const raw = answerInput.value;
  const ans = normalize(raw);
  if(!ans) return;

  const acceptable = answerIndex.get(game.current);
  if(acceptable && acceptable.has(ans)){
    if(!game.correct.includes(game.current)) game.correct.push(game.current);
    game.skipped = game.skipped.filter(x=>x!==game.current);

    saveState(scopeKey);
    setFeedback("Godkjent ✅", true);

    setTimeout(()=> moveNext(), 250);
    return;
  }

  setFeedback("Ikke riktig. Prøv igjen, eller trykk Pass.", false);
}

// ---------- Result / fasit ----------
function missedAlphabetical(){
  const correctSet = new Set(game.correct);
  return QUIZ[scopeKey].items
    .filter(it => !correctSet.has(it.country))
    .slice()
    .sort((a,b)=> a.country.localeCompare(b.country, "no"));
}

function renderAnswerKey(){
  answerKey.innerHTML = "";
  const missed = missedAlphabetical();

  if(missed.length===0){
    answerKey.hidden = false;
    answerKey.textContent = "Du klarte alle! 🎉";
    return;
  }

  for(const it of missed){
    const card = document.createElement("div");
    card.className = "answerCard";

    const img = document.createElement("img");
    img.src = FLAG_URL(it.iso2);
    img.alt = `Flagg: ${it.country}`;

    const t = document.createElement("div");
    t.className = "answerTitle";
    t.textContent = it.country;

    const s = document.createElement("div");
    s.className = "answerSub";
    s.textContent = it.capital;

    card.appendChild(img);
    card.appendChild(t);
    card.appendChild(s);
    answerKey.appendChild(card);
  }

  answerKey.hidden = false;
}

function showResult(){
  answerKey.hidden = true;
  answerKey.innerHTML = "";

  const score = game.correct.length;
  const total = game.total;

  const top10 = addTop(scopeKey, score, total);
  renderTop(top10);

  resultTitle.textContent = `Resultat – ${QUIZ[scopeKey].label}`;
  topScope.textContent = `Kategori: ${QUIZ[scopeKey].label}`;

  scoreLine.textContent = `Du fikk ${score} av ${total} riktig.`;

  const remaining = Math.max(0, total - score);
  remainLine.textContent = isAllDone()
    ? "Alt er godkjent!"
    : `Du har fortsatt ${remaining} igjen (inkl. hoppet over). Trykk Fortsett for å fortsette.`;

  homeScreen.hidden = true;
  gameScreen.hidden = true;
  resultScreen.hidden = false;
}

function exitRound(){
  showResult();
}

function finish(){
  showResult();
}

function continueGame(){
  resultScreen.hidden = true;
  homeScreen.hidden = true;
  gameScreen.hidden = false;

  if(!game.current){
    if(game.skipped.length>0){
      game.mode = "skipped";
      game.current = nextFromSkipped();
    }else{
      game.mode = "round";
      game.current = nextFromDeck();
    }
    saveState(scopeKey);
  }

  setFeedback("", true);
  showCurrent();
}

// ---------- Home / start / reset ----------
function startScope(k){
  scopeKey = k;
  answerIndex = buildAcceptIndex(QUIZ[scopeKey].items);

  // last eller ny
  const saved = loadState(scopeKey);
  if(saved){
    game = saved;
  }else{
    game = freshGame(QUIZ[scopeKey].items);
    game.current = nextFromDeck();
    saveState(scopeKey);
  }

  homeScreen.hidden = true;
  resultScreen.hidden = true;
  gameScreen.hidden = false;

  if(!game.current){
    if(game.skipped.length>0){
      game.mode = "skipped";
      game.current = nextFromSkipped();
    }else{
      game.mode = "round";
      game.current = nextFromDeck();
    }
    saveState(scopeKey);
  }

  setFeedback("", true);
  showCurrent();
}

function resetScope(k){
  const ok = confirm(`Nullstille fremdrift for ${QUIZ[k].label}?`);
  if(!ok) return;
  localStorage.removeItem(lsStateKey(k));
  buildHome();
}

function resetAllGame(){
  if(!scopeKey) return;
  const ok = confirm("Nullstille alt for denne kategorien? (Fremdrift slettes)");
  if(!ok) return;
  localStorage.removeItem(lsStateKey(scopeKey));
  game = null;
  scopeKey = null;
  answerIndex = null;

  gameScreen.hidden = true;
  resultScreen.hidden = true;
  homeScreen.hidden = false;

  buildHome();
}

function backHome(){
  // gå tilbake uten å slette fremdrift
  gameScreen.hidden = true;
  resultScreen.hidden = true;
  homeScreen.hidden = false;
  buildHome();
}

// ---------- Build accept index ----------
function buildAcceptIndex(items){
  const idx = new Map();
  for(const it of items){
    const set = new Set();
    set.add(normalize(it.capital));
    for(const a of (it.aliases || [])) set.add(normalize(a));
    idx.set(it.country, set);
  }
  return idx;
}

// ---------- Events ----------
answerInput.addEventListener("keydown", (e)=>{
  if(e.key==="Enter") submit();
});

backBtn.addEventListener("click", goBack);
passBtn.addEventListener("click", pass);
goSkippedBtn.addEventListener("click", goSkipped);

exitRoundBtn.addEventListener("click", exitRound);
finishBtn.addEventListener("click", finish);

resetBtnGame.addEventListener("click", resetAllGame);
backHomeBtn.addEventListener("click", backHome);

showAnswerKeyBtn.addEventListener("click", ()=>{
  if(!answerKey.hidden){
    answerKey.hidden = true;
    return;
  }
  renderAnswerKey();
  answerKey.scrollIntoView({behavior:"smooth", block:"start"});
});

continueBtn.addEventListener("click", continueGame);
backToHomeBtn.addEventListener("click", backHome);

// ---------- Init ----------
(function init(){
  homeScreen.hidden = false;
  gameScreen.hidden = true;
  resultScreen.hidden = true;
  buildHome();
})();