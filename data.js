const DATA = {
  start: [2027, 0, 17], // 年, 月(0=一月), 日

  days: [
    { area:"nagano", title:"抵達日本・前往白馬", items:[
      ["待填","高雄小港機場 → 東京成田機場"],
      ["抵達後","成田特快 N'EX → 東京站"],
      ["下午","北陸新幹線 東京 → 長野"],
      ["傍晚","Alpico 特急巴士 長野站 → 白馬八方"],
      ["晚上","入住白馬住宿・租借雪具"] ]},
    { area:"nagano", title:"白馬八方尾根滑雪", items:[
      ["08:00","白馬八方尾根滑雪場 開滑"],
      ["12:00","雪場餐廳午餐"],
      ["16:00","收板・八方溫泉泡湯"],
      ["晚上","白馬村晚餐"] ]},
    { area:"nagano", title:"白馬岩岳滑雪", items:[
      ["08:30","搭村內接駁巴士至白馬岩岳"],
      ["上午","滑雪＋山頂 HAKUBA MOUNTAIN HARBOR 展望"],
      ["下午","自由滑雪"],
      ["晚上","歸還雪具・整理行李"] ]},
    { area:"nagano", title:"白馬 → 長野市・善光寺", items:[
      ["上午","特急巴士 白馬 → 長野站"],
      ["中午","長野站寄放行李・信州蕎麥麵午餐"],
      ["下午","善光寺參拜・仲見世通散步"],
      ["晚上","入住長野站周邊飯店"] ]},
    { area:"nagano", title:"地獄谷野猿公苑 → 東京", items:[
      ["08:30","長野電鐵特急 長野 → 湯田中"],
      ["10:00","巴士至上林溫泉・步行約 30 分"],
      ["10:30","地獄谷野猿公苑（看泡湯猴子）"],
      ["下午","返回長野站取行李"],
      ["傍晚","北陸新幹線 長野 → 東京・入住東京飯店"] ]},
    { area:"tokyo", title:"淺草・晴空塔", items:[
      ["09:00","淺草寺・雷門・仲見世通"],
      ["12:00","淺草午餐（天丼／壽喜燒）"],
      ["15:00","步行或搭東武線至東京晴空塔"],
      ["17:00","晴空塔看夕陽夜景・晴空街道購物"] ]},
    { area:"tokyo", title:"築地・豐洲 teamLab", items:[
      ["08:00","築地場外市場吃早餐"],
      ["11:00","前往豐洲"],
      ["13:00","teamLab Planets（需事先預約）"],
      ["晚上","台場或銀座晚餐"] ]},
    { area:"tokyo", title:"明治神宮・原宿・澀谷", items:[
      ["09:00","明治神宮"],
      ["11:00","原宿竹下通・表參道"],
      ["15:00","澀谷散步・澀谷十字路口"],
      ["16:30","SHIBUYA SKY 看夕陽（建議預約）"] ]},
    { area:"tokyo", title:"上野・新宿購物", items:[
      ["10:00","上野阿美橫丁"],
      ["14:00","JR 山手線 → 新宿"],
      ["15:00","新宿購物・藥妝"],
      ["晚上","一蘭拉麵・最後採買"] ]},
    { area:"tokyo", title:"返程", items:[
      ["上午","退房・寄放或攜帶行李"],
      ["出發前 3.5 小時","N'EX 東京 → 成田機場"],
      ["待填","成田機場 → 高雄小港機場"] ]}
  ],

  spots: [
    { area:"nagano", name:"白馬八方尾根滑雪場", addr:"長野縣北安曇郡白馬村八方", hours:"約 08:00–16:30（部分日期有夜滑）", closed:"雪季無休", note:"日本最大級雪場，可購 HAKUBA VALLEY 共通券" },
    { area:"nagano", name:"白馬岩岳滑雪場", addr:"長野縣北安曇郡白馬村北城 12056", hours:"約 08:30–16:00", closed:"雪季無休", note:"山頂景觀台可看北阿爾卑斯山" },
    { area:"nagano", name:"善光寺", addr:"長野縣長野市長野元善町 491", hours:"本堂約 04:30–16:00（依季節調整）", closed:"無休", note:"可參加「戒壇巡禮」" },
    { area:"nagano", name:"地獄谷野猿公苑", addr:"長野縣下高井郡山之內町平穩 6845", hours:"冬季約 09:00–16:00", closed:"無休（大雪可能臨時調整）", note:"步道積雪，務必穿防滑鞋" },
    { area:"tokyo", name:"淺草寺", addr:"東京都台東區淺草 2-3-1", hours:"本堂 10–3 月 06:30–17:00", closed:"無休", note:"雷門、仲見世通就在旁邊" },
    { area:"tokyo", name:"東京晴空塔", addr:"東京都墨田區押上 1-1-2", hours:"約 10:00–22:00", closed:"無休", note:"建議線上購票" },
    { area:"tokyo", name:"teamLab Planets TOKYO", addr:"東京都江東區豐洲 6-1-16", hours:"約 09:00–22:00（依日期變動）", closed:"不定休", note:"須事先預約，需赤腳入場" },
    { area:"tokyo", name:"築地場外市場", addr:"東京都中央區築地 4 丁目", hours:"約 05:00–14:00（依店家）", closed:"週日、國定假日、部分週三", note:"早點去，中午前多數店家收攤" },
    { area:"tokyo", name:"明治神宮", addr:"東京都澀谷區代代木神園町 1-1", hours:"日出至日落（1 月約 06:40–16:20）", closed:"無休", note:"從原宿站步行約 1 分" },
    { area:"tokyo", name:"SHIBUYA SKY", addr:"東京都澀谷區澀谷 2-24-12 澀谷 SCRAMBLE SQUARE", hours:"約 10:00–22:30", closed:"不定休", note:"夕陽時段熱門，建議提早預約" },
    { area:"tokyo", name:"上野阿美橫丁", addr:"東京都台東區上野 4 丁目", hours:"約 10:00–20:00（依店家）", closed:"依店家", note:"零食、藥妝、海鮮乾貨" }
  ],

  food: [
    { area:"nagano", name:"八方尾根雪場內餐廳", addr:"長野縣北安曇郡白馬村八方（各纜車站周邊）", hours:"約 10:30–15:00", closed:"雪季無休", note:"滑雪日午餐最方便" },
    { area:"nagano", name:"MIDORI 長野（車站百貨餐廳）", addr:"長野縣長野市南千歲 1-22-6", hours:"依店家，約 11:00–21:00", closed:"依店家", note:"信州蕎麥麵、伴手禮集中" },
    { area:"tokyo", name:"淺草今半 本店（壽喜燒）", addr:"東京都台東區西淺草 3-1-12", hours:"約 11:30–21:30", closed:"不定休", note:"建議預約" },
    { area:"tokyo", name:"大黑家天麩羅（天丼）", addr:"東京都台東區淺草 1-38-10", hours:"約 11:00–20:30", closed:"不定休", note:"用餐時段常排隊" },
    { area:"tokyo", name:"壽司三昧 本店", addr:"東京都中央區築地 4-11-9", hours:"24 小時", closed:"無休", note:"築地早餐好選擇" },
    { area:"tokyo", name:"一蘭拉麵 新宿中央東口店", addr:"東京都新宿區新宿 3-34-11 B1F", hours:"24 小時", closed:"無休", note:"深夜也能吃" }
  ],

  hotels: [
    { area:"nagano", name:"白馬八方地區住宿（待填）", in:"1/17", out:"1/20", nights:3, addr:"待填", tel:"待填", code:"待填", note:"建議選可步行到纜車站或有接駁的飯店" },
    { area:"nagano", name:"長野站周邊飯店（待填）", in:"1/20", out:"1/21", nights:1, addr:"待填", tel:"待填", code:"待填", note:"選靠近車站，隔天搭電鐵方便" },
    { area:"tokyo", name:"東京飯店（待填）", in:"1/21", out:"1/26", nights:5, addr:"待填", tel:"待填", code:"待填", note:"上野、淺草、東京站一帶往成田方便" }
  ],

  flights: [
    { type:"去程", date:"1/17", no:"待填", from:"高雄 KHH", to:"東京成田 NRT", dep:"待填", arr:"待填", terminal:"待填", code:"待填" },
    { type:"回程", date:"1/26", no:"待填", from:"東京成田 NRT", to:"高雄 KHH", dep:"待填", arr:"待填", terminal:"待填", code:"待填" }
  ],

  routes: [
    { day:"D1", from:"成田機場", to:"東京站", how:"成田特快 N'EX", time:"約 60 分" },
    { day:"D1", from:"東京站", to:"長野站", how:"北陸新幹線（かがやき／はくたか）", time:"約 80–100 分" },
    { day:"D1", from:"長野站", to:"白馬八方バスターミナル", how:"Alpico 特急巴士", time:"約 70–90 分" },
    { day:"D3", from:"白馬八方バスターミナル", to:"白馬岩岳スノーフィールド", how:"村內接駁巴士", time:"約 15 分" },
    { day:"D4", from:"白馬八方バスターミナル", to:"長野站", how:"Alpico 特急巴士", time:"約 70–90 分" },
    { day:"D4", from:"長野站", to:"善光寺", how:"巴士或步行", time:"巴士約 10 分／步行約 30 分" },
    { day:"D5", from:"長野站", to:"地獄谷野猿公苑", how:"長野電鐵特急至湯田中 → 巴士至上林溫泉 → 步行", time:"合計約 1.5–2 小時" },
    { day:"D5", from:"長野站", to:"東京站", how:"北陸新幹線", time:"約 80–100 分" },
    { day:"D6", from:"淺草寺", to:"東京晴空塔", how:"東武晴空塔線 1 站，或步行", time:"約 5 分／步行 20 分" },
    { day:"D7", from:"築地場外市場", to:"teamLab Planets TOKYO", how:"地鐵＋百合海鷗號（新豐洲站）", time:"約 30 分" },
    { day:"D8", from:"明治神宮", to:"SHIBUYA SKY", how:"JR 山手線 原宿 → 澀谷", time:"約 10 分" },
    { day:"D9", from:"上野站", to:"新宿站", how:"JR 山手線", time:"約 25 分" },
    { day:"D10", from:"東京站", to:"成田機場", how:"成田特快 N'EX", time:"約 60 分" }
  ],

  packing: {
    "證件／金錢": ["護照","電子機票／登機證","Visit Japan Web QR Code","日圓現金","信用卡","旅平險資料","網卡／eSIM"],
    "滑雪裝備": ["雪衣","雪褲","防水手套","雪鏡","毛帽／安全帽","脖圍／面罩","排汗內衣","滑雪襪","暖暖包"],
    "衣物": ["發熱衣","刷毛中層","羽絨外套","防滑雪靴","換洗衣物","睡衣","東京用外出鞋"],
    "盥洗保養": ["牙刷牙膏","保濕乳液","護唇膏","防曬","洗面乳","隱形眼鏡／眼鏡"],
    "電子產品": ["手機充電器","行動電源（隨身，不可托運）","相機","耳機"],
    "藥品": ["個人常備藥","感冒藥","腸胃藥","OK 繃"]
  }
};

