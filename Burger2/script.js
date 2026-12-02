
skinmenu = document.getElementById("skinmenu")
showskinmenu = document.getElementById("skintoggle")

function toggleGift() {
    const menu = document.getElementById("giftmenu");
    menu.style.display = menu.style.display === "block" ? "none" : "block";
    document.getElementById("giftMsg").textContent = "";
}

var burgers = document.getElementById("burgers");
burgers.innerHTML = "hehee"
var zmoney = Number(localStorage.getItem("zmoney")) || 0;
var clickpower = 1
var bps = 0
var burgercontainer = document.getElementById("burgerspace")
var purchase = new Audio("purchase.wav");
var cancel = new Audio("cancel.wav");
var click = new Audio("clicksound1.mp3");
let name;
let saving
const suffixes = ["", "K", "M", "B", "T", "Qa", "Qi"];
const ctx = new AudioContext();
let clickBuffer;
game = document.getElementById("game")
let form = document.getElementById("form")
let lastClick = 0;
const clickTarget = document.getElementById("burger");
clickTarget.addEventListener('click', (event) => {
  if (!event.isTrusted) return;
  const now = performance.now();
  if (now - lastClick < 75) return;
  lastClick = now;
  addburger(event.offsetX, event.offsetY + 40);
});
document.addEventListener('keydown', (event) => {
  if (event.code !== "Space") return;
  if (event.repeat) return;                       // ignore holding the key down
  if (event.target.tagName === "INPUT") return;   // don't trigger while typing a name/gift
  if (game.style.display !== "block") return;     // not before the name form is done
  event.preventDefault();                         // stop the page from scrolling

  if (!event.isTrusted) return;
  const now = performance.now();
  if (now - lastClick < 75) return;
  lastClick = now;

  // pop the number up near the middle of the burger
  const b = document.getElementById("burger");
  addburger(b.offsetWidth / 2, b.offsetHeight / 2 + 40);
});
function applyBackground() {
    const img = specialnames[name];
    if (!img) return;                       // normal player, keep the stripes

    const root = document.documentElement;
    root.style.setProperty("background-image", `url("${img}")`, "important");
    root.style.setProperty("background-size", "cover", "important");
    root.style.setProperty("background-repeat", "no-repeat", "important");
    root.style.setProperty("background-position", "center", "important");
    root.style.setProperty("background-attachment", "fixed", "important");
}
function showkaikki(){
    game.style.display="block"
    
    form.style.display="none"
    if(name == "gayboy"){
    deletename(name)
    location.reload()
    applyBackground()
}
  }
