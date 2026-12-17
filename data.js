/* 餐廳營業時間範本（標「估」為同類店家常見時段） */
const H = {
  noodle:"約 11:00–15:00、17:30–21:00（估）",
  tonkatsu:"約 11:00–15:00、17:00–21:00（估）",
  izakaya:"約 17:00–23:00（估）",
  yakitori:"約 17:00–23:00（估）",
  yakiniku:"約 11:30–23:00（估）",
  hotpot:"約 11:30–15:00、17:00–22:00（估）",
  chinese:"約 11:30–15:00、17:30–22:00（估）",
  italian:"約 11:30–15:00、17:00–23:00（估）",
  kappo:"午餐約 12:00–14:00、晚餐約 18:00–22:00（估，多需預約）",
  sushiHi:"晚餐約 18:00 與 20:30 兩個入席時段（估，需預約）",
  fine:"午餐約 12:00–14:00、晚餐約 18:00–21:00（估，需預約）"
};
const C = { unk:"請確認官網／Tabelog", hi:"多為週日或假日休（請確認）" };

/* ======================== 資料區：直接修改這裡 ======================== */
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
    /* ───────── 長野 ───────── */
    { area:"nagano", cat:"長野", name:"戶狩溫泉滑雪場", addr:"〒389-2411長野縣飯山市豐田 6356-二", hours:"約 08:30–17:00（部分指南標註 16:50 收場）；排定夜滑日約 18:00–20:00", closed:"雪季無休", note:"SAJ 公認雪包路線（Spike Line，雪包段逾 300 公尺）" },    
    { area:"nagano", cat:"長野", name:"白馬八方尾根滑雪場", addr:"長野縣北安曇郡白馬村八方", hours:"約 08:00–16:30（部分日期有夜滑）", closed:"雪季無休", note:"日本最大級雪場，可購 HAKUBA VALLEY 共通券" },
    { area:"nagano", cat:"長野", name:"白馬岩岳滑雪場", addr:"長野縣北安曇郡白馬村北城 12056", hours:"約 08:30–16:00", closed:"雪季無休", note:"山頂景觀台可看北阿爾卑斯山" },
    { area:"nagano", cat:"長野", name:"善光寺", addr:"長野縣長野市長野元善町 491", hours:"本堂約 04:30–16:00（依季節調整）", closed:"無休", note:"可參加「戒壇巡禮」" },
    { area:"nagano", cat:"長野", name:"地獄谷野猿公苑", addr:"長野縣下高井郡山之內町平穩 6845", hours:"冬季約 09:00–16:00", closed:"無休（大雪可能臨時調整）", note:"步道積雪，務必穿防滑鞋" },

    /* ───────── 東京：淺草・墨田 ───────── */
    { area:"tokyo", cat:"淺草墨田", name:"淺草寺", addr:"東京都台東區淺草 2-3-1", hours:"本堂 10–3 月 06:30–17:00", closed:"無休", note:"雷門、仲見世通就在旁邊" },
    { area:"tokyo", cat:"淺草墨田", name:"雷門（淺草寺）", addr:"東京都台東區淺草 2-3-1", hours:"全天可參觀", closed:"無休", note:"晚上點燈也好拍" },
    { area:"tokyo", cat:"淺草墨田", name:"仲見世通", addr:"東京都台東區淺草 1-36-3 至 2-3 一帶", hours:"約 10:00–18:00（依店家）", closed:"依店家", note:"人形燒、炸肉餅等小吃" },
    { area:"tokyo", cat:"淺草墨田", name:"今戶神社", addr:"東京都台東區今戶 1-5-22", hours:"境內自由參拜；社務所約 09:00–17:00", closed:"無休", note:"招財貓發源地，姻緣御守有名" },
    { area:"tokyo", cat:"淺草墨田", name:"淺草花屋敷", addr:"東京都台東區淺草 2-28-1", hours:"約 10:00–18:00（冬季可能提早）", closed:"不定休", note:"日本最古老的遊樂園" },
    { area:"tokyo", cat:"淺草墨田", name:"東京晴空塔", addr:"東京都墨田區押上 1-1-2", hours:"約 10:00–22:00", closed:"無休", note:"建議線上購票" },
    { area:"tokyo", cat:"淺草墨田", name:"墨田水族館（すみだ水族館）", addr:"東京都墨田區押上 1-1-2 晴空塔城 Solamachi 5F・6F", hours:"約 10:00–20:00（依日期）", closed:"無休", note:"企鵝與水母區很受歡迎" },
    { area:"tokyo", cat:"淺草墨田", name:"墨田江戶切子館", addr:"墨田區內（請用 Google 地圖搜尋「すみだ江戸切子館」確認）", hours:"請確認官網", closed:"請確認官網", note:"可體驗江戶切子玻璃工藝，地址我沒把握" },
    { area:"tokyo", cat:"淺草墨田", name:"兩國國技館", addr:"東京都墨田區橫網 1-3-28", hours:"相撲博物館約 10:00–16:30；比賽依場次", closed:"博物館週末、假日休（場所期間除外）", note:"1 月為初場所，預計 1/10–1/24，需提早訂票" },
    { area:"tokyo", cat:"淺草墨田", name:"江戶東京博物館", addr:"東京都墨田區橫網 1-4-1", hours:"請確認官網", closed:"請確認官網", note:"整修閉館後預計 2026 年重新開館，行前務必確認" },
    { area:"tokyo", cat:"淺草墨田", name:"柴又帝釋天參道", addr:"東京都葛飾區柴又 7-10-3（題經寺）", hours:"參道店家約 10:00–17:00；雕刻畫廊約 09:00–16:00", closed:"依店家", note:"《男人真命苦》舞台，昭和風老街" },
    { area:"tokyo", cat:"淺草墨田", name:"龜戶香取神社", addr:"東京都江東區龜戶 3-57-7", hours:"境內自由參拜；社務所約 09:00–17:00", closed:"無休", note:"勝運神社，可順遊龜戶天神社" },

    /* ───────── 東京：上野・文京・神樂坂 ───────── */
    { area:"tokyo", cat:"上野文京神樂坂", name:"上野恩賜公園", addr:"東京都台東區上野公園", hours:"約 05:00–23:00", closed:"無休", note:"園內有動物園與多間博物館" },
    { area:"tokyo", cat:"上野文京神樂坂", name:"上野動物園", addr:"東京都台東區上野公園 9-83", hours:"09:30–17:00（最後入園 16:00）", closed:"週一（年末年始另休）", note:"1/25 為週一，休園" },
    { area:"tokyo", cat:"上野文京神樂坂", name:"上野阿美橫丁", addr:"東京都台東區上野 4 丁目", hours:"約 10:00–20:00（依店家）", closed:"依店家", note:"零食、藥妝、海鮮乾貨" },
    { area:"tokyo", cat:"上野文京神樂坂", name:"國立西洋美術館", addr:"東京都台東區上野公園 7-7", hours:"約 09:30–17:30（週五、六延長）", closed:"週一", note:"世界遺產建築（柯比意設計）" },
    { area:"tokyo", cat:"上野文京神樂坂", name:"國立科學博物館", addr:"東京都台東區上野公園 7-20", hours:"09:00–17:00（最後入館 16:30）", closed:"週一", note:"恐龍化石與大藍鯨標本" },
    { area:"tokyo", cat:"上野文京神樂坂", name:"東京國立博物館", addr:"東京都台東區上野公園 13-9", hours:"約 09:30–17:00（週五、六可能延長）", closed:"週一", note:"日本最大規模的藝術與文物收藏" },
    { area:"tokyo", cat:"上野文京神樂坂", name:"根津神社", addr:"東京都文京區根津 1-28-9", hours:"約 06:00–17:00", closed:"無休", note:"千本鳥居，春季杜鵑名所" },
    { area:"tokyo", cat:"上野文京神樂坂", name:"谷中啤酒屋（谷中ビアホール）", addr:"東京都台東區谷中 3 丁目（請用 Google 地圖確認）", hours:"請確認官網", closed:"請確認官網", note:"我無法確認目前是否仍營業與確切地址" },
    { area:"tokyo", cat:"上野文京神樂坂", name:"RED° E-SAUNA UENO", addr:"上野站周邊（請用 Google 地圖確認）", hours:"請確認官網", closed:"請確認官網", note:"桑拿設施，地址我沒把握，需預約" },
    { area:"tokyo", cat:"上野文京神樂坂", name:"東京巨蛋城（含遊樂設施）", addr:"東京都文京區後樂 1-3-61", hours:"遊樂設施約 10:00–21:00（依日期）", closed:"無休", note:"冬季有燈飾，設施可能個別休息" },
    { area:"tokyo", cat:"上野文京神樂坂", name:"東京巨蛋天然溫泉 SPA LaQua", addr:"東京都文京區春日 1-1-1", hours:"約 11:00–翌日 09:00", closed:"依官網", note:"都心溫泉，有刺青規定請先確認" },
    { area:"tokyo", cat:"上野文京神樂坂", name:"小石川後樂園", addr:"東京都文京區後樂 1-6-6", hours:"09:00–17:00（最後入園 16:30）", closed:"年末年始（12/29–1/1）", note:"江戶初期大名庭園" },
    { area:"tokyo", cat:"上野文京神樂坂", name:"六義園", addr:"東京都文京區本駒込 6-16-3", hours:"09:00–17:00（最後入園 16:30）", closed:"年末年始（12/29–1/1）", note:"春賞垂櫻、秋賞紅葉；冬季較安靜" },
    { area:"tokyo", cat:"上野文京神樂坂", name:"湯島天滿宮（湯島天神）", addr:"東京都文京區湯島 3-30-1", hours:"約 06:00–20:00", closed:"無休", note:"學問之神，1–2 月梅花開始綻放" },
    { area:"tokyo", cat:"上野文京神樂坂", name:"東京大神宮", addr:"東京都千代田區富士見 2-4-1", hours:"約 06:00–21:00", closed:"無休", note:"姻緣御守有名，假日常排隊" },
    { area:"tokyo", cat:"上野文京神樂坂", name:"神樂坂", addr:"東京都新宿區神樂坂 1–6 丁目", hours:"店家約 11:00–22:00", closed:"依店家", note:"石板小巷、法式餐館與和菓子店" },

    /* ───────── 東京：東京站・銀座・秋葉原 ───────── */
    { area:"tokyo", cat:"東京站銀座秋葉原", name:"東京車站（丸之內站舍）", addr:"東京都千代田區丸之內 1-9-1", hours:"站體全天；周邊設施依店家", closed:"無休", note:"紅磚站舍夜間點燈很美" },
    { area:"tokyo", cat:"東京站銀座秋葉原", name:"東京車站一番街", addr:"東京都千代田區丸之內 1-9-1 東京車站八重洲口地下", hours:"商店約 10:00–20:30；餐廳約 11:00–22:00", closed:"依店家", note:"拉麵街、動漫角色街" },
    { area:"tokyo", cat:"東京站銀座秋葉原", name:"KITTE 丸之內", addr:"東京都千代田區丸之內 2-7-2", hours:"商店約 11:00–21:00（週日、假日較早）", closed:"依館方公告", note:"6F 屋上庭園可眺望東京車站" },
    { area:"tokyo", cat:"東京站銀座秋葉原", name:"丸之內仲通", addr:"東京都千代田區丸之內 1–3 丁目", hours:"通道全天；店家約 11:00–21:00", closed:"依店家", note:"銀杏行道樹，冬季有燈飾" },
    { area:"tokyo", cat:"東京站銀座秋葉原", name:"丸之內燈飾（Marunouchi Illumination）", addr:"東京都千代田區丸之內仲通", hours:"通常 11 月中旬–2 月中旬，約 17:00–23:00", closed:"依年度公告", note:"請確認當年度結束日" },
    { area:"tokyo", cat:"東京站銀座秋葉原", name:"皇居外苑", addr:"東京都千代田區皇居外苑 1-1", hours:"全天開放", closed:"無休", note:"二重橋、櫻田門，慢跑與散步名所" },
    { area:"tokyo", cat:"東京站銀座秋葉原", name:"皇居東御苑", addr:"東京都千代田區千代田 1-1", hours:"冬季約 09:00–16:00（最後入園 15:30）", closed:"週一、週五", note:"免費參觀，天守台遺跡" },
    { area:"tokyo", cat:"東京站銀座秋葉原", name:"靖國神社", addr:"東京都千代田區九段北 3-1-1", hours:"冬季約 06:00–17:00", closed:"無休", note:"遊就館另有開放時間與門票" },
    { area:"tokyo", cat:"東京站銀座秋葉原", name:"銀座", addr:"東京都中央區銀座 1–8 丁目", hours:"店家約 11:00–20:00", closed:"依店家", note:"百貨與旗艦店集中" },
    { area:"tokyo", cat:"東京站銀座秋葉原", name:"GINZA SIX", addr:"東京都中央區銀座 6-10-1", hours:"商店約 10:30–20:30；餐廳約 11:00–23:30", closed:"不定休", note:"屋上庭園、蔦屋書店" },
    { area:"tokyo", cat:"東京站銀座秋葉原", name:"歌舞伎座", addr:"東京都中央區銀座 4-12-15", hours:"公演約 11:00 與 16:30 兩場（依劇目）", closed:"依公演日程", note:"可買單幕票，5F 有歌舞伎藝廊" },
    { area:"tokyo", cat:"東京站銀座秋葉原", name:"築地場外市場", addr:"東京都中央區築地 4 丁目", hours:"約 05:00–14:00（依店家）", closed:"週日、國定假日、部分週三", note:"早點去，中午前多數店家收攤" },
    { area:"tokyo", cat:"東京站銀座秋葉原", name:"日本橋", addr:"東京都中央區日本橋 1 丁目", hours:"橋體全天；周邊店家約 10:00–20:00", closed:"依店家", note:"日本道路原點，COREDO 商場在旁" },
    { area:"tokyo", cat:"東京站銀座秋葉原", name:"秋葉原電器街", addr:"東京都千代田區外神田 1 丁目（秋葉原站周邊）", hours:"店家約 10:00–20:00", closed:"依店家", note:"電器、動漫、遊戲，部分店家有免稅" },
    { area:"tokyo", cat:"東京站銀座秋葉原", name:"AKB48 劇場", addr:"東京都千代田區外神田 4-3-3 唐吉訶德 8F", hours:"依公演日程", closed:"依公演日程", note:"觀賞公演需抽選" },

    /* ───────── 東京：台場・豐洲・品川 ───────── */
    { area:"tokyo", cat:"台場豐洲品川", name:"台場海濱公園（お台場海浜公園）", addr:"東京都港區台場 1-4-1", hours:"園區全天開放", closed:"無休", note:"可看彩虹大橋夜景與自由女神像" },
    { area:"tokyo", cat:"台場豐洲品川", name:"彩虹大橋", addr:"東京都港區海岸 3 丁目至台場", hours:"遊步道冬季約 10:00–18:00", closed:"每月第 3 個週一等（以官網為準）", note:"步行需從芝浦側或台場側入口" },
    { area:"tokyo", cat:"台場豐洲品川", name:"台場購物中心（DiverCity Tokyo Plaza 等）", addr:"東京都江東區青海 1-1-10", hours:"商店約 10:00–21:00；餐廳約 11:00–22:00", closed:"依館方公告", note:"實物大鋼彈立像在此" },
    { area:"tokyo", cat:"台場豐洲品川", name:"東京 JOYPOLIS", addr:"東京都港區台場 1-6-1 DECKS Tokyo Beach 3F–5F", hours:"約 10:00–20:00（依日期）", closed:"依官網", note:"室內遊樂設施" },
    { area:"tokyo", cat:"台場豐洲品川", name:"沉浸式堡壘東京（イマーシブ・フォート東京）", addr:"東京都江東區青海 1-1-10 Venus Fort 內", hours:"請確認官網", closed:"請確認官網", note:"請先確認是否仍營運" },
    { area:"tokyo", cat:"台場豐洲品川", name:"富士電視台本社", addr:"東京都港區台場 2-4-8", hours:"球體展望室約 10:00–18:00（依官網）", closed:"週一（依官網）", note:"球體造型建築" },
    { area:"tokyo", cat:"台場豐洲品川", name:"日本科學未來館", addr:"東京都江東區青海 2-3-6", hours:"10:00–17:00（最後入館 16:30）", closed:"週二", note:"機器人與宇宙展示" },
    { area:"tokyo", cat:"台場豐洲品川", name:"豐洲市場", addr:"東京都江東區豐洲 6-6-1", hours:"參觀通道約 05:00–15:00；店家依營運", closed:"週日、假日、部分週三", note:"鮪魚拍賣參觀需確認開放狀態" },
    { area:"tokyo", cat:"台場豐洲品川", name:"豐洲千客萬來", addr:"東京都江東區豐洲 6-5-1", hours:"商店約 10:00–18:00；溫泉設施 24 小時", closed:"依設施", note:"江戶風美食街與溫泉" },
    { area:"tokyo", cat:"台場豐洲品川", name:"teamLab Planets TOKYO", addr:"東京都江東區豐洲 6-1-16", hours:"約 09:00–22:00（依日期變動）", closed:"不定休", note:"須事先預約，需赤腳入場" },
    { area:"tokyo", cat:"台場豐洲品川", name:"Small Worlds TOKYO", addr:"東京都江東區有明 1-3-33", hours:"約 09:00–20:00（依日期）", closed:"依官網", note:"大型微縮模型主題館" },
    { area:"tokyo", cat:"台場豐洲品川", name:"月島文字燒街（西仲通商店街）", addr:"東京都中央區月島 3 丁目", hours:"約 11:30–22:00（依店家）", closed:"依店家", note:"沿街約數十家文字燒店" },
    { area:"tokyo", cat:"台場豐洲品川", name:"Maxell Aqua Park 品川", addr:"東京都港區高輪 4-10-30 品川王子大飯店內", hours:"約 10:00–20:00（依日期）", closed:"依官網", note:"海豚秀與夜間燈光表演" },
    { area:"tokyo", cat:"台場豐洲品川", name:"屋形船（遊船晚餐）", addr:"淺草、日之出、品川等多處乘船點", hours:"多為夜間場次，需預約", closed:"依船公司", note:"冬季較少場次，建議提早預約" },

    /* ───────── 東京：六本木・東京鐵塔 ───────── */
    { area:"tokyo", cat:"六本木東京鐵塔", name:"東京鐵塔", addr:"東京都港區芝公園 4-2-8", hours:"大展望台約 09:00–23:00（最後入場 22:30）", closed:"無休", note:"建議線上購票" },
    { area:"tokyo", cat:"六本木東京鐵塔", name:"RED° TOKYO TOWER", addr:"東京都港區芝公園 4-2-8 東京鐵塔內", hours:"約 10:00–22:00（依設施）", closed:"依官網", note:"室內娛樂設施" },
    { area:"tokyo", cat:"六本木東京鐵塔", name:"增上寺", addr:"東京都港區芝公園 4-7-35", hours:"約 09:00–17:00", closed:"無休", note:"可拍到東京鐵塔與寺院同框" },
    { area:"tokyo", cat:"六本木東京鐵塔", name:"六本木 Hills", addr:"東京都港區六本木 6-10-1", hours:"商店約 11:00–21:00；餐廳約 11:00–23:00", closed:"依館方公告", note:"毛利花園、蜘蛛雕塑" },
    { area:"tokyo", cat:"六本木東京鐵塔", name:"東京 City View（六本木 Hills 展望台）", addr:"東京都港區六本木 6-10-1 森大廈 52F", hours:"約 10:00–22:00（最後入場 21:00）", closed:"依官網", note:"有露天天空甲板另需確認" },
    { area:"tokyo", cat:"六本木東京鐵塔", name:"teamLab Borderless", addr:"東京都港區虎之門 5-8-1 麻布台 Hills Garden Plaza B", hours:"約 10:00–19:00（依日期）", closed:"依官網", note:"須事先預約" },
    { area:"tokyo", cat:"六本木東京鐵塔", name:"國立新美術館", addr:"東京都港區六本木 7-22-2", hours:"10:00–18:00（部分展期延長）", closed:"週二", note:"黑川紀章設計的曲面建築" },
    { area:"tokyo", cat:"六本木東京鐵塔", name:"東京 Midtown", addr:"東京都港區赤坂 9-7-1", hours:"商店約 11:00–21:00；餐廳約 11:00–23:00", closed:"依館方公告", note:"冬季有燈飾（通常至 2 月中）" },
    { area:"tokyo", cat:"六本木東京鐵塔", name:"六本木櫸坂燈飾（けやき坂イルミネーション）", addr:"東京都港區六本木 6 丁目 けやき坂通り", hours:"通常 11 月中旬–12/25，約 17:00–23:00", closed:"依年度公告", note:"1 月通常已結束，請確認" },

    /* ───────── 東京：澀谷・原宿・下北 ───────── */
    { area:"tokyo", cat:"澀谷原宿下北", name:"SHIBUYA SKY", addr:"東京都澀谷區澀谷 2-24-12 澀谷 SCRAMBLE SQUARE", hours:"約 10:00–22:30", closed:"不定休", note:"夕陽時段熱門，建議提早預約" },
    { area:"tokyo", cat:"澀谷原宿下北", name:"MIYASHITA PARK", addr:"東京都澀谷區神宮前 6-20-10", hours:"商店約 11:00–21:00；餐廳約 11:00–23:00", closed:"依館方公告", note:"屋頂公園與潮流店" },
    { area:"tokyo", cat:"澀谷原宿下北", name:"澀谷 Stream", addr:"東京都澀谷區澀谷 3-21-3", hours:"商店約 10:00–21:00", closed:"依館方公告", note:"澀谷川畔步道" },
    { area:"tokyo", cat:"澀谷原宿下北", name:"貓街（キャットストリート）", addr:"東京都澀谷區神宮前 6 丁目", hours:"店家約 11:00–20:00", closed:"依店家", note:"原宿至澀谷間的潮流小徑" },
    { area:"tokyo", cat:"澀谷原宿下北", name:"表參道 Hills", addr:"東京都澀谷區神宮前 4-12-10", hours:"商店約 11:00–21:00；餐廳約 11:00–23:00", closed:"不定休", note:"安藤忠雄設計的螺旋斜坡建築" },
    { area:"tokyo", cat:"澀谷原宿下北", name:"表參道咖啡廳巡禮", addr:"東京都澀谷區神宮前 3–5 丁目", hours:"多數約 08:00–20:00（依店家）", closed:"依店家", note:"熱門店週末常排隊" },
    { area:"tokyo", cat:"澀谷原宿下北", name:"竹下通", addr:"東京都澀谷區神宮前 1 丁目", hours:"店家約 10:00–20:00", closed:"依店家", note:"可麗餅與潮流小物" },
    { area:"tokyo", cat:"澀谷原宿下北", name:"明治神宮", addr:"東京都澀谷區代代木神園町 1-1", hours:"日出至日落（1 月約 06:40–16:20）", closed:"無休", note:"從原宿站步行約 1 分" },
    { area:"tokyo", cat:"澀谷原宿下北", name:"代代木公園", addr:"東京都澀谷區代代木神園町 2-1", hours:"全天開放", closed:"無休", note:"晴天適合散步，週末有活動" },
    { area:"tokyo", cat:"澀谷原宿下北", name:"惠比壽花園廣場", addr:"東京都澀谷區惠比壽 4-20", hours:"商店約 11:00–20:00；餐廳依店家", closed:"依店家", note:"冬季有巴卡拉水晶吊燈燈飾（請確認期間）" },
    { area:"tokyo", cat:"澀谷原宿下北", name:"下北線路街", addr:"東京都世田谷區代田 2 丁目至北澤 3 丁目", hours:"店家約 11:00–21:00", closed:"依店家", note:"舊鐵路用地改建的商店街" },

    /* ───────── 東京：新宿・池袋 ───────── */
    { area:"tokyo", cat:"新宿池袋", name:"新宿御苑", addr:"東京都新宿區內藤町 11", hours:"約 09:00–16:00（最後入園 15:30）", closed:"週一", note:"冬季溫室與庭園較安靜" },
    { area:"tokyo", cat:"新宿池袋", name:"東京都廳展望室", addr:"東京都新宿區西新宿 2-8-1", hours:"北展望室約 09:30–22:00；南展望室約 09:30–17:30", closed:"北：第 2、4 週一；南：第 1、3 週一", note:"免費，可看富士山（天氣佳時）" },
    { area:"tokyo", cat:"新宿池袋", name:"東急歌舞伎町 Tower", addr:"東京都新宿區歌舞伎町 1-29-1", hours:"依設施（餐飲約 11:00–23:00）", closed:"依設施", note:"複合娛樂設施，需分別確認" },
    { area:"tokyo", cat:"新宿池袋", name:"武士餐廳（サムライレストラン）", addr:"東京都新宿區歌舞伎町 1-7-1", hours:"依場次，需預約", closed:"依官網", note:"表演秀餐廳，請確認目前營運情況" },
    { area:"tokyo", cat:"新宿池袋", name:"LUMINE the よしもと", addr:"東京都新宿區新宿 3-38-2 LUMINE 新宿 2・7F", hours:"依公演日程", closed:"依公演日程", note:"吉本興業劇場，以日語表演為主" },
    { area:"tokyo", cat:"新宿池袋", name:"新大久保 韓國城", addr:"東京都新宿區百人町 1-2 丁目", hours:"店家約 10:00–22:00", closed:"依店家", note:"韓式小吃與美妝" },
    { area:"tokyo", cat:"新宿池袋", name:"新宿 Minami Lumi 燈飾", addr:"東京都新宿站南口周邊", hours:"通常 11 月–2 月，日落後點燈", closed:"依年度公告", note:"請確認當年度日期" },
    { area:"tokyo", cat:"新宿池袋", name:"池袋 Sunshine 水族館", addr:"東京都豐島區東池袋 3-1 Sunshine City 屋上", hours:"約 10:00–20:00（依季節）", closed:"無休", note:"空中企鵝與水獺很受歡迎" },

    /* ───────── 近郊・自然 ───────── */
    { area:"tokyo", cat:"近郊自然", name:"三鷹之森吉卜力美術館", addr:"東京都三鷹市下連雀 1-1-83", hours:"10:00–18:00（日期指定入場）", closed:"週二（另有休館日）", note:"必須事先購買指定日期門票" },
    { area:"tokyo", cat:"近郊自然", name:"井之頭恩賜公園", addr:"東京都武藏野市御殿山 1-18-31", hours:"全天開放", closed:"無休", note:"可與吉卜力美術館同日安排" },
    { area:"tokyo", cat:"近郊自然", name:"深大寺", addr:"東京都調布市深大寺元町 5-15-1", hours:"境內約 09:00–17:00；蕎麥麵店約 10:30–17:00", closed:"依店家", note:"東京第二古老寺院，以蕎麥麵聞名" },
    { area:"tokyo", cat:"近郊自然", name:"Sanrio Puroland（三麗鷗彩虹樂園）", addr:"東京都多摩市落合 1-31", hours:"約 10:00–17:00（週末可能延長）", closed:"不定休", note:"建議事先購票" },
    { area:"tokyo", cat:"近郊自然", name:"華納兄弟哈利波特影城東京", addr:"東京都練馬區春日町 1-1-7", hours:"約 09:00–19:00（依場次）", closed:"不定休", note:"採完全預約制" },
    { area:"tokyo", cat:"近郊自然", name:"石神井公園", addr:"東京都練馬區石神井台 1-26", hours:"全天開放", closed:"無休", note:"池畔散步" },
    { area:"tokyo", cat:"近郊自然", name:"等等力溪谷", addr:"東京都世田谷區等等力 1-22", hours:"全天開放（建議白天前往）", closed:"無休", note:"都心中的天然溪谷步道" },
    { area:"tokyo", cat:"近郊自然", name:"自由之丘 La Vita", addr:"東京都目黑區自由之丘 1-9-8", hours:"約 11:00–20:00（依店家）", closed:"依店家", note:"威尼斯風格街景" },
    { area:"tokyo", cat:"近郊自然", name:"葛西臨海公園", addr:"東京都江戶川區臨海町 6-2", hours:"全天開放", closed:"無休", note:"摩天輪與海景" },
    { area:"tokyo", cat:"近郊自然", name:"葛西臨海水族園", addr:"東京都江戶川區臨海町 6-2-3", hours:"請確認官網", closed:"請確認官網", note:"已閉館重建，預計數年後重新開幕，目前無法參觀" },
    { area:"tokyo", cat:"近郊自然", name:"昭和紀念公園", addr:"東京都立川市綠町 3173", hours:"冬季約 09:30–16:30", closed:"年末年始等（依官網）", note:"冬季也有燈飾與梅花" },
    { area:"tokyo", cat:"近郊自然", name:"高尾山", addr:"東京都八王子市高尾町 2205（纜車清瀧站）", hours:"纜車約 08:00–17:00（依季節）；登山道全天", closed:"纜車定期檢修日除外", note:"冬季山路可能結冰，需防滑" },
    { area:"tokyo", cat:"近郊自然", name:"日原鐘乳洞", addr:"東京都西多摩郡奧多摩町日原 1052", hours:"冬季約 09:00–16:30", closed:"年末年始等（依官網）", note:"洞內低溫，交通較不便" },
    { area:"tokyo", cat:"近郊自然", name:"拂澤瀑布（払沢の滝）", addr:"東京都西多摩郡檜原村 払沢", hours:"全天開放（建議白天）", closed:"無休", note:"冬季有機會看到結冰" },
    { area:"tokyo", cat:"近郊自然", name:"奧多摩", addr:"東京都西多摩郡奧多摩町", hours:"依景點", closed:"依景點", note:"登山與溪谷，建議另安排一整天" },
    { area:"tokyo", cat:"近郊自然", name:"鳩之巢溪谷（鳩ノ巣渓谷）", addr:"東京都西多摩郡奧多摩町鳩ノ巣", hours:"全天開放（建議白天）", closed:"無休", note:"紅葉名所，冬季較冷清" },
    { area:"tokyo", cat:"近郊自然", name:"讀賣樂園（よみうりランド）", addr:"東京都稻城市矢野口 4015-1", hours:"遊樂園約 10:00–20:00；Jewellumination 日落後點燈", closed:"依官網", note:"燈飾通常持續到春季" },

    /* ───────── 季節限定（本次 1 月不適用） ───────── */
    { area:"tokyo", cat:"季節限定", name:"千鳥淵（櫻花）", addr:"東京都千代田區九段南 2 丁目 千鳥淵綠道", hours:"全天開放；夜櫻約 18:00–21:00", closed:"無休", note:"櫻花季約 3 月底至 4 月初，本次不適用" },
    { area:"tokyo", cat:"季節限定", name:"目黑川（櫻花）", addr:"東京都目黑區・品川區 目黑川沿岸", hours:"全天開放", closed:"無休", note:"櫻花季約 3 月底至 4 月初，本次不適用" },
    { area:"tokyo", cat:"季節限定", name:"隅田川花火大會", addr:"東京都隅田川 淺草・櫻橋周邊", hours:"通常 7 月最後週六 19:00 左右", closed:"一年一次", note:"夏季限定，本次不適用" },
    { area:"tokyo", cat:"季節限定", name:"神宮外苑銀杏並木", addr:"東京都新宿區霞丘町（神宮外苑）", hours:"全天開放", closed:"無休", note:"銀杏約 11 月下旬至 12 月上旬，本次不適用" },
    { area:"tokyo", cat:"季節限定", name:"東京灣納涼船", addr:"東京都港區海岸 1-12-2（竹芝客船碼頭）", hours:"夏季約 19:00–21:00", closed:"依營運季", note:"夏季限定，本次不適用" },
    { area:"tokyo", cat:"季節限定", name:"小笠原諸島", addr:"東京都小笠原村（竹芝港搭「小笠原丸」約 24 小時）", hours:"依船班", closed:"船班約每週 1 班", note:"需至少 6 天行程，本次不適合" },
    { area:"tokyo", cat:"季節限定", name:"伊豆七島", addr:"東京都（大島、新島等，竹芝港搭船）", hours:"依船班", closed:"依船班", note:"需另外安排行程，本次不適合" }
  ],

  food: [
    /* ───── 長野 ───── */
    { area:"nagano", cat:"其他", price:1, name:"八方尾根雪場內餐廳", addr:"長野縣北安曇郡白馬村八方（各纜車站周邊）", hours:"約 10:30–15:00", closed:"雪季無休", note:"滑雪日午餐最方便" },
    { area:"nagano", cat:"其他", price:1, name:"MIDORI 長野（車站百貨餐廳）", addr:"長野縣長野市南千歲 1-22-6", hours:"依店家，約 11:00–21:00", closed:"依店家", note:"信州蕎麥麵、伴手禮集中" },

    /* ───── 東京：原有 ───── */
    { area:"tokyo", cat:"鍋物", price:3, name:"淺草今半 本店（壽喜燒）", addr:"東京都台東區西淺草 3-1-12", hours:"約 11:30–21:30", closed:"不定休", note:"建議預約" },
    { area:"tokyo", cat:"天婦羅", price:2, name:"大黑家天麩羅（天丼）", addr:"東京都台東區淺草 1-38-10", hours:"約 11:00–20:30", closed:"不定休", note:"用餐時段常排隊" },
    { area:"tokyo", cat:"壽司", price:3, name:"壽司三昧 本店", addr:"東京都中央區築地 4-11-9", hours:"24 小時", closed:"無休", note:"築地早餐好選擇" },
    { area:"tokyo", cat:"麵類", price:1, name:"一蘭拉麵 新宿中央東口店", addr:"東京都新宿區新宿 3-34-11 B1F", hours:"24 小時", closed:"無休", note:"深夜也能吃" },

    /* ───── 東京：平價～中價 ───── */
    { area:"tokyo", cat:"麵類", price:1, name:"うどん 丸香（烏龍麵）", addr:"東京都千代田區神田小川町 3-16", hours:H.noodle, closed:C.unk, note:"烏龍麵，神保町人氣店，用餐時段常排隊" },
    { area:"tokyo", cat:"麵類", price:1, name:"柴崎亭 つつじヶ丘本店", addr:"調布市・つつじヶ丘（地址請用地圖確認）", hours:H.noodle, closed:C.unk, note:"拉麵、沾麵" },
    { area:"tokyo", cat:"麵類", price:1, name:"文殊 成増店（もんじゅ）", addr:"板橋區・成增（地址請用地圖確認）", hours:H.noodle, closed:C.unk, note:"蕎麥麵" },
    { area:"tokyo", cat:"麵類", price:1, name:"麺屋 はやしまる", addr:"（地址請用地圖確認）", hours:H.noodle, closed:C.unk, note:"拉麵、沾麵" },
    { area:"tokyo", cat:"麵類", price:2, name:"麓屋 京王プラザホテル", addr:"東京都新宿區西新宿 2-2-1 京王廣場飯店內", hours:H.noodle, closed:C.unk, note:"蕎麥麵、日本料理、豬肉涮涮鍋" },
    { area:"tokyo", cat:"豬排・炸物", price:2, name:"銀座かつかみ（豬排）", addr:"銀座（地址請用地圖確認）", hours:H.tonkatsu, closed:C.unk, note:"豬排" },

    { area:"tokyo", cat:"居酒屋", price:2, name:"こま（居酒屋）", addr:"（地址請用地圖確認）", hours:H.izakaya, closed:C.unk, note:"居酒屋" },
    { area:"tokyo", cat:"居酒屋", price:2, name:"やまかし 国分寺店", addr:"國分寺（地址請用地圖確認）", hours:H.izakaya, closed:C.unk, note:"居酒屋" },
    { area:"tokyo", cat:"居酒屋", price:2, name:"全席個室 楽蔵 神田駅前店", addr:"神田站前（地址請用地圖確認）", hours:H.izakaya, closed:C.unk, note:"居酒屋、燒鳥、鍋物，全包廂" },
    { area:"tokyo", cat:"居酒屋", price:2, name:"なごやめし・地酒 名古屋バル 渋谷店", addr:"澀谷（地址請用地圖確認）", hours:H.izakaya, closed:C.unk, note:"居酒屋、鄉土料理、海鮮（名古屋飯）" },
    { area:"tokyo", cat:"居酒屋", price:2, name:"れんや 四ツ谷店", addr:"四谷（地址請用地圖確認）", hours:H.izakaya, closed:C.unk, note:"居酒屋、海鮮、日本酒吧" },
    { area:"tokyo", cat:"居酒屋", price:2, name:"47都道府県の日本酒勢揃い 富士喜商店 池袋本店", addr:"池袋（地址請用地圖確認）", hours:H.izakaya, closed:C.unk, note:"居酒屋、日本酒吧、海鮮" },
    { area:"tokyo", cat:"居酒屋", price:2, name:"銀座じゃのめ 銀座三丁目店", addr:"銀座三丁目（地址請用地圖確認）", hours:H.izakaya, closed:C.unk, note:"居酒屋、燒鳥、日本酒吧" },
    { area:"tokyo", cat:"居酒屋", price:2, name:"凛月 新宿店", addr:"新宿（地址請用地圖確認）", hours:H.izakaya, closed:C.unk, note:"居酒屋、鄉土料理、內臟鍋" },
    { area:"tokyo", cat:"居酒屋", price:2, name:"京の里久 上野店", addr:"上野（地址請用地圖確認）", hours:H.izakaya, closed:C.unk, note:"居酒屋、燒鳥、牛舌" },
    { area:"tokyo", cat:"居酒屋", price:2, name:"浅草 ASA虎", addr:"淺草（地址請用地圖確認）", hours:H.izakaya, closed:C.unk, note:"居酒屋、海鮮、壽司" },
    { area:"tokyo", cat:"居酒屋", price:2, name:"日本酒海鮮 居酒屋 牡蠣かき屋 赤羽店", addr:"赤羽（地址請用地圖確認）", hours:H.izakaya, closed:C.unk, note:"居酒屋、牡蠣、日本酒吧" },
    { area:"tokyo", cat:"居酒屋", price:2, name:"日本橋 うお･希", addr:"日本橋（地址請用地圖確認）", hours:H.izakaya, closed:C.unk, note:"居酒屋、海鮮、關東煮" },
    { area:"tokyo", cat:"居酒屋", price:2, name:"米と魚 さかなさま 日本橋茅場町店", addr:"日本橋茅場町（地址請用地圖確認）", hours:H.izakaya, closed:C.unk, note:"居酒屋、日本酒吧、海鮮" },
    { area:"tokyo", cat:"居酒屋", price:2, name:"かぶきんとん 恵比寿", addr:"惠比壽（地址請用地圖確認）", hours:H.izakaya, closed:C.unk, note:"居酒屋、肉料理、內臟鍋" },
    { area:"tokyo", cat:"居酒屋", price:2, name:"北海道物産 吉祥寺", addr:"吉祥寺（地址請用地圖確認）", hours:H.izakaya, closed:C.unk, note:"居酒屋、海鮮、日本酒吧" },
    { area:"tokyo", cat:"居酒屋", price:2, name:"個室ダイニング ウメ子の家 有楽町駅前店", addr:"有樂町站前・銀座（地址請用地圖確認）", hours:H.izakaya, closed:C.unk, note:"居酒屋，包廂" },

    { area:"tokyo", cat:"燒鳥・串燒", price:2, name:"鳥道酒場 赤羽店", addr:"赤羽（地址請用地圖確認）", hours:H.yakitori, closed:C.unk, note:"居酒屋、燒鳥、海鮮" },
    { area:"tokyo", cat:"燒鳥・串燒", price:2, name:"串むすび・博 中目黒", addr:"中目黑（地址請用地圖確認）", hours:H.yakitori, closed:C.unk, note:"居酒屋、燒鳥、炸串" },
    { area:"tokyo", cat:"燒鳥・串燒", price:2, name:"逢鳥", addr:"（地址請用地圖確認）", hours:H.yakitori, closed:C.unk, note:"燒鳥、雞肉料理、居酒屋" },
    { area:"tokyo", cat:"燒鳥・串燒", price:2, name:"焼鳥IPPON⁺ Tokyo", addr:"（地址請用地圖確認）", hours:H.yakitori, closed:C.unk, note:"居酒屋、燒鳥、吃到飽" },
    { area:"tokyo", cat:"燒鳥・串燒", price:2, name:"炭火焼鳥 ももたろう 恵比寿店", addr:"惠比壽（地址請用地圖確認）", hours:H.yakitori, closed:C.unk, note:"燒鳥、居酒屋、餐酒館" },

    { area:"tokyo", cat:"燒肉・鐵板", price:2, name:"焼肉食べ放題ブラックホール 池袋東口店", addr:"池袋東口（地址請用地圖確認）", hours:H.yakiniku, closed:C.unk, note:"燒肉吃到飽" },
    { area:"tokyo", cat:"燒肉・鐵板", price:2, name:"炭火焼ホルモンぐう 池袋はなれ", addr:"池袋（地址請用地圖確認）", hours:H.yakiniku, closed:C.unk, note:"燒肉、內臟、居酒屋" },
    { area:"tokyo", cat:"燒肉・鐵板", price:2, name:"鉄板Diner JAKEN 新宿店", addr:"新宿（地址請用地圖確認）", hours:H.yakiniku, closed:C.unk, note:"牛排、鐵板燒、漢堡排" },
    { area:"tokyo", cat:"燒肉・鐵板", price:2, name:"土蛍 二子玉川店", addr:"二子玉川（地址請用地圖確認）", hours:H.yakiniku, closed:C.unk, note:"文字燒、大阪燒、燒肉" },
    { area:"tokyo", cat:"燒肉・鐵板", price:3, name:"赤坂 らいもん", addr:"赤坂（地址請用地圖確認）", hours:H.yakiniku, closed:C.unk, note:"燒肉、內臟" },

    { area:"tokyo", cat:"鍋物", price:3, name:"花大根", addr:"（地址請用地圖確認）", hours:H.hotpot, closed:C.unk, note:"涮涮鍋、壽喜燒" },

    { area:"tokyo", cat:"海鮮・日本料理", price:2, name:"Luv.Fish? 東京", addr:"（地址請用地圖確認）", hours:H.izakaya, closed:C.unk, note:"居酒屋、海鮮、海鮮丼" },
    { area:"tokyo", cat:"海鮮・日本料理", price:3, name:"割烹 船生", addr:"（地址請用地圖確認）", hours:H.kappo, closed:C.unk, note:"割烹料理" },
    { area:"tokyo", cat:"海鮮・日本料理", price:3, name:"赤坂 蟹江", addr:"赤坂（地址請用地圖確認）", hours:H.kappo, closed:C.unk, note:"日本料理、螃蟹、海鮮" },

    { area:"tokyo", cat:"天婦羅", price:3, name:"XEX ATAGO GREEN HILLS / tempura & sushi An", addr:"愛宕 Green Hills（港區，地址請用地圖確認）", hours:H.fine, closed:C.unk, note:"天婦羅、壽司、涮涮鍋" },

    { area:"tokyo", cat:"中華", price:1, name:"焼売のジョー 西武新宿店", addr:"西武新宿站周邊（地址請用地圖確認）", hours:H.chinese, closed:C.unk, note:"燒賣、居酒屋、飲茶點心" },
    { area:"tokyo", cat:"中華", price:2, name:"栄華楼 新館", addr:"（地區待確認，請用地圖確認是否在東京）", hours:H.chinese, closed:C.unk, note:"中華料理、居酒屋、拉麵" },
    { area:"tokyo", cat:"中華", price:2, name:"蓮香楼 銀座店", addr:"銀座（地址請用地圖確認）", hours:H.chinese, closed:C.unk, note:"飲茶點心、中華料理、居酒屋" },
    { area:"tokyo", cat:"中華", price:2, name:"健康中華 青蓮 六本木一丁目店", addr:"六本木一丁目（地址請用地圖確認）", hours:H.chinese, closed:C.unk, note:"中華料理、擔擔麵" },

    { area:"tokyo", cat:"義式・西餐", price:2, name:"Bistro Carnesio（ビストロ カルネジーオ）", addr:"（地址請用地圖確認）", hours:H.italian, closed:C.unk, note:"餐酒館" },
    { area:"tokyo", cat:"義式・西餐", price:2, name:"エルヴェッタ", addr:"（地址請用地圖確認）", hours:H.italian, closed:C.unk, note:"義式、義大利麵、居酒屋" },
    { area:"tokyo", cat:"義式・西餐", price:2, name:"俺のイタリアン 渋谷", addr:"澀谷（地址請用地圖確認）", hours:H.italian, closed:C.unk, note:"義式、披薩、酒吧" },
    { area:"tokyo", cat:"義式・西餐", price:2, name:"ワイン酒場 ウラッチェ！", addr:"（地址請用地圖確認）", hours:H.italian, closed:C.unk, note:"義式、披薩、葡萄酒吧" },
    { area:"tokyo", cat:"義式・西餐", price:2, name:"塊 ミートバル 銀座店", addr:"銀座（地址請用地圖確認）", hours:H.italian, closed:C.unk, note:"肉類餐酒館、牛排" },

    { area:"tokyo", cat:"其他", price:2, name:"ローカル渋谷", addr:"澀谷（地址請用地圖確認）", hours:H.izakaya, closed:C.unk, note:"居酒屋、亞洲料理、尼泊爾菜" },

    /* ───── 東京：高級 ───── */
    { area:"tokyo", cat:"壽司", price:4, name:"日本橋蛎殻町 すぎた", addr:"東京都中央區日本橋蛎殼町 1-33-6", hours:H.sushiHi, closed:C.hi, note:"壽司，高級預約制" },
    { area:"tokyo", cat:"壽司", price:4, name:"東麻布 天本", addr:"東麻布（地址請用地圖確認）", hours:H.sushiHi, closed:C.hi, note:"壽司，高級預約制" },
    { area:"tokyo", cat:"壽司", price:4, name:"鮨 さいとう", addr:"東京都港區六本木 1-4-5 Ark Hills South Tower 1F", hours:H.sushiHi, closed:C.hi, note:"壽司，極難預約" },
    { area:"tokyo", cat:"壽司", price:4, name:"鮨 あらい", addr:"（地址請用地圖確認）", hours:H.sushiHi, closed:C.hi, note:"壽司" },
    { area:"tokyo", cat:"壽司", price:4, name:"さわ田", addr:"（地址請用地圖確認）", hours:H.sushiHi, closed:C.hi, note:"壽司" },
    { area:"tokyo", cat:"壽司", price:4, name:"三谷", addr:"（地址請用地圖確認）", hours:H.sushiHi, closed:C.hi, note:"壽司" },
    { area:"tokyo", cat:"壽司", price:4, name:"鮨 なんば 日比谷", addr:"日比谷（地址請用地圖確認）", hours:H.sushiHi, closed:C.hi, note:"壽司" },
    { area:"tokyo", cat:"壽司", price:4, name:"島津", addr:"（地址請用地圖確認）", hours:H.sushiHi, closed:C.hi, note:"壽司" },
    { area:"tokyo", cat:"壽司", price:4, name:"鮨 尚充", addr:"（地址請用地圖確認）", hours:H.sushiHi, closed:C.hi, note:"壽司" },

    { area:"tokyo", cat:"海鮮・日本料理", price:4, name:"新ばし 星野", addr:"新橋（地址請用地圖確認）", hours:H.kappo, closed:C.hi, note:"日本料理" },
    { area:"tokyo", cat:"海鮮・日本料理", price:4, name:"松川", addr:"（地址請用地圖確認）", hours:H.kappo, closed:C.hi, note:"日本料理" },
    { area:"tokyo", cat:"海鮮・日本料理", price:4, name:"銀座 しのはら", addr:"銀座（地址請用地圖確認）", hours:H.kappo, closed:C.hi, note:"日本料理" },
    { area:"tokyo", cat:"海鮮・日本料理", price:4, name:"末冨", addr:"（地址請用地圖確認）", hours:H.kappo, closed:C.hi, note:"日本料理" },

    { area:"tokyo", cat:"天婦羅", price:4, name:"たきや", addr:"（地址請用地圖確認）", hours:H.fine, closed:C.hi, note:"天婦羅" },

    { area:"tokyo", cat:"燒鳥・串燒", price:3, name:"かさ原", addr:"（地址請用地圖確認）", hours:H.yakitori, closed:C.hi, note:"燒鳥，需預約" },
    { area:"tokyo", cat:"燒鳥・串燒", price:3, name:"鳥しき", addr:"（地址請用地圖確認）", hours:H.yakitori, closed:C.hi, note:"燒鳥，需預約" },

    { area:"tokyo", cat:"中華", price:4, name:"茶禅華", addr:"（地址請用地圖確認）", hours:H.fine, closed:C.hi, note:"中華料理" },

    { area:"tokyo", cat:"義式・西餐", price:3, name:"アカ（スペイン料理）", addr:"（地址請用地圖確認）", hours:H.fine, closed:C.unk, note:"西班牙料理" },
    { area:"tokyo", cat:"義式・西餐", price:3, name:"ペレグリーノ", addr:"（地址請用地圖確認）", hours:H.fine, closed:C.unk, note:"義式料理" },
    { area:"tokyo", cat:"義式・西餐", price:3, name:"グルマンディーズ ビストロ", addr:"（地址請用地圖確認）", hours:H.fine, closed:C.unk, note:"餐酒館" },

    { area:"tokyo", cat:"法式・創意", price:4, name:"蒼", addr:"（地址請用地圖確認）", hours:H.fine, closed:C.hi, note:"創意料理、法式" },
    { area:"tokyo", cat:"法式・創意", price:4, name:"カンテサンス", addr:"東京都品川區北品川 6-7-29 Garden City 品川御殿山 1F", hours:H.fine, closed:C.hi, note:"法式，米其林三星" },
    { area:"tokyo", cat:"法式・創意", price:4, name:"トレイス", addr:"（地址請用地圖確認）", hours:H.fine, closed:C.hi, note:"創意料理、法式" },
    { area:"tokyo", cat:"法式・創意", price:4, name:"SUGALABO", addr:"（地址請用地圖確認）", hours:H.fine, closed:C.hi, note:"創意法式" },
    { area:"tokyo", cat:"法式・創意", price:4, name:"レフェルヴェソンス", addr:"東京都港區西麻布 2-26-4", hours:H.fine, closed:C.hi, note:"法式" },
    { area:"tokyo", cat:"法式・創意", price:4, name:"ロオジエ", addr:"東京都中央區銀座 7-5-5 資生堂大樓", hours:H.fine, closed:C.hi, note:"法式" },
    { area:"tokyo", cat:"法式・創意", price:4, name:"ガストロノミー ジョエル・ロブション", addr:"東京都目黑區三田 1-13-1 惠比壽花園廣場內", hours:H.fine, closed:C.hi, note:"法式，著裝有規定" }
  ],

  hotels: [
    { area:"nagano", name:"白馬八方地區住宿（待填）", in:"1/17", out:"1/20", nights:3, addr:"待填", tel:"待填", code:"待填", note:"建議選可步行到纜車站或有接駁的飯店" },
    { area:"nagano", name:"長野站周邊飯店（待填）", in:"1/20", out:"1/21", nights:1, addr:"待填", tel:"待填", code:"待填", note:"選靠近車站，隔天搭電鐵方便" },
    { area:"tokyo", name:"東京飯店（待填）", in:"1/21", out:"1/26", nights:5, addr:"待填", tel:"待填", code:"待填", note:"上野、淺草、東京站一帶往成田方便" }
  ],

  flights: [
    {
      type:"去程", date:"1/17（日）",
      airline:"待填", no:"待填",
      depCode:"KHH", depAirport:"高雄國際機場", depTerminal:"待填", depTime:"待填",
      arrCode:"NRT", arrAirport:"東京成田國際機場", arrTerminal:"待填", arrTime:"待填",
      gate:"待填", code:"待填",
      note:"抵達後搭成田特快 N'EX 前往東京站，再轉北陸新幹線至長野"
    },
    {
      type:"回程", date:"1/26（二）",
      airline:"待填", no:"待填",
      depCode:"NRT", depAirport:"東京成田國際機場", depTerminal:"待填", depTime:"待填",
      arrCode:"KHH", arrAirport:"高雄國際機場", arrTerminal:"待填", arrTime:"待填",
      gate:"待填", code:"待填",
      note:"建議起飛前 3.5 小時從東京站搭 N'EX，行動電源需隨身攜帶"
    }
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
const mapQ = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q.replace(/（[^）]*）/g, "").trim());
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