/* ======================== 共用函式（一般不需修改） ======================== */
const PAGES = [
  ["index.html","🏠","首頁"],
  ["itineraries.html","📅","行程表"],
  ["destinations.html","📍","景點"],
  ["restaurants.html","🍜","餐廳"],
  ["accommodation.html","🏨","住宿"],
  ["flights.html","✈️","班機"],
  ["navigate.html","🚆","路線"],
  ["packing.html","🧳","行李"]
];
const W = "日一二三四五六";
const AREA = { nagano:"長野", tokyo:"東京" };
const NOTICE = `<div class="notice">⚠️ 營業時間僅供參考，季節與假日可能變動，出發前請再以官網或 Google 地圖確認。</div>`;

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const mapQ = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
const mapDir = (o,d) => `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(o)}&destination=${encodeURIComponent(d)}&travelmode=transit`;
const dayDate = i => new Date(DATA.start[0], DATA.start[1], DATA.start[2] + i);
const fmt = d => `${d.getMonth()+1}/${d.getDate()}（${W[d.getDay()]}）`;
const tag = a => `<span class="tag ${a}">${AREA[a]}</span>`;

/* 標題列＋導覽列 */
function renderLayout(){
  const cur = location.pathname.split("/").pop() || "index.html";
  const end = dayDate(DATA.days.length - 1);
  $("#header").innerHTML = `<h1>🏂 長野滑雪 × 🗼 東京之旅</h1>
    <p>${fmt(dayDate(0))} – ${fmt(end)}・${DATA.days.length} 天 ${DATA.days.length - 1} 夜</p>`;
  $("#nav").innerHTML = PAGES.map(([f,ic,l]) =>
    `<a href="${f}" class="${f===cur?"active":""}">${ic} ${l}</a>`).join("");
  const active = $("#nav .active");
  if (active) active.scrollIntoView({ inline:"center", block:"nearest" });
}