name = localStorage.getItem("name") || "";
const specialnames = {
    "TESTING": "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/3945280b-ef9e-4558-9b40-5da113f629b5/dlu9ugc-e10eab69-5fef-4235-ab32-13d92c9d4b38.png/v1/fill/w_1193,h_670,q_70,strp/fiona_in_casual_day_at_beach_with_shortless_shrek__by_bigbootyfiona_dlu9ugc-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NzE5IiwicGF0aCI6Ii9mLzM5NDUyODBiLWVmOWUtNDU1OC05YjQwLTVkYTExM2Y2MjliNS9kbHU5dWdjLWUxMGVhYjY5LTVmZWYtNDIzNS1hYjMyLTEzZDkyYzlkNGIzOC5wbmciLCJ3aWR0aCI6Ijw9MTI4MCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.ARV_SMSYBmyTP_PVnI5Db6ESzyAozWzEhfEdlUZU7w4",
    "leva2":   "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/3945280b-ef9e-4558-9b40-5da113f629b5/dlyygje-7e6b15be-7b36-4ded-b5c1-96b417b431fe.png/v1/fill/w_1280,h_721,q_80,strp/1000466245.png-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NzIxIiwicGF0aCI6Ii9mLzM5NDUyODBiLWVmOWUtNDU1OC05YjQwLTVkYTExM2Y2MjliNS9kbHl5Z2plLTdlNmIxNWJlLTdiMzYtNGRlZC1iNWMxLTk2YjQxN2I0MzFmZS5wbmciLCJ3aWR0aCI6Ijw9MTI4MCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.rj7WSRixGbktqHqgahDvcZVRDugJOzw6_RnIkxB_1lY",
    "discord mod":   "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/3945280b-ef9e-4558-9b40-5da113f629b5/dlu9ugc-e10eab69-5fef-4235-ab32-13d92c9d4b38.png/v1/fill/w_1193,h_670,q_70,strp/fiona_in_casual_day_at_beach_with_shortless_shrek__by_bigbootyfiona_dlu9ugc-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NzE5IiwicGF0aCI6Ii9mLzM5NDUyODBiLWVmOWUtNDU1OC05YjQwLTVkYTExM2Y2MjliNS9kbHU5dWdjLWUxMGVhYjY5LTVmZWYtNDIzNS1hYjMyLTEzZDkyYzlkNGIzOC5wbmciLCJ3aWR0aCI6Ijw9MTI4MCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.ARV_SMSYBmyTP_PVnI5Db6ESzyAozWzEhfEdlUZU7w4",
    "Levandoski":   "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/3945280b-ef9e-4558-9b40-5da113f629b5/dlu9ugc-e10eab69-5fef-4235-ab32-13d92c9d4b38.png/v1/fill/w_1193,h_670,q_70,strp/fiona_in_casual_day_at_beach_with_shortless_shrek__by_bigbootyfiona_dlu9ugc-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NzE5IiwicGF0aCI6Ii9mLzM5NDUyODBiLWVmOWUtNDU1OC05YjQwLTVkYTExM2Y2MjliNS9kbHU5dWdjLWUxMGVhYjY5LTVmZWYtNDIzNS1hYjMyLTEzZDkyYzlkNGIzOC5wbmciLCJ3aWR0aCI6Ijw9MTI4MCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.ARV_SMSYBmyTP_PVnI5Db6ESzyAozWzEhfEdlUZU7w4",
    "iivari":   "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/3945280b-ef9e-4558-9b40-5da113f629b5/dlu9ugc-e10eab69-5fef-4235-ab32-13d92c9d4b38.png/v1/fill/w_1193,h_670,q_70,strp/fiona_in_casual_day_at_beach_with_shortless_shrek__by_bigbootyfiona_dlu9ugc-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NzE5IiwicGF0aCI6Ii9mLzM5NDUyODBiLWVmOWUtNDU1OC05YjQwLTVkYTExM2Y2MjliNS9kbHU5dWdjLWUxMGVhYjY5LTVmZWYtNDIzNS1hYjMyLTEzZDkyYzlkNGIzOC5wbmciLCJ3aWR0aCI6Ijw9MTI4MCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.ARV_SMSYBmyTP_PVnI5Db6ESzyAozWzEhfEdlUZU7w4",
};


if(name == "gayboy"){

    location.reload()
    
}
if (name) {
    showkaikki();
}
async function loadSound(url) {
  const res = await fetch(url);
  const data = await res.arrayBuffer();
  clickBuffer = await ctx.decodeAudioData(data);
}
loadSound("clicksound1.mp3")
document.getElementById("form").addEventListener("submit", function(e) {
      e.preventDefault();
      name = document.getElementById("name").value
      console.log(name)
      localStorage.setItem("name", name);
      showkaikki();
    });