/* 景點共用列表（含分區篩選＋搜尋） */
function renderPlaces(title, list){
  let area = "all", cat = "all", q = "";
  const inArea = p => area === "all" || p.area === area;

  const card = p => `
    <div class="card">
      <div>${tag(p.area)}<b>${esc(p.name)}</b></div>
      <div class="row"><span class="k">地址</span>${esc(p.addr)}</div>
      <div class="row"><span class="k">營業時間</span>${esc(p.hours)}</div>
      <div class="row"><span class="k">公休</span>${esc(p.closed)}</div>
      ${p.note ? `<div class="row"><span class="k">備註</span>${esc(p.note)}</div>` : ""}
      <a class="btn" target="_blank" href="${mapQ(p.name + " " + p.addr)}">📍 Google 地圖</a>
    </div>`;

  const drawList = () => {
    const kw = q.trim().toLowerCase();
    const items = list.filter(p =>
      inArea(p) && (cat === "all" || p.cat === cat) &&
      (!kw || (p.name + p.addr + (p.note || "")).toLowerCase().includes(kw)));
    $("#list").innerHTML =
      `<div class="muted" style="margin-bottom:10px">共 ${items.length} 筆</div>` +
      (items.map(card).join("") || `<div class="card muted">找不到符合的項目</div>`);
  };

  const draw = () => {
    const cats = [...new Set(list.filter(p => p.cat && inArea(p)).map(p => p.cat))];
    $("#app").innerHTML = `<h2>${title}</h2>${NOTICE}
      <div class="chips">${[["all","全部"],["nagano","長野"],["tokyo","東京"]].map(([k,l]) =>
        `<button class="chip ${area===k?"on":""}" data-a="${k}">${l}</button>`).join("")}</div>
      ${cats.length > 1 ? `<div class="chips">
        <button class="chip ${cat==="all"?"on":""}" data-c="all">全部區域</button>
        ${cats.map(c => `<button class="chip ${cat===c?"on":""}" data-c="${esc(c)}">${esc(c)}</button>`).join("")}
      </div>` : ""}
      <input class="search" id="q" type="search" placeholder="搜尋名稱或地址…" value="${esc(q)}">
      <div id="list"></div>`;
    document.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { area = b.dataset.a; cat = "all"; draw(); });
    document.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { cat = b.dataset.c; draw(); });
    $("#q").oninput = e => { q = e.target.value; drawList(); };
    drawList();
  };
  draw();
}