/* 景點、餐廳共用列表 */
function renderPlaces(title, list){
  let filter = "all";
  const draw = () => {
    const items = list.filter(p => filter==="all" || p.area===filter);
    $("#app").innerHTML = `<h2>${title}</h2>${NOTICE}
      <div class="chips">${[["all","全部"],["nagano","長野"],["tokyo","東京"]].map(([k,l]) =>
        `<button class="chip ${filter===k?"on":""}" data-f="${k}">${l}</button>`).join("")}</div>
      ${items.map(p => `
        <div class="card">
          <div>${tag(p.area)}<b>${esc(p.name)}</b></div>
          <div class="row"><span class="k">地址</span>${esc(p.addr)}</div>
          <div class="row"><span class="k">營業時間</span>${esc(p.hours)}</div>
          <div class="row"><span class="k">公休</span>${esc(p.closed)}</div>
          ${p.note ? `<div class="row"><span class="k">備註</span>${esc(p.note)}</div>` : ""}
          <a class="btn" target="_blank" href="${mapQ(p.name + " " + p.addr)}">📍 Google 地圖</a>
        </div>`).join("")}`;
    document.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { filter = b.dataset.f; draw(); });
  };
  draw();
}

/* 行李進度儲存 */
const PACK_KEY = "japanTripPack2027";
function loadPack(){
  try { return JSON.parse(localStorage.getItem(PACK_KEY)) || { checked:{}, custom:[] }; }
  catch(e){ return { checked:{}, custom:[] }; }
}
function savePack(p){ try { localStorage.setItem(PACK_KEY, JSON.stringify(p)); } catch(e){} }
function allPackItems(pack){
  const list = [];
  for (const [cat, items] of Object.entries(DATA.packing))
    items.forEach(n => list.push({ id: cat + "|" + n, cat, name: n, custom: false }));
  pack.custom.forEach(c => list.push({ ...c, custom: true }));
  return list;
}
function countPack(pack){
  const l = allPackItems(pack);
  return { all: l.length, done: l.filter(i => pack.checked[i.id]).length };
}

document.addEventListener("DOMContentLoaded", renderLayout);