let shopitems = [
    { name: "item1", price: 25, power: 0.1, amount: 0 },
    { name: "item2", price: 120, power: 0.8, amount: 0 },
    { name: "item3", price: 1800, power: 6, amount: 0 },
    { name: "item4", price: 18000, power: 40, amount: 0 },
    { name: "item5", price: 130000, power: 200, amount: 0 },
    { name: "item6", price: 1200000, power: 1100, amount: 0 },
    { name: "item7", price: 30000000, power: 7000, amount: 0 },
    { name: "item8", price: 280000000, power: 35000, amount: 0 },
    { name: "item9", price: 4300000000, power: 200000, amount: 0 },
    { name: "item10", price: 9000000000, power: 500000, amount: 0 },
    { name: "item11", price: 18000000000, power: 1000000, amount: 0 },
    { name: "item12", price: 50000000000, power: 2500000, amount: 0 },
    { name: "item13", price: 150000000000, power: 7000000, amount: 0 },
    { name: "item14", price: 800000000000, power: 25000000, amount: 0 },
    { name: "item15", price: 2000000000000, power: 60000000, amount: 0 },
    { name: "item16", price: 5000000000000, power: 120000000, amount: 0 },
    { name: "item17", price: 12000000000000, power: 250000000, amount: 0 },
    { name: "item18", price: 30000000000000, power: 500000000, amount: 0 },
    { name: "item19", price: 70000000000000, power: 1000000000, amount: 0 },
    { name: "item20", price: 150000000000000, power: 2000000000, amount: 0 },
    { name: "item21", price: 350000000000000, power: 4000000000, amount: 0 },
    { name: "item22", price: 800000000000000, power: 8000000000, amount: 0 },
    { name: "item23", price: 1800000000000000, power: 15000000000, amount: 0 },
    { name: "item24", price: 4000000000000000, power: 30000000000, amount: 0 }
];

function toggleSkin() {
    if(skinmenu.style.display=="flex"){
      skinmenu.style.display="none"
    }
    else{
      skinmenu.style.display="flex"
    }
  }
let clickitems = [
    { name: "click1", price: 500, power: 1, amount: 0 },
    { name: "click2", price: 30000, power: 8, amount: 0 },
    { name: "click3", price: 200000, power: 35, amount: 0 },
    { name: "click4", price: 1000000, power: 120, amount: 0 }
];
let skinitems = [
    {name: "skin1", price: "Omistat", srce:"burger2fixed"},
    {name: "skin2", price: 100000,srce:"burger2fixedglasses"},
    {name: "skin3", price: 1000000000,srce:"burger2fixedrich"},
    {name: "skin4", price: 100000000000000,srce:"burger2fixedevil"},
]
bps = Number(localStorage.getItem("bps")) || 0;
clickpower = Number(localStorage.getItem("clickpower")) || 1;
const saved = JSON.parse(localStorage.getItem("shopitems") || "[]");
shopitems.forEach(item => {
    const s = saved.find(x => x.name === item.name);
    if (s) {
        item.amount = s.amount;
        item.price = item.price * Math.pow(1.2, s.amount); // base price * scaling
    }
});
bps = shopitems.reduce((sum, i) => sum + i.power * i.amount, 0);

const savedClick = JSON.parse(localStorage.getItem("clickitems") || "[]");
clickitems.forEach(item => {
    const s = savedClick.find(x => x.name === item.name);
    if (s) {
        item.amount = s.amount;
        item.price = item.price * Math.pow(1.2, s.amount);
    }
});
clickpower = 1 + clickitems.reduce((sum, i) => sum + i.power * i.amount, 0);
function renderPrices() {
    for (let i = 0; i < shopitems.length; i++) {
        document.getElementById(shopitems[i].name).innerHTML =
            formatNumber(Math.round(shopitems[i].price)) + "🍔";
    }
    for (let i = 0; i < clickitems.length; i++) {
        document.querySelector("#" + clickitems[i].name + " .clickPrice p").innerHTML =
            formatNumber(Math.round(clickitems[i].price)) + "🍔";
    }
}

clickpower = 1 + clickitems.reduce((sum, i) => sum + i.power * i.amount, 0);
renderPrices();   // <-- add this right after the restore code

if (!saving) {
    saving = true;
    
    }