/* 餐廳專用：類別＋價位排序 */
const PRICE = {
  1:{ sym:"¥",    txt:"約 ¥1,000–3,000" },
  2:{ sym:"¥¥",   txt:"約 ¥3,000–6,000" },
  3:{ sym:"¥¥¥",  txt:"約 ¥6,000–15,000" },
  4:{ sym:"¥¥¥¥", txt:"約 ¥15,000 以上" }
};
const CUISINE_ORDER = ["麵類","豬排・炸物","居酒屋","燒鳥・串燒","燒肉・鐵板","鍋物","海鮮・日本料理","天婦羅","壽司","中華","義式・西餐","法式・創意","其他"];

function renderRestaurants(){
  const list = DATA.food;
  let area = "all", price = "all", cat = "all", sort = "cat-asc", q = "";
  const SORTS = [["cat-asc","類別＋價錢低→高"],["cat-desc","類別＋價錢高→低"],["asc","價錢低→高"],["desc","價錢高→低"]];
  const ci = c => { const i = CUISINE_ORDER.indexOf(c); return i < 0 ? 99 : i; };

  const card = p => { const pr = PRICE[p.price]; return `
    <div class="card">
      <div>${tag(p.area)}<span class="tag price">${pr.sym}</span><b>${esc(p.name)}</b></div>
      <div class="row"><span class="k">類別</span>${esc(p.cat)}</div>
      <div class="row"><span class="k">預算</span>${pr.txt}（每人，推估）</div>
      <div class="row"><span class="k">地址</span>${esc(p.addr)}</div>
      <div class="row"><span class="k">營業時間</span>${esc(p.hours)}</div>
      <div class="row"><span class="k">公休</span>${esc(p.closed)}</div>
      ${p.note ? `<div class="row"><span class="k">備註</span>${esc(p.note)}</div>` : ""}
      <a class="btn" target="_blank" href="${mapQ(p.name + " " + p.addr)}">📍 Google 地圖</a>
    </div>`; };

  const drawList = () => {
    const k = q.trim().toLowerCase();
    const items = list.filter(p =>
      (area === "all" || p.area === area) &&
      (price === "all" || p.price === +price) &&
      (cat === "all" || p.cat === cat) &&
      (!k || (p.name + p.addr + p.cat + (p.note || "")).toLowerCase().includes(k)));
    const dir = sort.endsWith("desc") ? -1 : 1;
    const byPrice = (a, b) => (a.price - b.price) * dir;
    let html;
    if (sort.startsWith("cat")) {
      const cats = [...new Set(items.map(p => p.cat))].sort((a, b) => ci(a) - ci(b));
      html = cats.map(c => {
        const g = items.filter(p => p.cat === c).sort(byPrice);
        return `<h3 class="grp">${esc(c)} <span class="muted">${g.length}</span></h3>` + g.map(card).join("");
      }).join("");
    } else {
      html = items.slice().sort(byPrice).map(card).join("");
    }
    $("#list").innerHTML =
      `<div class="muted" style="margin-bottom:6px">共 ${items.length} 筆</div>` +
      (html || `<div class="card muted">找不到符合的項目</div>`);
  };

  const draw = () => {
    const cats = [...new Set(list.filter(p => area === "all" || p.area === area).map(p => p.cat))]
      .sort((a, b) => ci(a) - ci(b));
    $("#app").innerHTML = `<h2>餐廳地址＆營業時間</h2>
      <div class="notice">🍜 價位為依料理類型的推估範圍；營業時間標「（估）」的是同類店家常見時段。高級餐廳幾乎都需事先預約，請以 Tabelog 或官網為準。</div>
      <div class="chips">${[["all","全部"],["nagano","長野"],["tokyo","東京"]].map(([v,l]) =>
        `<button class="chip ${area===v?"on":""}" data-a="${v}">${l}</button>`).join("")}</div>
      <div class="chips">
        <button class="chip ${price==="all"?"on":""}" data-p="all">全部價位</button>
        ${[1,2,3,4].map(n => `<button class="chip ${price==n?"on":""}" data-p="${n}">${PRICE[n].sym}</button>`).join("")}
      </div>
      <div class="chips">
        <button class="chip ${cat==="all"?"on":""}" data-c="all">全部類別</button>
        ${cats.map(c => `<button class="chip ${cat===c?"on":""}" data-c="${esc(c)}">${esc(c)}</button>`).join("")}
      </div>
      <div class="chips">${SORTS.map(([v,l]) =>
        `<button class="chip ${sort===v?"on":""}" data-s="${v}">${l}</button>`).join("")}</div>
      <input class="search" id="q" type="search" placeholder="搜尋店名、地區或類別…" value="${esc(q)}">
      <div id="list"></div>`;
    document.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { area = b.dataset.a; cat = "all"; draw(); });
    document.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { price = b.dataset.p; draw(); });
    document.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { cat = b.dataset.c; draw(); });
    document.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { sort = b.dataset.s; draw(); });
    $("#q").oninput = e => { q = e.target.value; drawList(); };
    drawList();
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