function addburger(x, y) {
    click.currentTime = 0;
    playClick(0.9 + Math.random() * 0.2);
    zmoney += clickpower;
    burgers.innerHTML = formatNumber(zmoney);

    const div = document.createElement("div");
    div.innerHTML = `+${Math.round(clickpower)}`;
    div.style.cssText = `color: black;position: absolute;top: ${y}px;left: ${x + (Math.random() - 0.5) * 50}px;font-size: 20px;pointer-events: none;`;
    burgercontainer.appendChild(div);
    div.classList.add("click");
    timeout(div);

    const burger = document.getElementById("burger");
    burger.classList.remove("clicked");
    void burger.offsetWidth;
    burger.classList.add("clicked");
}
const timeout = (div)=>{
    setTimeout(() =>{
        div.remove()
    },800)
}
function registerValidClick() {
  // Add points, play sound, or trigger animations here
  addburger()
}
function buyshop(item){
    if(zmoney>=shopitems[item-1].price){
        zmoney -= shopitems[item-1].price
        shopitems[item-1].price = shopitems[item-1].price * 1.2
        bps += shopitems[item-1].power
        purchase.currentTime=0
        purchase.play()
        shopitems[item-1].amount += 1;
    } else{
        cancel.currentTime=0
        cancel.play()
    }
    document.getElementById(shopitems[item-1].name).innerHTML = formatNumber( Math.round(shopitems[item-1].price))  + "🍔"
    burgers.innerHTML = formatNumber(zmoney) 
}
function buyclick(item){
    if(zmoney>=clickitems[item-1].price){
        zmoney -= clickitems[item-1].price
        clickitems[item-1].price = clickitems[item-1].price * 1.2
        clickpower += clickitems[item-1].power
        purchase.currentTime=0
        purchase.play()
        clickitems[item-1].amount += 1;
    } else{
        cancel.currentTime=0
        cancel.play()
    }
    document.querySelector("#" + clickitems[item-1].name + " .clickPrice p").innerHTML =
    formatNumber(Math.round(clickitems[item-1].price)) + "🍔";
    burgers.innerHTML = formatNumber(zmoney) 
}
setInterval(() => {
    zmoney += bps/10
    burgers.innerHTML = formatNumber(zmoney) 
    applyBackground()
    if(name == "gayboy"){
    
    location.reload()
    
}
}, 100);
setInterval(() => {
    for (let i = 0; i < shopitems.length; i++) {
        const div = document.getElementById(shopitems[i].name + "div");
        const div2 = div .querySelector('.info')
        div.style.backgroundColor = zmoney >= shopitems[i].price
        ? "rgb(213, 228, 255)"
        : "rgb(136, 145, 163)";
        div2.style.backgroundColor = zmoney >= shopitems[i].price
        ? "rgb(213, 228, 255)"
        : "rgb(136, 145, 163)";
        const amount = div.querySelector('.itemamt')
        amount.innerHTML = shopitems[i].amount
        
    }
    for (let i = 0; i < shopitems.length; i++) {
        document.getElementById("i"+shopitems[+i].name).innerHTML = "BPS: " + formatNumber(shopitems[i].power)  +"🍔" + "<br>"+ "Total: "+  formatNumber(shopitems[i].power * shopitems[i].amount)  + "🍔"
        
    }
    document.getElementById("bps").innerHTML = "BPS: "+ formatNumber(bps)
    document.getElementById("bpc").innerHTML = "BPC: "+ Math.round(clickpower) 
}, 100);
setInterval(() => {
    localStorage.setItem("zmoney", zmoney)
    localStorage.setItem("shopitems", JSON.stringify(shopitems));
    localStorage.setItem("clickitems", JSON.stringify(clickitems));
    localStorage.setItem("bps",bps)
    localStorage.setItem("clickpower",clickpower)
}, 5000);
setInterval(() => {
    for (let i = 0; i < clickitems.length; i++) {
        const div = document.getElementById(clickitems[i].name);
        
        div.style.backgroundColor = zmoney >= clickitems[i].price
        ? "rgb(213, 228, 255)"
        : "rgb(136, 145, 163)";
        
        const amount1 = div.querySelector('.itemamtclick');
        amount1.innerHTML = clickitems[i].amount;
        
    }
}, 100);

const giftNames = ["bob", "alice"];

let leaderboard = [];
const claimed = new Set(JSON.parse(localStorage.getItem("claimedGifts") || "[]"));


async function sendGift() {
    const toName = document.getElementById("giftName").value.trim();
    const amount = Math.floor(Number(document.getElementById("giftAmount").value));
    const msg = document.getElementById("giftMsg");

    if (!toName) { msg.textContent = "Anna nimi!"; return; }
    if (!amount || amount < 1) { msg.textContent = "Anna kelvollinen määrä!"; return; }
    if (toName === name) { msg.textContent = "Et voi lähettää itsellesi!"; return; }
    if (!leaderboard.some(p => p.name === toName)) { msg.textContent = "Pelaajaa ei löytynyt!"; return; }
    if (amount > zmoney) { msg.textContent = "Sinulla ei ole tarpeeksi burgereita!"; return; }

    // take the burgers first
    zmoney -= amount;
    burgers.innerHTML = formatNumber(zmoney);

    try {
        const response = await fetch(API + 'add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                // the random part makes every gift unique, so two identical gifts don't count as one
                name: `gift|${toName}|${amount}|${crypto.randomUUID()}`,
                score: amount,
                id: crypto.randomUUID()
            })
        });
        if (!response.ok) throw new Error("status " + response.status);
    } catch (err) {
        console.error("gift send error", err);
        zmoney += amount;                       // refund
        burgers.innerHTML = formatNumber(zmoney);
        msg.textContent = "Lahjan lähetys epäonnistui!";
        return;
    }

    toggleGift();
    document.getElementById("giftName").value = "";
    document.getElementById("giftAmount").value = "";
}

function drawBoard(results){
    claimGifts(results);

    leaderboard = results
        .filter(r => r.name.endsWith("peli2"))
        .map(r => ({ name: r.name.replace(/peli2$/, ""), score: r.score, id: r.id }))
        .sort((a, b) => b.score - a.score);

    const pisteet = document.getElementById("pisteet");
    pisteet.innerHTML = '<tr><th>nimi</th><th>borgorit</th></tr>';
    leaderboard.forEach(player => {
        const tr = document.createElement("tr");
        const nametd = document.createElement("td");
        const pointstd = document.createElement("td");
        nametd.textContent = player.name;
        pointstd.textContent = formatNumber(player.score);
        tr.append(nametd, pointstd);
        pisteet.appendChild(tr);
    });
    
}

function updateBoard(){
    
    (async function() {
        var response = await fetch('https://wfe6dj7pjl.execute-api.eu-west-1.amazonaws.com/6b56430d-ecd7-444b-b80d-38c30c1b23a4/')
        if (response.ok) {
            var results = await response.json();
            drawBoard(results)
        }
    })();
}
setInterval(() =>{updateBoard()},5000)
function formatNumber(n) {
 if (n < 1000) return n.toFixed(1);

  const tier = Math.floor(Math.log10(n) / 3); // 1 = K, 2 = M, ...
  if (tier >= suffixes.length) return n.toExponential(2); // fall back to 1.23e24

  const scaled = n / Math.pow(1000, tier);
  return scaled.toFixed(2) + suffixes[tier];
}
function playClick(pitch = 1) {
  if (ctx.state === "suspended") ctx.resume(); // browsers need a user gesture first

  const src = ctx.createBufferSource();
  src.buffer = clickBuffer;
  src.playbackRate.value = pitch;
  src.connect(ctx.destination);
  src.start();
}


let playerId = localStorage.getItem("playerId");
if (!playerId) {
  playerId = crypto.randomUUID();
  localStorage.setItem("playerId", playerId);
}

const API = 'https://wfe6dj7pjl.execute-api.eu-west-1.amazonaws.com/6b56430d-ecd7-444b-b80d-38c30c1b23a4/';
function claimGifts(results) {
    results.forEach(r => {
        if (!r || typeof r.name !== "string" || !r.name.startsWith("gift|")) return;
        const [, toName, amount] = r.name.split("|");
        if (toName !== name || claimed.has(r.name)) return;

        claimed.add(r.name);
        localStorage.setItem("claimedGifts", JSON.stringify([...claimed]));

        zmoney += Number(amount);
        burgers.innerHTML = formatNumber(zmoney) 
        purchase.currentTime = 0;
        purchase.play();

        fetch(API + 'delete', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: r.name })
        });
    });
}
async function sendResult() {
  if (name) {
    try {
      const response = await fetch(API + 'add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name + "peli2",          // tag so drawBoard's filter matches
          score: Math.round(zmoney),
          id: playerId
        })
      });
      if (response.ok) drawBoard(await response.json());
      else console.error("leaderboard send failed", response.status);
    } catch (err) {
      console.error("leaderboard send error", err);
    }
  }
  setTimeout(sendResult, 5000);       // always reschedule
}
sendResult();


async function deletename(playerName) {
    let deletablename = playerName + "peli2"
  if (!deletablename) {
    console.warn("deleteName: no name given");
    return false;
  }

  try {
    const response = await fetch(API + 'delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: deletablename })
    });

    // Don't assume the body is JSON (errors often aren't)
    const text = await response.text();
    let body;
    try { body = JSON.parse(text); } catch { body = text; }

    if (!response.ok) {
      console.error("delete failed", response.status, body);
      return false;
    }

    console.log("deleted", deletablename, body);
    updateBoard();   // refresh the leaderboard right away
    return true;
  } catch (err) {
    console.error("delete error", err);
    return false;
  }
}
async function clearLeaderboard(lol) {
    if (lol == 1) {
        const names = leaderboard.map(player => player.name);

        for (const playerName of names) {
            await deletename(playerName);
        }

        leaderboard = [];
        updateBoard();
    }
}
setInterval(() => {
    for (let i = 0; i < skinitems.length; i++) {
        const div = document.getElementById(skinitems[i].name);
        const pricep = div.querySelectorAll("p")[1];

        if (skinitems[i].price !== "Omistat") {
            div.style.backgroundColor = zmoney >= skinitems[i].price
                ? "rgb(213, 228, 255)"
                : "rgb(136, 145, 163)";

            pricep.innerHTML = formatNumber(Math.round(skinitems[i].price)) + "🍔";
        } else {
            div.style.backgroundColor = "rgb(181, 207, 255)";
            pricep.innerHTML = "Omistat";
        }equipSkin(equippedSkin);
    } 
}, 100);

function buyskin(item){
    if(skinitems[i].price != "Omistat"){
            var burger = document.getElementById("burger");
            burger.src = skinitems[i].srce
        } else{
            if(zmoney>=skinitems[item-1].price){
        zmoney -= skinitems[item-1].price
        skinitems[item-1].price = "Omistat"
        purchase.currentTime=0
        purchase.play() 
    } else{
        cancel.currentTime=0
        cancel.play()
    }
    if(skinitems[i].price != "Omistat"){
            pricep.innerHTML = formatNumber(Math.round(skinitems[i].price)) + "🍔";
        } else{
            pricep.innerHTML = "Omistat"
        }
        }
    
}
let equippedSkin = Number(localStorage.getItem("equippedSkin")) || 1;

function equipSkin(item) {
    const skin = skinitems[item - 1];

    equippedSkin = item;
    localStorage.setItem("equippedSkin", item);

    document.getElementById("burger").src = skin.srce + ".png";
}

function buyskin(item) {
    const skin = skinitems[item - 1];

    if (skin.price === "Omistat") {
        equipSkin(item);
        return;
    }

    if (zmoney >= skin.price) {
        zmoney -= skin.price;
        skin.price = "Omistat";

        purchase.currentTime = 0;
        purchase.play();

        equipSkin(item);
    } else {
        cancel.currentTime = 0;
        cancel.play();
    }
}