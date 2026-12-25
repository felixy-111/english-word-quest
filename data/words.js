// 單字大冒險 ── 單字資料
//
// 單元＝日期，一天固定 8 個字（太一 2026-09-12 指定）；10/1 起改成 6 個字（家長要求）。
// 2026-09-21 起上課日改成「週一 / 三 / 五 / 日」——家長反映週二、四時間不夠，
// 拿掉那兩天、補一天週日，原本的內容依序往後遞延（太一 2026-09-19）。
// 欄位：w 英文｜pos 詞性｜zh 中文｜emoji 備援圖示｜chunks 音塊｜anim 微動效
//
// 圖片：img/<單字>.png，由 fetch_images.py 從 ARASAAC 抓下來（CC BY-NC-SA）。
//       圖檔載入失敗時自動退回 emoji，所以 emoji 欄位不要拿掉。
//
// chunks 拆解規則（兩層，不要混用）：
//   ① 多音節字照 KK 音標切音節：pa-per、pla-stic、re-cy-cle（2026-12-17 起子音往後一個音節，ha-ppy、e-le-phant）
//   ② 單音節字不拆，chunks 留空 —— 拆成「首音＋韻腳」（b-and）會讓學生以為
//      要唸兩拍，而且音檔真的會分段播出來。2026-09-25 改，原本是切首音＋韻腳。
//   ③ 母音開頭的單音節字切「母音組合 ＋ 尾音」：ea-t
//   ④ 不規則字不切，標 sight:true
//
// ⚠️ chunks 留空「不等於」這個字不規則，只是還沒填。程式分得出來（見 chunkState）：
//    要標成「整個記」必須明寫 sight:true。
//
// 老師上課現場加的字走 App 裡的「👩‍🏫 老師：加單字」，存在裝置的 localStorage，
// 匯出後再灌進這個檔才會跟著上線給孩子。
window.EN_WORDS = {
  version: "cs3+m1+starters-2026-12-17",
  units: [
    // 來源：安親班 CS3（9/7，Lily 老師）指定的拼字考單字。主題 Save the Earth。
    { id:"2026-09-12", title:"9 / 12", sub:"星期六", words:[
      // 這課的作業是 Write 6 ways to save the earth，「plant trees（種樹）」是標準答案，
      // 所以用動詞「種植」而不是名詞「植物」——ARASAAC 抓到的圖也正是動手種下去那張。
      {w:"plant",   pos:"v.", zh:"種植", emoji:"🌱", chunks:""},
      {w:"paper",   pos:"n.", zh:"紙",   emoji:"📄", chunks:"pa-per"},
      {w:"plastic", pos:"n.", zh:"塑膠", emoji:"🥤", chunks:"pla-stic"},
      {w:"recycle", pos:"v.", zh:"回收", emoji:"♻️", chunks:"re-cy-cle"},
      // 老師寫的是大寫 Earth（地球，專有名詞），拼字考要大寫，別改成小寫。
      // ⚠️ ear 在 hear／near／year 唸 /ɪr/，但 earth／early／learn 唸 /ɜr/ —— 這是例外。
      // 太一 2026-09-13 決定：還是照拆，不要寫「拼不出來」（那句話會讓家長以為只能死背）。
      // 代價是「拆」的語音會把 Ear 唸成「ear（耳朵）」，這個音要老師當面示範。
      {w:"Earth",   pos:"n.", zh:"地球", emoji:"🌍", chunks:""}
    ]},

    // ─────────────────────────────────────────────────────────────────────
    // 來源：M1 班課本（太一 2026-09-12 拍照）。主課本 Unit 1–5 ＋ 寫作本 Seedlings U1–U3。
    // 共 104 字，13 個上課日 × 8 字，9/14（一）～9/30（三），跳過週末。
    //
    // 片語取「關鍵字」（太一指定）：watch a movie→watch、go swimming→swim、
    // help sick animals→help。複合名詞（potato chips、post office）是課本的單一詞條，
    // 整個留著不拆。多字詞的圖檔名會帶空格，index.html 用 encodeURIComponent 處理。
    // ─────────────────────────────────────────────────────────────────────

    // Unit 1 Things to Eat：L1 Snacks ＋ L2 Vegetables 開頭
    { id:"2026-09-14", title:"9 / 14", sub:"星期一 · U1 零食", words:[
      {w:"gum",           pos:"n.", zh:"口香糖",  emoji:"🍬", chunks:""},
      {w:"popcorn",       pos:"n.", zh:"爆米花",  emoji:"🍿", chunks:"pop-corn"},
      {w:"peanuts",       pos:"n.", zh:"花生",    emoji:"🥜", chunks:"pea-nuts"},
      // chocolate 唸起來只有兩個音節（choc-late），但拼起來多一個 o。
      // 切成 choc-o-late 會教錯發音，留空讓老師當面示範。
      {w:"chocolate",     pos:"n.", zh:"巧克力",  emoji:"🍫", chunks:""},
      {w:"potato chips",  pos:"n.", zh:"洋芋片",  emoji:"🍟", chunks:""},
      {w:"soda",          pos:"n.", zh:"汽水",    emoji:"🥤", chunks:"so-da"},
      {w:"carrot",        pos:"n.", zh:"紅蘿蔔",  emoji:"🥕", chunks:"ca-rrot"},
      {w:"onion",         pos:"n.", zh:"洋蔥",    emoji:"🧅", chunks:"on-ion"}
    ]},

    // Unit 1：L2 Vegetables 剩下 ＋ L4 Cooking
    { id:"2026-09-15", title:"9 / 15", sub:"星期二 · U1 蔬菜與料理", words:[
      {w:"pepper",      pos:"n.", zh:"甜椒",        emoji:"🫑", chunks:"pe-pper"},
      {w:"cabbage",     pos:"n.", zh:"高麗菜",      emoji:"🥬", chunks:"ca-bbage"},
      {w:"potato",      pos:"n.", zh:"馬鈴薯",      emoji:"🥔", chunks:"po-ta-to"},
      {w:"tomato",      pos:"n.", zh:"番茄",        emoji:"🍅", chunks:"to-ma-to"},
      // 實際唸 /ˈɑm-lət/ 兩個音節，中間的 e 輕到幾乎消失。切成 om-e-let 會教成
      // 「om-ee-let」，跟 chocolate 同一個毛病，所以不拆。（太一 2026-09-13 指出）
      {w:"omelet",      pos:"n.", zh:"歐姆蛋",      emoji:"🍳", chunks:""},
      {w:"smoothie",    pos:"n.", zh:"果昔",        emoji:"🥤", chunks:"smoo-thie"},
      {w:"fruit salad", pos:"n.", zh:"水果沙拉",    emoji:"🥗", chunks:""},
      {w:"milkshake",   pos:"n.", zh:"奶昔",        emoji:"🥛", chunks:"milk-shake"}
    ]},

    // Unit 2 Around Town：L1 Places to Go ＋ L2 前兩個動詞
    { id:"2026-09-16", title:"9 / 16", sub:"星期三 · U2 城裡的地方", words:[
      {w:"park",             pos:"n.", zh:"公園",       emoji:"🌳", chunks:""},
      {w:"movie theater",    pos:"n.", zh:"電影院",     emoji:"🎬", chunks:""},
      {w:"supermarket",      pos:"n.", zh:"超級市場",   emoji:"🛒", chunks:"su-per-mar-ket"},
      {w:"post office",      pos:"n.", zh:"郵局",       emoji:"📮", chunks:""},
      {w:"department store", pos:"n.", zh:"百貨公司",   emoji:"🏬", chunks:""},
      {w:"library",          pos:"n.", zh:"圖書館",     emoji:"📚", chunks:"li-bra-ry"},
      {w:"shop",             pos:"v.", zh:"買東西",     emoji:"🛍️", chunks:""},
      // 課本是 watch a movie，只收關鍵動詞 watch
      {w:"watch",            pos:"v.", zh:"看（電影）", emoji:"📺", chunks:""}
    ]},

    // Unit 2：L2 Things to Do 剩下的動詞 ＋ L4 Activities（美術）
    { id:"2026-09-17", title:"9 / 17", sub:"星期四 · U2 做什麼事", words:[
      {w:"borrow", pos:"v.", zh:"借（書）", emoji:"📖", chunks:"bo-rrow"},
      {w:"mail",   pos:"v.", zh:"寄（信）", emoji:"✉️", chunks:""},
      {w:"buy",    pos:"v.", zh:"買",       emoji:"💰", chunks:""},
      {w:"kick",   pos:"v.", zh:"踢",       emoji:"⚽", chunks:""},
      // VB p5 又出現 color（n. 顏色）和 color in（著色）。進度 key 只認單字，
      // 不另建一筆，把名詞義併進來（2026-10-01）。
      {w:"color",  pos:"v./n.", zh:"著色；顏色", emoji:"🖍️", chunks:"co-lor"},
      {w:"cut",    pos:"v.", zh:"剪",       emoji:"✂️", chunks:""},
      {w:"glue",   pos:"v.", zh:"黏貼",     emoji:"🧴", chunks:""},
      {w:"fold",   pos:"v.", zh:"摺",       emoji:"📄", chunks:""}
    ]},

    // Unit 3 People in Town：L1 Occupations ＋ L2 的 cook、bus driver
    { id:"2026-09-18", title:"9 / 18", sub:"星期五 · U3 職業", words:[
      {w:"cashier",       pos:"n.", zh:"收銀員",   emoji:"💵", chunks:"ca-shier"},
      // librarian 四個音節，重音在 brar，切不準；留空讓老師唸給他聽。
      {w:"librarian",     pos:"n.", zh:"圖書館員", emoji:"📚", chunks:""},
      {w:"postal worker", pos:"n.", zh:"郵差",     emoji:"📮", chunks:""},
      {w:"salesperson",   pos:"n.", zh:"店員",     emoji:"🏷️", chunks:"sales-per-son"},
      {w:"server",        pos:"n.", zh:"服務生",   emoji:"🍽️", chunks:"ser-ver"},
      {w:"vet",           pos:"n.", zh:"獸醫",     emoji:"🐕", chunks:""},
      {w:"cook",          pos:"n.", zh:"廚師",     emoji:"👨‍🍳", chunks:""},
      {w:"bus driver",    pos:"n.", zh:"公車司機", emoji:"🚌", chunks:""}
    ]},

    // Unit 3：L2 What People Do（課本是 make food／sell things…，只收關鍵動詞）
    { id:"2026-09-21", title:"9 / 21", sub:"星期一 · U3 工作在做什麼", words:[
      {w:"pilot",       pos:"n.", zh:"飛行員",     emoji:"✈️", chunks:"pi-lot"},
      {w:"firefighter", pos:"n.", zh:"消防員",     emoji:"🚒", chunks:"fire-figh-ter"},
      {w:"make",        pos:"v.", zh:"做（食物）", emoji:"🍳", chunks:""},
      {w:"sell",        pos:"v.", zh:"賣",         emoji:"🏷️", chunks:""},
      {w:"help",        pos:"v.", zh:"幫忙",       emoji:"🤝", chunks:""},
      {w:"drive",       pos:"v.", zh:"開（車）",   emoji:"🚌", chunks:""},
      {w:"fly",         pos:"v.", zh:"開（飛機）", emoji:"✈️", chunks:""},
      // ⚠️ 原本照「只收關鍵字」拆成 fight，中文卻寫「撲滅（火）」——等於把 fight
      // 這個字教成「滅火」。課本原文是 fight fires，整個收才不會教錯。
      // （太一 2026-09-13 抓到）複合詞不拆音塊，跟 potato chips 一樣。
      {w:"fight fires", pos:"v.", zh:"滅火",       emoji:"🔥", chunks:""}
    ]},

    // Unit 3 L4 Illnesses ＋ Unit 4 L1 Family
    { id:"2026-09-23", title:"9 / 23", sub:"星期三 · U3 生病 · U4 家人", words:[
      // 課本 L4 教的是生病，但 cold 更常用的是「冷的」，兩個意思都給。
      {w:"cold",         pos:"n./adj.", zh:"感冒；冷的", emoji:"🤧", chunks:""},
      {w:"fever",        pos:"n.", zh:"發燒",       emoji:"🌡️", chunks:"fe-ver"},
      {w:"stomachache",  pos:"n.", zh:"肚子痛",     emoji:"🤢", chunks:"sto-mach-ache"},
      {w:"headache",     pos:"n.", zh:"頭痛",       emoji:"🤕", chunks:"head-ache"},
      {w:"parents",      pos:"n.", zh:"爸爸媽媽",   emoji:"👨‍👩‍👧", chunks:"pa-rents"},
      {w:"grandparents", pos:"n.", zh:"爺爺奶奶",   emoji:"👴", chunks:"grand-pa-rents"},
      // au 在這裡唸 /æ/，跟 autumn／August 的 /ɔ/ 不一樣（例外，老師要示範）。
      {w:"aunt",         pos:"n.", zh:"阿姨、姑姑", emoji:"👩", chunks:""},
      {w:"uncle",        pos:"n.", zh:"叔叔、舅舅", emoji:"👨", chunks:"un-cle"}
    ]},

    // Unit 4 Getting Together：L1 剩下 ＋ L2 Things on the Table ＋ L4 第一國
    { id:"2026-09-25", title:"9 / 25", sub:"星期五 · U4 餐桌上的東西", words:[
      // ou 在這裡唸 /ʌ/（跟 could／house 都不同），例外，老師要示範。
      {w:"cousin", pos:"n.", zh:"表（堂）兄弟姊妹", emoji:"👦", chunks:"cou-sin"},
      {w:"fork",   pos:"n.", zh:"叉子",             emoji:"🍴", chunks:""},
      // k 不發音 —— silent 欄位會把那個字母畫淡，字仍然是完整的。
      {w:"knife",  pos:"n.", zh:"刀子",             emoji:"🔪", chunks:"knife", silent:"k"},
      {w:"spoon",  pos:"n.", zh:"湯匙",             emoji:"🥄", chunks:""},
      {w:"plate",  pos:"n.", zh:"盤子",             emoji:"🍽️", chunks:""},
      {w:"bowl",   pos:"n.", zh:"碗",               emoji:"🥣", chunks:""},
      {w:"cup",    pos:"n.", zh:"杯子",             emoji:"🥤", chunks:""},
      {w:"Mexico", pos:"n.", zh:"墨西哥",           emoji:"🇲🇽", chunks:"Mex-i-co"},
      // ── 安親班 CS3（Lily 老師）Reading Book 的拼字考範圍，補登記在這一天 ──
      // teacherOnly:true ＝ 只出現在老師模式的抽考池，完全不進學生的單元流程
      // （不算字數、不進學新字／默寫／拼字磚／單字表）。這些是安親班考的，
      // 太一只在上課時抽考確認（2026-09-25）。
      // Unit 1 The band（9/14 考）
      {w:"guitar",     pos:"n.", zh:"吉他", emoji:"🎸", chunks:"gui-tar",    teacherOnly:true},
      {w:"band",       pos:"n.", zh:"樂團", emoji:"🎶", chunks:"",           teacherOnly:true},
      {w:"xylophone",  pos:"n.", zh:"木琴", emoji:"🎹", chunks:"xy-lo-phone",teacherOnly:true},
      {w:"drum",       pos:"n.", zh:"鼓",   emoji:"🥁", chunks:"",           teacherOnly:true},
      {w:"trumpet",    pos:"n.", zh:"小號", emoji:"🎺", chunks:"trum-pet",   teacherOnly:true},
      // Unit 2 Play it（9/21 考）
      {w:"instrument", pos:"n.", zh:"樂器", emoji:"🎻", chunks:"in-stru-ment",teacherOnly:true},
      {w:"hit",        pos:"v.", zh:"敲、打", emoji:"👊", chunks:"",         teacherOnly:true},
      {w:"shake",      pos:"v.", zh:"搖",   emoji:"🫳", chunks:"",           teacherOnly:true},
      // bow 是多音字：這裡是小提琴的弓 /boʊ/，不是鞠躬 /baʊ/。
      {w:"bow",        pos:"n.", zh:"琴弓", emoji:"🏹", chunks:"",           teacherOnly:true},
      {w:"sticks",     pos:"n.", zh:"棒子", emoji:"🥢", chunks:"",           teacherOnly:true},
      {w:"drumsticks", pos:"n.", zh:"鼓棒", emoji:"🥁", chunks:"drum-sticks",teacherOnly:true}
    ]},

    // Unit 4 L4 Countries 剩下 ＋ Unit 5 L1 Adjectives
    { id:"2026-09-27", title:"9 / 27", sub:"星期日 · U4 國家 · U5 形容詞", words:[
      {w:"Japan",   pos:"n.",   zh:"日本",         emoji:"🇯🇵", chunks:"Ja-pan"},
      {w:"Russia",  pos:"n.",   zh:"俄羅斯",       emoji:"🇷🇺", chunks:"Ru-ssia"},
      // 課本寫 Türkiye（2022 年起的正式國名），太一 2026-12-17 拍板改用美式通用拼法 Turkey。
      {w:"Turkey",  pos:"n.",   zh:"土耳其",       emoji:"🇹🇷", chunks:"Tur-key"},
      {w:"tall",    pos:"adj.", zh:"高的",         emoji:"📏", chunks:""},
      {w:"short",   pos:"adj.", zh:"矮的、短的",   emoji:"📐", chunks:""},
      {w:"old",     pos:"adj.", zh:"年紀大的、舊的", emoji:"👴", chunks:""},
      {w:"young",   pos:"adj.", zh:"年輕的",       emoji:"👶", chunks:""},
      {w:"quick",   pos:"adj.", zh:"快的",         emoji:"⚡", chunks:""}
    ]},

    // Unit 5：L1 剩下 ＋ 人物 ＋ L2 Adjectives 開頭
    { id:"2026-09-28", title:"9 / 28", sub:"星期一 · U5 人物與形容詞", words:[
      {w:"slow",  pos:"adj.", zh:"慢的",       emoji:"🐢", chunks:""},
      {w:"man",   pos:"n.",   zh:"男人",       emoji:"👨", chunks:""},
      {w:"woman", pos:"n.",   zh:"女人",       emoji:"👩", chunks:"wo-man"},
      {w:"boy",   pos:"n.",   zh:"男孩",       emoji:"👦", chunks:""},
      {w:"girl",  pos:"n.",   zh:"女孩",       emoji:"👧", chunks:""},
      {w:"thick", pos:"adj.", zh:"厚的",       emoji:"📚", chunks:""},
      {w:"thin",  pos:"adj.", zh:"薄的、瘦的", emoji:"📄", chunks:""},
      // clean 在課本出現兩次：U5L2 是形容詞「乾淨的」，寫作本 U2 是動詞「打掃」。
      // 同一個拼字、同一個進度紀錄，中文兩義一起給，不另外開一筆。
      {w:"clean", pos:"adj.", zh:"乾淨的；打掃", emoji:"🧹", chunks:""}
    ]},

    // Unit 5：L2 剩下 ＋ L4 Adjectives（科學）＋ 寫作本 U1 味道
    { id:"2026-09-30", title:"9 / 30", sub:"星期三 · U5 形容詞 · 寫作本味道", words:[
      {w:"dirty", pos:"adj.", zh:"髒的",   emoji:"🧦", chunks:"dir-ty"},
      {w:"baggy", pos:"adj.", zh:"寬鬆的", emoji:"👖", chunks:"ba-ggy"},
      {w:"tight", pos:"adj.", zh:"緊的",   emoji:"👖", chunks:""},
      {w:"hard",  pos:"adj.", zh:"硬的",   emoji:"🪨", chunks:""},
      {w:"soft",  pos:"adj.", zh:"軟的",   emoji:"🧸", chunks:""},
      {w:"heavy", pos:"adj.", zh:"重的",   emoji:"🏋️", chunks:"hea-vy"},
      {w:"light", pos:"adj.", zh:"輕的",   emoji:"🪶", chunks:""},
      {w:"sweet", pos:"adj.", zh:"甜的",   emoji:"🍭", chunks:""}
    ]},

    // ─────────────────────────────────────────────────────────────────────
    // 10/1 起一天改成 6 個字（家長要求，太一 2026-10-01）。9 月的板塊維持 8 個不動。
    // 原本 10/2、10/4 各 8 字，照原順序重切成 6 / 6 / 4；10/5 剩的 2 格留給
    // Kerri 老師 9/30 的新字（VB p5，黑白 vocabulary book），接在後面、不插隊。
    // ─────────────────────────────────────────────────────────────────────

    // 寫作本 Seedlings U1 My Strange Pizza（味道）＋ U3 A Messy Bedroom 開頭
    { id:"2026-10-02", title:"10 / 2", sub:"星期五 · 寫作本 味道與房間", words:[
      {w:"sour",   pos:"adj.", zh:"酸的",   emoji:"🍋", chunks:""},
      {w:"salty",  pos:"adj.", zh:"鹹的",   emoji:"🧂", chunks:"sal-ty"},
      {w:"bitter", pos:"adj.", zh:"苦的",   emoji:"🍫", chunks:"bi-tter"},
      {w:"spicy",  pos:"adj.", zh:"辣的",   emoji:"🌶️", chunks:"spi-cy"},
      {w:"greasy", pos:"adj.", zh:"油膩的", emoji:"🍔", chunks:"grea-sy"},
      {w:"bed",    pos:"n.",   zh:"床",     emoji:"🛏️", chunks:""}
    ]},

    // 寫作本 U3 A Messy Bedroom 剩下 ＋ U2 Weekly Activities 開頭
    { id:"2026-10-04", title:"10 / 4", sub:"星期日 · 寫作本 房間", words:[
      {w:"desk",       pos:"n.", zh:"書桌",   emoji:"🪑", chunks:""},
      {w:"lamp",       pos:"n.", zh:"檯燈",   emoji:"💡", chunks:""},
      {w:"dresser",    pos:"n.", zh:"五斗櫃", emoji:"🗄️", chunks:"dre-sser"},
      {w:"bookcase",   pos:"n.", zh:"書櫃",   emoji:"📚", chunks:"book-case"},
      {w:"mirror",     pos:"n.", zh:"鏡子",   emoji:"🪞", chunks:"mi-rror"},
      // 課本是 have an art lesson，複合名詞整個留
      {w:"art lesson", pos:"n.", zh:"美術課", emoji:"🎨", chunks:""}
    ]},

    // 寫作本 U2 Weekly Activities（片語只收關鍵字）＋ VB p5 開頭 2 個
    { id:"2026-10-05", title:"10 / 5", sub:"星期一 · 寫作本 每週活動 · VB 學校", words:[
      // ride my bike → 取 bike；go swimming → 取 swim；do puzzles → 取 puzzle
      {w:"bike",       pos:"n.", zh:"腳踏車", emoji:"🚲", chunks:""},
      {w:"swim",       pos:"v.", zh:"游泳",   emoji:"🏊", chunks:""},
      {w:"puzzle",     pos:"n.", zh:"拼圖",   emoji:"🧩", chunks:"pu-zzle"},
      {w:"yoga",       pos:"n.", zh:"瑜珈",   emoji:"🧘", chunks:"yo-ga"},
      // ── 以下是 VB p5 ──
      // 黑白那本 Vocabulary (Seedlings) p.5「School」，Kerri 老師 9/30 指定的下次考試範圍。
      // 共 47 字：desk、color、color in 已經在庫裡（color in 照片語規則取 color），
      // look at 取 look，實際新增 44 字，照書上順序排，接在寫作本後面（太一 2026-10-01）。
      {w:"alphabet", pos:"n.", zh:"字母（全部）", emoji:"🔤", chunks:"al-pha-bet"},
      // w 不發音，用 silent 畫淡（同 knife）
      {w:"answer",   pos:"n./v.", zh:"答案；回答", emoji:"💬", chunks:"an-swer", silent:"w"}
    ]},

    { id:"2026-10-07", title:"10 / 7", sub:"星期三 · VB 學校 1", words:[
      {w:"ask",       pos:"v.", zh:"詢問；要求",       emoji:"🙋", chunks:""},
      {w:"board",     pos:"n.", zh:"板子（黑板／白板）", emoji:"🧑‍🏫", chunks:""},
      {w:"book",      pos:"n.", zh:"書本",             emoji:"📘", chunks:""},
      {w:"eraser",    pos:"n.", zh:"橡皮擦",           emoji:"🧽", chunks:"e-ra-ser"},
      {w:"class",     pos:"n.", zh:"課堂；班級",       emoji:"🏫", chunks:""},
      {w:"classroom", pos:"n.", zh:"教室",             emoji:"🏫", chunks:"class-room"}
    ]},

    { id:"2026-10-09", title:"10 / 9", sub:"星期五 · VB 學校 2", words:[
      {w:"close",   pos:"v.", zh:"關閉",       emoji:"🚪", chunks:""},
      {w:"correct", pos:"v.", zh:"訂正；正確", emoji:"✅", chunks:"co-rrect"},
      {w:"cross",   pos:"v.", zh:"越過；交叉", emoji:"❌", chunks:""},
      {w:"draw",    pos:"v.", zh:"畫",         emoji:"🎨", chunks:""},
      {w:"English", pos:"n.", zh:"英語",       emoji:"🔤", chunks:"En-glish"},
      {w:"example", pos:"n.", zh:"例子；範例", emoji:"📝", chunks:"ex-am-ple"}
    ]},

    { id:"2026-10-11", title:"10 / 11", sub:"星期日 · VB 學校 3", words:[
      {w:"find",   pos:"v.", zh:"找到",     emoji:"🔍", chunks:""},
      {w:"floor",  pos:"n.", zh:"樓層",     emoji:"🏢", chunks:""},
      // k 不發音，做法同 knife：chunks 填整個字才保得住畫淡
      {w:"know",   pos:"v.", zh:"知道",     emoji:"💡", chunks:"know", silent:"k"},
      {w:"learn",  pos:"v.", zh:"學習",     emoji:"📖", chunks:""},
      {w:"lesson", pos:"n.", zh:"課程",     emoji:"📚", chunks:"le-sson"},
      {w:"letter", pos:"n.", zh:"字母；信", emoji:"✉️", chunks:"le-tter"}
    ]},

    { id:"2026-10-12", title:"10 / 12", sub:"星期一 · VB 學校 4", words:[
      {w:"line",   pos:"n.", zh:"線",   emoji:"➖", chunks:""},
      // 書上是 look at，取關鍵字 look
      {w:"look",   pos:"v.", zh:"看",   emoji:"👀", chunks:""},
      {w:"number", pos:"n.", zh:"數字", emoji:"🔢", chunks:"num-ber"},
      {w:"open",   pos:"v.", zh:"打開", emoji:"📂", chunks:"o-pen"},
      {w:"page",   pos:"n.", zh:"頁",   emoji:"📄", chunks:""},
      {w:"part",   pos:"n.", zh:"部分", emoji:"🧩", chunks:""}
    ]},

    { id:"2026-10-14", title:"10 / 14", sub:"星期三 · VB 學校 5", words:[
      {w:"pen",      pos:"n.", zh:"筆",   emoji:"🖊️", chunks:""},
      {w:"pencil",   pos:"n.", zh:"鉛筆", emoji:"✏️", chunks:"pen-cil"},
      {w:"picture",  pos:"n.", zh:"圖畫", emoji:"🖼️", chunks:"pic-ture"},
      {w:"question", pos:"n.", zh:"問題", emoji:"❓", chunks:"ques-tion"},
      {w:"read",     pos:"v.", zh:"閱讀", emoji:"📖", chunks:""},
      {w:"right",    pos:"adj.", zh:"正確的", emoji:"✔️", chunks:""}
    ]},

    { id:"2026-10-16", title:"10 / 16", sub:"星期五 · VB 學校 6", words:[
      {w:"school",   pos:"n.", zh:"學校",       emoji:"🏫", chunks:""},
      {w:"sentence", pos:"n.", zh:"句子",       emoji:"📝", chunks:"sen-tence"},
      {w:"teacher",  pos:"n.", zh:"老師",       emoji:"👩‍🏫", chunks:"tea-cher"},
      {w:"tell",     pos:"v.", zh:"告訴",       emoji:"🗣️", chunks:""},
      {w:"test",     pos:"n.", zh:"考試",       emoji:"📝", chunks:""},
      {w:"tick",     pos:"v.", zh:"打勾（記號）", emoji:"☑️", chunks:""}
    ]},

    { id:"2026-10-18", title:"10 / 18", sub:"星期日 · VB 學校 7", words:[
      {w:"understand", pos:"v.", zh:"了解；明白", emoji:"💡", chunks:"un-der-stand"},
      {w:"wall",       pos:"n.", zh:"牆壁",       emoji:"🧱", chunks:""},
      {w:"word",       pos:"n.", zh:"字；單字",   emoji:"🔤", chunks:""},
      // w 不發音，同 knife 的做法
      {w:"write",      pos:"v.", zh:"寫",         emoji:"✍️", chunks:"write", silent:"w"},
      {w:"yes",        pos:"adv.", zh:"是；好",     emoji:"👍", chunks:""},
      {w:"no",         pos:"adv.", zh:"不；沒有",   emoji:"👎", chunks:""}
    ]},

    // ─────────────────────────────────────────────────────────────────────
    // 寫作本 Seedlings U4–U8 的 Vocabulary 頁（太一 2026-10-04 拍照，p31／39／47／55／63）。
    // 照書的順序接在 VB 後面，一天 6 個字，不插隊。
    // 已在庫不重收：movie theater、supermarket（9/16）、hard/soft/heavy/light（9/30，
    // 主課本 Lesson 4 Adjectives 那頁也是這四個）、plant/recycle/paper/plastic（9/12）。
    // U6 五感只收原形（學生在書上自己補了過去式，太一決定不收）。
    // U7 片語取關鍵字（太一 2026-10-04）：save water→save、waste paper→waste、
    // use plastic→use、take long baths→bath；中文寫出片語情境，避免 fight fires 那種教錯。
    // ─────────────────────────────────────────────────────────────────────

    // 寫作本 U4 My Favorite Celebrity
    { id:"2026-10-19", title:"10 / 19", sub:"星期一 · 寫作本 名人職業", words:[
      {w:"singer",     pos:"n.", zh:"歌手",           emoji:"🎤", chunks:"sing-er"},
      // 書上是大寫 Y、T，拼字照書
      {w:"YouTuber",   pos:"n.", zh:"YouTuber（拍影片的人）", emoji:"📹", chunks:"You-Tu-ber"},
      {w:"pro gamer",  pos:"n.", zh:"職業電競選手",   emoji:"🎮", chunks:""},
      {w:"athlete",    pos:"n.", zh:"運動員",         emoji:"🏃", chunks:"ath-lete"},
      {w:"cartoonist", pos:"n.", zh:"漫畫家",         emoji:"✏️", chunks:"car-too-nist"},
      {w:"chef",       pos:"n.", zh:"廚師",           emoji:"👨‍🍳", chunks:""}
    ]},

    // 寫作本 U5 Pocket Money ＋ U6 My Tasty Poem 開頭
    { id:"2026-10-21", title:"10 / 21", sub:"星期三 · 寫作本 商店 · 五感", words:[
      {w:"bakery",     pos:"n.", zh:"麵包店", emoji:"🥐", chunks:"ba-ke-ry"},
      {w:"hair salon", pos:"n.", zh:"美髮院", emoji:"💇", chunks:""},
      {w:"bookstore",  pos:"n.", zh:"書店",   emoji:"📚", chunks:"book-store"},
      {w:"aquarium",   pos:"n.", zh:"水族館", emoji:"🐠", chunks:"a-qua-ri-um"},
      {w:"see",        pos:"v.", zh:"看見",   emoji:"👀", chunks:""},
      {w:"smell",      pos:"v.", zh:"聞",     emoji:"👃", chunks:""}
    ]},

    // 寫作本 U6 剩下 ＋ U7 Save the Earth（片語取關鍵字）
    { id:"2026-10-23", title:"10 / 23", sub:"星期五 · 寫作本 五感 · 救地球", words:[
      {w:"feel",  pos:"v.", zh:"摸；感覺",       emoji:"✋", chunks:""},
      {w:"taste", pos:"v.", zh:"嚐",             emoji:"👅", chunks:""},
      {w:"hear",  pos:"v.", zh:"聽見",           emoji:"👂", chunks:""},
      {w:"save",  pos:"v.", zh:"節省（水）",     emoji:"🚰", chunks:""},
      {w:"waste", pos:"v.", zh:"浪費（紙）",     emoji:"🗑️", chunks:""},
      {w:"use",   pos:"v.", zh:"使用（塑膠）",   emoji:"🥤", chunks:""}
    ]},

    // 寫作本 U7 剩下 ＋ U8 Field Day
    { id:"2026-10-25", title:"10 / 25", sub:"星期日 · 寫作本 救地球 · 運動", words:[
      {w:"bath",       pos:"n.", zh:"洗澡（泡澡）", emoji:"🛁", chunks:""},
      {w:"soccer",     pos:"n.", zh:"足球",   emoji:"⚽", chunks:"so-ccer"},
      {w:"baseball",   pos:"n.", zh:"棒球",   emoji:"⚾", chunks:"base-ball"},
      {w:"tennis",     pos:"n.", zh:"網球",   emoji:"🎾", chunks:"te-nnis"},
      {w:"basketball", pos:"n.", zh:"籃球",   emoji:"🏀", chunks:"bas-ket-ball"},
      {w:"hockey",     pos:"n.", zh:"曲棍球", emoji:"🏒", chunks:"ho-ckey"}
    ]},

    // 25 個字切完剩這 1 個，不硬塞進 10/25 破壞一天 6 字
    { id:"2026-10-26", title:"10 / 26", sub:"星期一 · 寫作本 運動", words:[
      {w:"badminton",  pos:"n.", zh:"羽毛球", emoji:"🏸", chunks:"bad-min-ton"}
    ]},

    // ─────────────────────────────────────────────────────────────────────
    // VB（黑白那本 Vocabulary Seedlings）p6 運動休閒＋p7 交通／大自然／顏色（太一 2026-10-26 拍照）。
    // p7 右下「Simple expressions 簡單對答」太一指定不收。照書的順序，一天 6 個字，從 10/28 接。
    // 已在庫不重收：badminton、baseball、basketball、soccer、tennis、hockey、kick、book、read、
    // swim、watch、picture、bike、fly；guitar、hit 在 CS3（teacherOnly）裡。run 兩頁各出現一次，收一筆。
    // listen to／play with 只收 listen／play；grey 照書拼（美式 gray 寫在中文裡）。
    // ─────────────────────────────────────────────────────────────────────

    { id:"2026-10-28", title:"10 / 28", sub:"星期三 · VB 運動休閒 1", words:[
      {w:"game",     pos:"n.", zh:"遊戲",   emoji:"🎲", chunks:""},
      {w:"ball",     pos:"n.", zh:"球",     emoji:"🏐", chunks:""},
      {w:"beach",    pos:"n.", zh:"海灘",   emoji:"🏖️", chunks:""},
      {w:"bounce",   pos:"v.", zh:"彈跳",   emoji:"⛹️", chunks:""},
      {w:"camera",   pos:"n.", zh:"照相機", emoji:"📷", chunks:"ca-me-ra"},
      {w:"doll",     pos:"n.", zh:"玩偶",   emoji:"🪆", chunks:""}
    ]},

    { id:"2026-10-30", title:"10 / 30", sub:"星期五 · VB 運動休閒 2", words:[
      {w:"enjoy",    pos:"v.", zh:"享受",       emoji:"😊", chunks:"en-joy"},
      {w:"favorite", pos:"adj.", zh:"最喜愛的", emoji:"❤️", chunks:"fa-vo-rite"},
      {w:"fish",     pos:"v./n.", zh:"釣魚；魚肉", emoji:"🎣", chunks:""},
      {w:"run",      pos:"v.", zh:"跑；跑步",   emoji:"🏃", chunks:""},
      {w:"sing",     pos:"v.", zh:"唱歌",       emoji:"🎵", chunks:""},
      {w:"song",     pos:"n.", zh:"歌曲",       emoji:"🎶", chunks:""}
    ]},

    { id:"2026-11-01", title:"11 / 1", sub:"星期日 · VB 運動休閒 3", words:[
      {w:"sport",        pos:"n.", zh:"運動", emoji:"🏅", chunks:""},
      {w:"story",        pos:"n.", zh:"故事", emoji:"🧚", chunks:"sto-ry"},
      {w:"table tennis", pos:"n.", zh:"桌球", emoji:"🏓", chunks:""},
      {w:"toy",          pos:"n.", zh:"玩具", emoji:"🧸", chunks:""},
      // 書上中文寫「足球」（英式說法），美式 football 是美式足球
      {w:"football",     pos:"n.", zh:"足球（英式說法）", emoji:"⚽", chunks:"foot-ball"},
      {w:"hobby",        pos:"n.", zh:"嗜好", emoji:"🧩", chunks:"ho-bby"}
    ]},

    { id:"2026-11-02", title:"11 / 2", sub:"星期一 · VB 運動休閒 4", words:[
      {w:"kite",   pos:"n.", zh:"風箏",   emoji:"🪁", chunks:""},
      // t 不發音，同 answer 的做法
      {w:"listen", pos:"v.", zh:"聽（listen to）", emoji:"🎧", chunks:"li-sten", silent:"t"},
      {w:"paint",  pos:"v.", zh:"畫（上顏料）", emoji:"🎨", chunks:""},
      {w:"photo",  pos:"n.", zh:"照片",   emoji:"📸", chunks:"pho-to"},
      {w:"piano",  pos:"n.", zh:"鋼琴",   emoji:"🎹", chunks:"pi-a-no"},
      {w:"play",   pos:"v.", zh:"玩（play with 跟…玩）", emoji:"🤹", chunks:""}
    ]},

    { id:"2026-11-04", title:"11 / 4", sub:"星期三 · VB 休閒 · 交通", words:[
      {w:"radio",      pos:"n.", zh:"收音機",     emoji:"📻", chunks:"ra-di-o"},
      {w:"boat",       pos:"n.", zh:"船",         emoji:"⛵", chunks:""},
      {w:"bus",        pos:"n.", zh:"巴士；公車", emoji:"🚌", chunks:""},
      {w:"car",        pos:"n.", zh:"車；汽車",   emoji:"🚗", chunks:""},
      {w:"go",         pos:"v.", zh:"走；去",     emoji:"➡️", chunks:""},
      {w:"helicopter", pos:"n.", zh:"直升機",     emoji:"🚁", chunks:"he-li-cop-ter"}
    ]},

    { id:"2026-11-06", title:"11 / 6", sub:"星期五 · VB 交通", words:[
      // lorry 是英式說法（美式 truck）
      {w:"lorry",     pos:"n.", zh:"卡車",         emoji:"🚚", chunks:"lo-rry"},
      {w:"motorbike", pos:"n.", zh:"摩托車；機車", emoji:"🏍️", chunks:"mo-tor-bike"},
      {w:"plane",     pos:"n.", zh:"飛機",         emoji:"✈️", chunks:""},
      {w:"ride",      pos:"v.", zh:"騎；乘坐",     emoji:"🚴", chunks:""},
      {w:"train",     pos:"n.", zh:"火車",         emoji:"🚆", chunks:""},
      // l 不發音，同 know／write 的做法
      {w:"walk",      pos:"v.", zh:"走路",         emoji:"🚶", chunks:"walk", silent:"l"}
    ]},

    { id:"2026-11-08", title:"11 / 8", sub:"星期日 · VB 大自然 · 顏色", words:[
      {w:"sea",     pos:"n.", zh:"海洋", emoji:"🌊", chunks:""},
      {w:"street",  pos:"n.", zh:"街道", emoji:"🛣️", chunks:""},
      {w:"sun",     pos:"n.", zh:"太陽", emoji:"☀️", chunks:""},
      {w:"rainbow", pos:"n.", zh:"彩虹", emoji:"🌈", chunks:"rain-bow"},
      {w:"black",   pos:"adj.", zh:"黑色", emoji:"⚫", chunks:""},
      {w:"blue",    pos:"adj.", zh:"藍色", emoji:"🔵", chunks:""}
    ]},

    // ─────────────────────────────────────────────────────────────────────
    // WR3 月份（Kerri 11/5 上課教 Months，Next Test: Months，下次上課約 11/12 週四）。
    // 太一 2026-11-08 要求提前插隊：11/9、11/11 改學月份，原本的顏色 11 字順延到 11/13、11/15。
    // 月份字首大寫照拼；進度 key 會轉小寫，跟 may（可以）這類字不撞是因為庫裡沒有。
    // ─────────────────────────────────────────────────────────────────────
    { id:"2026-11-09", title:"11 / 9", sub:"星期一 · 月份 1", words:[
      {w:"January",  pos:"n.", zh:"一月", emoji:"⛄", chunks:"Ja-nu-a-ry"},
      {w:"February", pos:"n.", zh:"二月", emoji:"🧧", chunks:"Fe-bru-a-ry"},
      {w:"March",    pos:"n.", zh:"三月", emoji:"🌸", chunks:""},
      {w:"April",    pos:"n.", zh:"四月", emoji:"🐣", chunks:"A-pril"},
      {w:"May",      pos:"n.", zh:"五月", emoji:"🌷", chunks:""},
      {w:"June",     pos:"n.", zh:"六月", emoji:"🌞", chunks:""}
    ]},

    { id:"2026-11-11", title:"11 / 11", sub:"星期三 · 月份 2", words:[
      {w:"July",      pos:"n.", zh:"七月",   emoji:"🍉", chunks:"Ju-ly"},
      {w:"August",    pos:"n.", zh:"八月",   emoji:"🏖️", chunks:"Au-gust"},
      {w:"September", pos:"n.", zh:"九月",   emoji:"🎒", chunks:"Sep-tem-ber"},
      {w:"October",   pos:"n.", zh:"十月",   emoji:"🎃", chunks:"Oc-to-ber"},
      {w:"November",  pos:"n.", zh:"十一月", emoji:"🍁", chunks:"No-vem-ber"},
      {w:"December",  pos:"n.", zh:"十二月", emoji:"🎄", chunks:"De-cem-ber"}
    ]},

    // 原排 11/9，讓位給月份
    { id:"2026-11-13", title:"11 / 13", sub:"星期五 · VB 顏色 1", words:[
      {w:"brown",  pos:"adj.", zh:"棕色；咖啡色", emoji:"🟤", chunks:""},
      {w:"green",  pos:"adj.", zh:"綠色", emoji:"🟢", chunks:""},
      {w:"grey",   pos:"adj.", zh:"灰色（美式拼 gray）", emoji:"🩶", chunks:""},
      {w:"orange", pos:"adj.", zh:"橘色", emoji:"🟠", chunks:"o-range"},
      {w:"pink",   pos:"adj.", zh:"粉紅色", emoji:"🩷", chunks:""},
      {w:"purple", pos:"adj.", zh:"紫色", emoji:"🟣", chunks:"pur-ple"}
    ]},

    // 28 個字切完剩 5 個；原排 11/11，讓位給月份
    { id:"2026-11-15", title:"11 / 15", sub:"星期日 · VB 顏色 2", words:[
      {w:"red",    pos:"adj.", zh:"紅色", emoji:"🔴", chunks:""},
      {w:"white",  pos:"adj.", zh:"白色", emoji:"⚪", chunks:""},
      {w:"yellow", pos:"adj.", zh:"黃色", emoji:"🟡", chunks:"ye-llow"},
      // indigo／violet 是彩虹七色的靛、紫；violet 跟 purple 書上都寫紫色，中文加註才分得出來
      {w:"indigo", pos:"adj.", zh:"靛色（彩虹的靛）", emoji:"🔷", chunks:"in-di-go"},
      {w:"violet", pos:"adj.", zh:"紫色（彩虹的紫）", emoji:"🪻", chunks:"vi-o-let"}
    ]},

    // ─────────────────────────────────────────────────────────────────────
    // 星期 7 字（太一 2026-11-13 要求接在排程後面、不插隊；拆 6＋1）。
    // Wednesday 第一個 d 不發音，比照 knife 用 silent 畫淡（indexOf 抓到的正是第一個 d）。
    // ─────────────────────────────────────────────────────────────────────
    { id:"2026-11-16", title:"11 / 16", sub:"星期一 · 星期 1", words:[
      {w:"Monday",    pos:"n.", zh:"星期一", emoji:"1️⃣", chunks:"Mon-day"},
      {w:"Tuesday",   pos:"n.", zh:"星期二", emoji:"2️⃣", chunks:"Tues-day"},
      {w:"Wednesday", pos:"n.", zh:"星期三", emoji:"3️⃣", chunks:"Wednes-day", silent:"d"},
      {w:"Thursday",  pos:"n.", zh:"星期四", emoji:"4️⃣", chunks:"Thurs-day"},
      {w:"Friday",    pos:"n.", zh:"星期五", emoji:"5️⃣", chunks:"Fri-day"},
      {w:"Saturday",  pos:"n.", zh:"星期六", emoji:"6️⃣", chunks:"Sa-tur-day"}
    ]},

    // 以下延伸成「時間」主題（太一 2026-11-13 拍板：day、time 太簡單換成 holiday、noon；fall 用美式）
    { id:"2026-11-18", title:"11 / 18", sub:"星期三 · 星期 2 · 時間", words:[
      {w:"Sunday",    pos:"n.", zh:"星期日", emoji:"☀️", chunks:"Sun-day"},
      {w:"today",     pos:"n.", zh:"今天",   emoji:"📍", chunks:"to-day"},
      {w:"tomorrow",  pos:"n.", zh:"明天",   emoji:"➡️", chunks:"to-mo-rrow"},
      {w:"yesterday", pos:"n.", zh:"昨天",   emoji:"⬅️", chunks:"yes-ter-day"},
      {w:"week",      pos:"n.", zh:"一週；星期", emoji:"📆", chunks:""},
      {w:"weekend",   pos:"n.", zh:"週末",   emoji:"🎉", chunks:"week-end"}
    ]},

    { id:"2026-11-20", title:"11 / 20", sub:"星期五 · 一天的時段", words:[
      {w:"morning",   pos:"n.", zh:"早上",   emoji:"🌅", chunks:"mor-ning"},
      {w:"noon",      pos:"n.", zh:"中午",   emoji:"🕛", chunks:""},
      {w:"afternoon", pos:"n.", zh:"下午",   emoji:"🌤️", chunks:"af-ter-noon"},
      {w:"evening",   pos:"n.", zh:"傍晚；晚上", emoji:"🌇", chunks:"eve-ning"},
      {w:"night",     pos:"n.", zh:"夜晚",   emoji:"🌙", chunks:""},
      {w:"holiday",   pos:"n.", zh:"假日",   emoji:"🏖️", chunks:"ho-li-day"}
    ]},

    { id:"2026-11-22", title:"11 / 22", sub:"星期日 · 一年與季節", words:[
      {w:"spring",    pos:"n.", zh:"春天",   emoji:"🌱", chunks:""},
      {w:"summer",    pos:"n.", zh:"夏天",   emoji:"🍦", chunks:"su-mmer"},
      // fall 也是「跌倒」，但同拼法只能一筆，只放秋天
      {w:"fall",      pos:"n.", zh:"秋天（英式寫 autumn）", emoji:"🍂", chunks:""},
      {w:"winter",    pos:"n.", zh:"冬天",   emoji:"❄️", chunks:"win-ter"},
      {w:"month",     pos:"n.", zh:"月（一個月）", emoji:"🗓️", chunks:""},
      {w:"year",      pos:"n.", zh:"年",     emoji:"🎆", chunks:""}
    ]},

    // ─────────────────────────────────────────────────────────────────────
    // 2026-11-22 加字（太一確認）：比較級 4＋VB p8–9 16＋p10 方位 9＋p11–12 動詞 26
    // ＋回頭補 p2–4 102 字，從 11/23 起一三五日、每天 6 字。
    // 不收：then/well、數字、a/the/this 等虛詞、Mr./Mrs./Ms./Miss、mummy、theater（有 movie theater）；
    // 已有的字（look、play、listen、point、orange、fish、camera、radio…）不重複；
    // look at／point to／listen to／play with 併入已有的原形。
    // talk 比照 walk 標 silent l；cupboard 的 p 不發音、而且切 cup-board 音塊會唸成「杯子」，
    // 所以 chunks 填整字＋silent（同 knife）；breakfast 唸 brek，切 break 會教錯，留空。
    // ─────────────────────────────────────────────────────────────────────
    { id:"2026-11-23", title:"11 / 23", sub:"星期一 · 比較級", words:[
      {w:"softer", pos:"adj.", zh:"比較軟的", emoji:"🧸", chunks:"sof-ter"},
      {w:"harder", pos:"adj.", zh:"比較硬的", emoji:"🪨", chunks:"har-der"},
      {w:"heavier", pos:"adj.", zh:"比較重的", emoji:"🏋️", chunks:"hea-vi-er"},
      {w:"lighter", pos:"adj.", zh:"比較輕的", emoji:"🪶", chunks:"ligh-ter"},
      // day 太一 11/22 拿掉（11/13 就說過太簡單）；computer 換成 taller、再加 shorter（太一 11/22）
      {w:"taller", pos:"adj.", zh:"比較高的", emoji:"🦒", chunks:"ta-ller"},
      {w:"shorter", pos:"adj.", zh:"比較矮的；比較短的", emoji:"📏", chunks:"shor-ter"}
    ]},
    { id:"2026-11-25", title:"11 / 25", sub:"星期三 · VB 物品 2 · VB 形容詞 1", words:[
      {w:"monster", pos:"n.", zh:"怪物", emoji:"👾", chunks:"mon-ster"},
      {w:"robot", pos:"n.", zh:"機器人", emoji:"🤖", chunks:"ro-bot"},
      {w:"bag", pos:"n.", zh:"包包；書包", emoji:"🎒", chunks:""},
      {w:"box", pos:"n.", zh:"箱子", emoji:"📦", chunks:""},
      {w:"beautiful", pos:"adj.", zh:"漂亮的", emoji:"🌸", chunks:"beau-ti-ful"},
      {w:"big", pos:"adj.", zh:"大的", emoji:"🐘", chunks:""}
    ]},
    { id:"2026-11-27", title:"11 / 27", sub:"星期五 · VB 形容詞 2", words:[
      {w:"small", pos:"adj.", zh:"小的", emoji:"🐜", chunks:""},
      {w:"good", pos:"adj.", zh:"好的", emoji:"👍", chunks:""},
      {w:"long", pos:"adj.", zh:"長的", emoji:"📏", chunks:""},
      {w:"new", pos:"adj.", zh:"新的", emoji:"✨", chunks:""},
      {w:"happy", pos:"adj.", zh:"快樂的", emoji:"😄", chunks:"ha-ppy"},
      {w:"sad", pos:"adj.", zh:"難過的", emoji:"😢", chunks:""}
    ]},
    { id:"2026-11-29", title:"11 / 29", sub:"星期日 · VB 形容詞 3 · VB 方位 1", words:[
      {w:"ugly", pos:"adj.", zh:"醜的", emoji:"👹", chunks:"ug-ly"},
      {w:"sorry", pos:"adj.", zh:"對不起；抱歉的", emoji:"🙇", chunks:"so-rry"},
      {w:"in", pos:"prep.", zh:"在…裡面", emoji:"📥", chunks:""},
      {w:"on", pos:"prep.", zh:"在…上面", emoji:"🔝", chunks:""},
      {w:"under", pos:"prep.", zh:"在…下面", emoji:"⬇️", chunks:"un-der"},
      {w:"behind", pos:"prep.", zh:"在…後面", emoji:"🔙", chunks:"be-hind"}
    ]},
    { id:"2026-11-30", title:"11 / 30", sub:"星期一 · VB 方位 2 · VB 動詞 1", words:[
      {w:"in front of", pos:"prep.", zh:"在…前面", emoji:"⏩", chunks:""},
      {w:"between", pos:"prep.", zh:"在…中間", emoji:"↔️", chunks:"be-tween"},
      {w:"next to", pos:"prep.", zh:"在…旁邊", emoji:"👫", chunks:""},
      {w:"at", pos:"prep.", zh:"在（某個地點或時間）", emoji:"📍", chunks:""},
      {w:"with", pos:"prep.", zh:"和…一起", emoji:"🤝", chunks:""},
      {w:"say", pos:"v.", zh:"說", emoji:"💬", chunks:""}
    ]},
    { id:"2026-12-02", title:"12 / 2", sub:"星期三 · VB 動詞 2", words:[
      {w:"talk", pos:"v.", zh:"說話；聊天", emoji:"🗣️", chunks:"talk", silent:"l"},
      {w:"do", pos:"v.", zh:"做", emoji:"✅", chunks:""},
      {w:"have", pos:"v.", zh:"有；吃", emoji:"🤲", chunks:""},
      {w:"give", pos:"v.", zh:"給", emoji:"🎁", chunks:""},
      {w:"want", pos:"v.", zh:"想要", emoji:"🙋", chunks:""},
      {w:"like", pos:"v.", zh:"喜歡", emoji:"💗", chunks:""}
    ]},
    { id:"2026-12-04", title:"12 / 4", sub:"星期五 · VB 動詞 3", words:[
      {w:"love", pos:"v.", zh:"愛", emoji:"❤️", chunks:""},
      {w:"try", pos:"v.", zh:"試試看", emoji:"🤔", chunks:""},
      {w:"show", pos:"v.", zh:"給…看；展示", emoji:"🖼️", chunks:""},
      {w:"start", pos:"v.", zh:"開始", emoji:"🏁", chunks:""},
      {w:"stop", pos:"v.", zh:"停止", emoji:"🛑", chunks:""},
      {w:"sit", pos:"v.", zh:"坐下", emoji:"🪑", chunks:""}
    ]},
    // ─────────────────────────────────────────────────────────────────────
    // 2026-12-04 劍橋 Starters 考前衝刺（考試 2027-01-24，太一指定）：
    // 12/6–1/3 共 17 天、每天 6 字，從 Starters 官方字表挑（依歷屆考題出現頻率排）。
    // 原本 12/6–1/8 的 VB 動詞／動物／身體／衣服／家人／食物／家 20 個板塊，
    // 字與順序都不動，整批搬到考後第一個上課日 1/25 起（一天一個板塊）。
    // who／whose 的 w 不發音，比照 write 用 chunks 整字＋silent。
    // look at（已有 look）、closed（已有 close）、go to sleep（已有 sleep）
    // 是 Starters 字表的獨立詞條，照收不併。
    // ─────────────────────────────────────────────────────────────────────
    { id:"2026-12-06", title:"12 / 6", sub:"星期日 · 劍橋 Starters ① 動作 · 疑問詞", words:[
      {w:"look at", pos:"v.", zh:"看（look at＋東西）", emoji:"👀", chunks:""},
      {w:"nice", pos:"adj.", zh:"好的；不錯的", emoji:"😊", chunks:""},
      {w:"mum", pos:"n.", zh:"媽媽（英式；美式 mom）", emoji:"👩", chunks:""},
      {w:"put", pos:"v.", zh:"放", emoji:"📥", chunks:""},
      {w:"what", pos:"pron.", zh:"什麼", emoji:"❓", chunks:""},
      {w:"where", pos:"adv.", zh:"哪裡", emoji:"🗺️", chunks:""}
    ]},
    // 2026-12-06 太一在 Starters 字表 A–K 標紅點＝要排的字（沒標＝簡單、不排）。
    // 12/7 起先排標紅字（4 具體＋2 抽象），其中 36 個 9–12 月學過的「再學一次」（太一選 A），
    // 再接原本 12/6–1/3 排程裡 L–Z 的字（太一下週標完 L–Z 再調）。12/6 當天已開放，不動。
    // 考後排程裡被標紅的 31 個字搬來這裡，2 月的單元就不再重複；A–K 沒標的 18 字拿掉：
    // about、angry、bear、candy、closed、cool、dinner、don't worry、fishing、go to bed、go to sleep、grandma、grandmother、grandpa、hold、home、how many、how old。
    { id:"2026-12-07", title:"12 / 7", sub:"星期一 · 劍橋 Starters ② 家裡 · 代名詞", words:[
      {w:"kitchen", pos:"n.", zh:"廚房", emoji:"🍳", chunks:"ki-tchen"},
      {w:"bathroom", pos:"n.", zh:"浴室；廁所", emoji:"🛁", chunks:"bath-room"},
      {w:"door", pos:"n.", zh:"門", emoji:"🚪", chunks:""},
      {w:"garden", pos:"n.", zh:"花園", emoji:"🌷", chunks:"gar-den"},
      {w:"it", pos:"pron.", zh:"它", emoji:"👉", chunks:""},
      {w:"its", pos:"poss.", zh:"它的（its tail 它的尾巴）", emoji:"🐾", chunks:""}
    ]},
    { id:"2026-12-09", title:"12 / 9", sub:"星期三 · 劍橋 Starters ③ 身體 · 疑問詞", words:[
      {w:"arm", pos:"n.", zh:"手臂", emoji:"💪", chunks:""},
      {w:"ear", pos:"n.", zh:"耳朵", emoji:"👂", chunks:""},
      {w:"eye", pos:"n.", zh:"眼睛", emoji:"👁️", chunks:""},
      {w:"body", pos:"n.", zh:"身體", emoji:"🧍", chunks:"bo-dy"},
      {w:"how", pos:"adv.", zh:"怎麼；如何", emoji:"❔", chunks:""},
      {w:"again", pos:"adv.", zh:"再一次", emoji:"🔁", chunks:"a-gain"}
    ]},
    { id:"2026-12-11", title:"12 / 11", sub:"星期五 · 劍橋 Starters ④ 動物 · 代名詞", words:[
      {w:"elephant", pos:"n.", zh:"大象", emoji:"🐘", chunks:"e-le-phant"},
      {w:"giraffe", pos:"n.", zh:"長頸鹿", emoji:"🦒", chunks:"gi-raffe"},
      {w:"hippo", pos:"n.", zh:"河馬", emoji:"🦛", chunks:"hi-ppo"},
      {w:"crocodile", pos:"n.", zh:"鱷魚", emoji:"🐊", chunks:"cro-co-dile"},
      {w:"her", pos:"pron.", zh:"她的；她（Look at her.）", emoji:"👧", chunks:""},
      {w:"him", pos:"pron.", zh:"他（Look at him.）", emoji:"👦", chunks:""}
    ]},
    { id:"2026-12-13", title:"12 / 13", sub:"星期日 · 劍橋 Starters ⑤ 家裡 · 介系詞", words:[
      {w:"armchair", pos:"n.", zh:"扶手椅", emoji:"🛋️", chunks:"arm-chair"},
      {w:"cupboard", pos:"n.", zh:"櫥櫃", emoji:"🗄️", chunks:"cupboard", silent:"p"},
      {w:"dining room", pos:"n.", zh:"飯廳", emoji:"🍽️", chunks:""},
      {w:"hall", pos:"n.", zh:"大廳；走廊", emoji:"🚪", chunks:""},
      {w:"here", pos:"adv.", zh:"這裡", emoji:"👇", chunks:""},
      {w:"from", pos:"prep.", zh:"從；來自（I'm from Taiwan.）", emoji:"📍", chunks:""}
    ]},
    { id:"2026-12-14", title:"12 / 14", sub:"星期一 · 劍橋 Starters ⑥ 食物 · 連接詞", words:[
      {w:"bread", pos:"n.", zh:"麵包", emoji:"🍞", chunks:""},
      {w:"breakfast", pos:"n.", zh:"早餐", emoji:"🍳", chunks:""},
      {w:"burger", pos:"n.", zh:"漢堡", emoji:"🍔", chunks:"bur-ger"},
      {w:"fries", pos:"n.", zh:"薯條（英式 chips）", emoji:"🍟", chunks:""},
      {w:"for", pos:"prep.", zh:"給；為了（This is for you.）", emoji:"🎁", chunks:""},
      {w:"but", pos:"conj.", zh:"但是", emoji:"🔀", chunks:""}
    ]},
    { id:"2026-12-16", title:"12 / 16", sub:"星期三 · 劍橋 Starters ⑦ 衣服 · 代名詞", words:[
      {w:"dress", pos:"n.", zh:"洋裝", emoji:"👗", chunks:""},
      {w:"jeans", pos:"n.", zh:"牛仔褲", emoji:"👖", chunks:""},
      {w:"boots", pos:"n.", zh:"靴子", emoji:"👢", chunks:""},
      {w:"clothes", pos:"n.", zh:"衣服", emoji:"👚", chunks:""},
      {w:"hers", pos:"pron.", zh:"她的（東西）（It's hers.）", emoji:"👚", chunks:""},
      {w:"be", pos:"v.", zh:"是（am／is／are 的原形）", emoji:"😊", chunks:""}
    ]},
    // ─────────────────────────────────────────────────────────────────────
    // 2026-12-17 劍橋 Starters 拼字優先（太一在 12_拼字優先級 勾的 68 字，照勾選順序）：
    // 12/18–1/6 先排這 68 字、每天 6 字。已經排在後面的字直接搬過來（不重複）；
    // 12/17 以前學過的 20 字「再學一次」（同字不同 uid，欄位照抄原本那筆）：
    // train, plane, robot, fish, man, cupboard, lorry, onion, woman, garden, burger, bread, fries, hippo, bike, boat, kite, tomato, black, red。
    // 新增 1 字：cap（原本只有 baseball cap）。
    // 原本 12/18–1/22 被擠掉的字：A／B 級照原本順序接在後面排到 1/22，
    // 1/22 剩的 3 格補 C 級的前 3 個（come、get、choose）；其餘 C 級（含口語、虛詞）
    // 搬到考後 1/25 起最前面，原本考後的 VB 板塊順延，一天 6 字重新排滿。
    // ─────────────────────────────────────────────────────────────────────
    { id:"2026-12-18", title:"12 / 18", sub:"星期五 · 劍橋 Starters ⑧ 拼字優先 交通 · 水果 · 動物", words:[
      {w:"train",     pos:"n.", zh:"火車",         emoji:"🚆", chunks:"", relearn:true},
      {w:"helicopter", pos:"n.", zh:"直升機",     emoji:"🚁", chunks:"he-li-cop-ter", relearn:true},
      {w:"watermelon", pos:"n.", zh:"西瓜", emoji:"🍉", chunks:"wa-ter-me-lon"},
      {w:"monkey", pos:"n.", zh:"猴子", emoji:"🐒", chunks:"mon-key"},
      {w:"tree", pos:"n.", zh:"樹", emoji:"🌳", chunks:""},
      {w:"spider", pos:"n.", zh:"蜘蛛", emoji:"🕷️", chunks:"spi-der"}
    ]},
    { id:"2026-12-20", title:"12 / 20", sub:"星期日 · 劍橋 Starters ⑨ 拼字優先 動物 · 水果 · 交通", words:[
      {w:"chicken", pos:"n.", zh:"雞；雞肉", emoji:"🐔", chunks:"chi-cken"},
      {w:"plane",     pos:"n.", zh:"飛機",         emoji:"✈️", chunks:"", relearn:true},
      {w:"lime", pos:"n.", zh:"萊姆", emoji:"🍈", chunks:""},
      {w:"banana", pos:"n.", zh:"香蕉", emoji:"🍌", chunks:"ba-na-na"},
      {w:"robot", pos:"n.", zh:"機器人", emoji:"🤖", chunks:"ro-bot", relearn:true},
      {w:"fish",     pos:"n.", zh:"魚", emoji:"🐟", chunks:"", relearn:true}
    ]},
    { id:"2026-12-21", title:"12 / 21", sub:"星期一 · 劍橋 Starters ⑩ 拼字優先 衣服 · 人物 · 食物 · 家裡", words:[
      {w:"cap", pos:"n.", zh:"鴨舌帽；棒球帽", emoji:"🧢", chunks:""},
      {w:"man",   pos:"n.",   zh:"男人",       emoji:"👨", chunks:"", relearn:true},
      {w:"sausage", pos:"n.", zh:"香腸", emoji:"🌭", chunks:"sau-sage"},
      {w:"cupboard", pos:"n.", zh:"櫥櫃", emoji:"🗄️", chunks:"cupboard", silent:"p", relearn:true},
      {w:"skateboard", pos:"n.", zh:"滑板", emoji:"🛹", chunks:"skate-board"},
      {w:"pineapple", pos:"n.", zh:"鳳梨", emoji:"🍍", chunks:"pine-a-pple"}
    ]},
    { id:"2026-12-23", title:"12 / 23", sub:"星期三 · 劍橋 Starters ⑪ 拼字優先 學校 · 家裡 · 交通 · 動物", words:[
      {w:"rubber", pos:"n.", zh:"橡皮擦（英式；美式 eraser）", emoji:"🩹", chunks:"ru-bber"},
      {w:"juice", pos:"n.", zh:"果汁", emoji:"🧃", chunks:""},
      {w:"bedroom", pos:"n.", zh:"臥室", emoji:"🛏️", chunks:"bed-room"},
      {w:"lorry",     pos:"n.", zh:"卡車",         emoji:"🚚", chunks:"lo-rry", relearn:true},
      {w:"mouse", pos:"n.", zh:"老鼠（複數 mice）", emoji:"🐭", chunks:""},
      {w:"foot", pos:"n.", zh:"腳（複數 feet）", emoji:"🦶", chunks:""}
    ]},
    { id:"2026-12-25", title:"12 / 25", sub:"星期五 · 劍橋 Starters ⑫ 拼字優先 東西 · 人物 · 蔬果", words:[
      {w:"computer", pos:"n.", zh:"電腦", emoji:"💻", chunks:"com-pu-ter"},
      {w:"painting", pos:"n.", zh:"畫作", emoji:"🎨", chunks:"pain-ting"},
      {w:"onion",         pos:"n.", zh:"洋蔥",    emoji:"🧅", chunks:"on-ion", relearn:true},
      {w:"woman", pos:"n.",   zh:"女人",       emoji:"👩", chunks:"wo-man", relearn:true},
      {w:"garden", pos:"n.", zh:"花園", emoji:"🌷", chunks:"gar-den", relearn:true},
      {w:"apple", pos:"n.", zh:"蘋果", emoji:"🍎", chunks:"a-pple"}
    ]},
    { id:"2026-12-27", title:"12 / 27", sub:"星期日 · 劍橋 Starters ⑬ 拼字優先 身體 · 玩具 · 食物", words:[
      {w:"mouth", pos:"n.", zh:"嘴巴", emoji:"👄", chunks:""},
      {w:"teddy", pos:"n.", zh:"泰迪熊", emoji:"🧸", chunks:"te-ddy"},
      {w:"coconut", pos:"n.", zh:"椰子", emoji:"🥥", chunks:"co-co-nut"},
      {w:"burger", pos:"n.", zh:"漢堡", emoji:"🍔", chunks:"bur-ger", relearn:true},
      {w:"bread", pos:"n.", zh:"麵包", emoji:"🍞", chunks:"", relearn:true},
      {w:"fries", pos:"n.", zh:"薯條（英式 chips）", emoji:"🍟", chunks:"", relearn:true}
    ]},
    { id:"2026-12-28", title:"12 / 28", sub:"星期一 · 劍橋 Starters ⑭ 拼字優先 水果 · 動物 · 交通 · 玩具", words:[
      {w:"grape", pos:"n.", zh:"葡萄", emoji:"🍇", chunks:""},
      {w:"hippo", pos:"n.", zh:"河馬", emoji:"🦛", chunks:"hi-ppo", relearn:true},
      {w:"ruler", pos:"n.", zh:"尺", emoji:"📏", chunks:"ru-ler"},
      {w:"bike",       pos:"n.", zh:"腳踏車", emoji:"🚲", chunks:"", relearn:true},
      {w:"boat",       pos:"n.", zh:"船",         emoji:"⛵", chunks:"", relearn:true},
      {w:"doll",     pos:"n.", zh:"玩偶",   emoji:"🪆", chunks:"", relearn:true}
    ]},
    { id:"2026-12-30", title:"12 / 30", sub:"星期三 · 劍橋 Starters ⑮ 拼字優先 身體 · 玩具 · 食物", words:[
      {w:"hair", pos:"n.", zh:"頭髮", emoji:"💇", chunks:""},
      {w:"kite",   pos:"n.", zh:"風箏",   emoji:"🪁", chunks:"", relearn:true},
      {w:"nose", pos:"n.", zh:"鼻子", emoji:"👃", chunks:""},
      {w:"rice", pos:"n.", zh:"飯", emoji:"🍚", chunks:""},
      {w:"eat", pos:"v.", zh:"吃", emoji:"🍽️", chunks:""},
      {w:"milk", pos:"n.", zh:"牛奶", emoji:"🥛", chunks:""}
    ]},
    { id:"2027-01-01", title:"1 / 1", sub:"星期五 · 劍橋 Starters ⑯ 拼字優先 東西 · 蔬果 · 顏色", words:[
      {w:"mat", pos:"n.", zh:"墊子", emoji:"🟫", chunks:""},
      {w:"camera",   pos:"n.", zh:"照相機", emoji:"📷", chunks:"ca-me-ra", relearn:true},
      {w:"tomato",      pos:"n.", zh:"番茄",        emoji:"🍅", chunks:"to-ma-to", relearn:true},
      {w:"black",   pos:"adj.", zh:"黑色", emoji:"⚫", chunks:"", relearn:true},
      {w:"mango", pos:"n.", zh:"芒果", emoji:"🥭", chunks:"man-go"},
      {w:"baby", pos:"n.", zh:"嬰兒；寶寶", emoji:"👶", chunks:"ba-by"}
    ]},
    { id:"2027-01-03", title:"1 / 3", sub:"星期日 · 劍橋 Starters ⑰ 拼字優先 家具 · 動物 · 身體 · 水果", words:[
      {w:"desk",       pos:"n.", zh:"書桌",   emoji:"🪑", chunks:"", relearn:true},
      {w:"duck", pos:"n.", zh:"鴨子", emoji:"🦆", chunks:""},
      {w:"hand", pos:"n.", zh:"手", emoji:"✋", chunks:""},
      {w:"kiwi", pos:"n.", zh:"奇異果", emoji:"🥝", chunks:"ki-wi"},
      {w:"sofa", pos:"n.", zh:"沙發", emoji:"🛋️", chunks:"so-fa"},
      {w:"bag", pos:"n.", zh:"包包；書包", emoji:"🎒", chunks:"", relearn:true}
    ]},
    { id:"2027-01-04", title:"1 / 4", sub:"星期一 · 劍橋 Starters ⑱ 拼字優先 顏色 · 水果 · 食物", words:[
      {w:"red",    pos:"adj.", zh:"紅色", emoji:"🔴", chunks:"", relearn:true},
      {w:"pear", pos:"n.", zh:"梨子", emoji:"🍐", chunks:""},
      {w:"lemon", pos:"n.", zh:"檸檬", emoji:"🍋", chunks:"le-mon"},
      {w:"water", pos:"n.", zh:"水", emoji:"💧", chunks:"wa-ter"},
      {w:"ice cream", pos:"n.", zh:"冰淇淋", emoji:"🍦", chunks:""},
      {w:"food", pos:"n.", zh:"食物", emoji:"🍱", chunks:""}
    ]},
    { id:"2027-01-06", title:"1 / 6", sub:"星期三 · 劍橋 Starters ⑲ 拼字優先 食物 · 動物", words:[
      {w:"fruit", pos:"n.", zh:"水果", emoji:"🍓", chunks:""},
      {w:"meat", pos:"n.", zh:"肉", emoji:"🥩", chunks:""},
      {w:"cow", pos:"n.", zh:"乳牛", emoji:"🐄", chunks:""},
      {w:"donkey", pos:"n.", zh:"驢子", emoji:"🫏", chunks:"don-key"},
      {w:"bee", pos:"n.", zh:"蜜蜂", emoji:"🐝", chunks:""},
      {w:"jellyfish", pos:"n.", zh:"水母", emoji:"🪼", chunks:"je-lly-fish"}
    ]},
    { id:"2027-01-08", title:"1 / 8", sub:"星期五 · 劍橋 Starters ⑳ 家人朋友 · 食物 · 學校", words:[
      {w:"father", pos:"n.", zh:"父親", emoji:"👨", chunks:"fa-ther"},
      {w:"friend", pos:"n.", zh:"朋友", emoji:"🧑‍🤝‍🧑", chunks:""},
      {w:"child", pos:"n.", zh:"孩子", emoji:"🧒", chunks:""},
      {w:"children", pos:"n.", zh:"孩子們（child 的複數）", emoji:"👧", chunks:"chil-dren"},
      {w:"bean", pos:"n.", zh:"豆子", emoji:"🫘", chunks:""},
      {w:"keyboard", pos:"n.", zh:"鍵盤", emoji:"⌨️", chunks:"key-board"}
    ]},
    { id:"2027-01-10", title:"1 / 10", sub:"星期日 · 劍橋 Starters ㉑ 學校 · 玩具運動", words:[
      {w:"crayon", pos:"n.", zh:"蠟筆", emoji:"🖍️", chunks:"cray-on"},
      {w:"drawing", pos:"n.", zh:"圖畫", emoji:"🖼️", chunks:"draw-ing"},
      {w:"balloon", pos:"n.", zh:"氣球", emoji:"🎈", chunks:"ba-lloon"},
      {w:"bat", pos:"n.", zh:"球棒", emoji:"🏏", chunks:""},
      {w:"board game", pos:"n.", zh:"桌遊", emoji:"🎲", chunks:""},
      {w:"baseball cap", pos:"n.", zh:"棒球帽", emoji:"🧢", chunks:""}
    ]},
    { id:"2027-01-11", title:"1 / 11", sub:"星期一 · 劍橋 Starters ㉒ 地方 · 東西 · 人物", words:[
      {w:"apartment", pos:"n.", zh:"公寓（英式 flat）", emoji:"🏢", chunks:"a-part-ment"},
      {w:"flat", pos:"n.", zh:"公寓（英式；美式 apartment）", emoji:"🏢", chunks:""},
      {w:"bookshop", pos:"n.", zh:"書店（美式 bookstore）", emoji:"📚", chunks:"book-shop"},
      {w:"handbag", pos:"n.", zh:"手提包", emoji:"👜", chunks:"hand-bag"},
      {w:"classmate", pos:"n.", zh:"同學", emoji:"🧑‍🤝‍🧑", chunks:"class-mate"},
      {w:"kid", pos:"n.", zh:"小孩", emoji:"🧒", chunks:""}
    ]},
    { id:"2027-01-13", title:"1 / 13", sub:"星期三 · 劍橋 Starters ㉓ 人物 · 顏色 · 運動", words:[
      {w:"alien", pos:"n.", zh:"外星人", emoji:"👽", chunks:"a-li-en"},
      {w:"brown",  pos:"adj.", zh:"棕色；咖啡色", emoji:"🟤", chunks:"", relearn:true},
      {w:"grey",   pos:"adj.", zh:"灰色（美式拼 gray）", emoji:"🩶", chunks:"", relearn:true},
      {w:"badminton",  pos:"n.", zh:"羽毛球", emoji:"🏸", chunks:"bad-min-ton", relearn:true},
      {w:"baseball",   pos:"n.", zh:"棒球",   emoji:"⚾", chunks:"base-ball", relearn:true},
      {w:"hockey",     pos:"n.", zh:"曲棍球", emoji:"🏒", chunks:"ho-ckey", relearn:true}
    ]},
    { id:"2027-01-15", title:"1 / 15", sub:"星期五 · 劍橋 Starters ㉔ 運動 · 東西 · 家人", words:[
      {w:"football",     pos:"n.", zh:"足球（英式說法）", emoji:"⚽", chunks:"foot-ball", relearn:true},
      {w:"board",     pos:"n.", zh:"板子（黑板／白板）", emoji:"🧑‍🏫", chunks:"", relearn:true},
      {w:"bath",       pos:"n.", zh:"洗澡（泡澡）", emoji:"🛁", chunks:"", relearn:true},
      {w:"guitar",     pos:"n.", zh:"吉他", emoji:"🎸", chunks:"gui-tar",    teacherOnly:true, relearn:true},
      {w:"chocolate",     pos:"n.", zh:"巧克力",  emoji:"🍫", chunks:"", relearn:true},
      {w:"cousin", pos:"n.", zh:"表（堂）兄弟姊妹", emoji:"👦", chunks:"cou-sin", relearn:true}
    ]},
    { id:"2027-01-17", title:"1 / 17", sub:"星期日 · 劍橋 Starters ㉕ 人物 · 東西 · 動物", words:[
      {w:"sister", pos:"n.", zh:"姊妹", emoji:"👧", chunks:"si-ster"},
      {w:"person", pos:"n.", zh:"人（複數 people）", emoji:"🧑", chunks:"per-son"},
      {w:"music", pos:"n.", zh:"音樂", emoji:"🎵", chunks:"mu-sic"},
      {w:"rug", pos:"n.", zh:"小地毯", emoji:"🟫", chunks:""},
      {w:"poster", pos:"n.", zh:"海報", emoji:"🖼️", chunks:"po-ster"},
      {w:"tail", pos:"n.", zh:"尾巴", emoji:"🐒", chunks:""}
    ]},
    { id:"2027-01-18", title:"1 / 18", sub:"星期一 · 劍橋 Starters ㉖ 運動 · 動物 · 衣服", words:[
      {w:"tennis racket", pos:"n.", zh:"網球拍", emoji:"🎾", chunks:""},
      {w:"pet", pos:"n.", zh:"寵物", emoji:"🐕", chunks:""},
      {w:"skirt", pos:"n.", zh:"裙子", emoji:"👗", chunks:""},
      {w:"tablet", pos:"n.", zh:"平板電腦", emoji:"📱", chunks:"ta-blet"},
      {w:"zebra", pos:"n.", zh:"斑馬", emoji:"🦓", chunks:"ze-bra"},
      {w:"shorts", pos:"n.", zh:"短褲", emoji:"🩳", chunks:""}
    ]},
    { id:"2027-01-20", title:"1 / 20", sub:"星期三 · 劍橋 Starters ㉗ 食物 · 地方 · 動物", words:[
      {w:"meatballs", pos:"n.", zh:"肉丸", emoji:"🍝", chunks:"meat-balls"},
      {w:"sand", pos:"n.", zh:"沙子", emoji:"🏖️", chunks:""},
      {w:"store", pos:"n.", zh:"商店", emoji:"🏪", chunks:""},
      {w:"playground", pos:"n.", zh:"遊樂場；操場", emoji:"🛝", chunks:"play-ground"},
      {w:"shell", pos:"n.", zh:"貝殼", emoji:"🐚", chunks:""},
      {w:"polar bear", pos:"n.", zh:"北極熊", emoji:"🐻‍❄️", chunks:""}
    ]},
    { id:"2027-01-22", title:"1 / 22", sub:"星期五 · 劍橋 Starters ㉘ 綜合 · 動作", words:[
      {w:"smile", pos:"v./n.", zh:"微笑", emoji:"😊", chunks:""},
      {w:"pie", pos:"n.", zh:"派", emoji:"🥧", chunks:""},
      {w:"truck", pos:"n.", zh:"卡車", emoji:"🚚", chunks:""},
      {w:"come", pos:"v.", zh:"來", emoji:"👋", chunks:""},
      {w:"get", pos:"v.", zh:"拿到；得到", emoji:"🤲", chunks:""},
      {w:"choose", pos:"v.", zh:"選", emoji:"☝️", chunks:""}
    ]},
    // ─────────────────────────────────────────────────────────────────────
    // 考後（2027-01-25 起）：先排從考前擠出來的 Starters C 級字，
    // 再接原本 12/6–1/8 搬來的 VB 動詞／動物／身體／衣服／家人／食物／家（字與順序不變）。
    // ─────────────────────────────────────────────────────────────────────
    { id:"2027-01-25", title:"1 / 25", sub:"星期一 · 劍橋 Starters 補充 ① 動作 · 形容詞", words:[
      {w:"count", pos:"v.", zh:"數（數數）", emoji:"🔢", chunks:""},
      {w:"catch", pos:"v.", zh:"接住；抓", emoji:"🧤", chunks:""},
      {w:"clap", pos:"v.", zh:"拍手", emoji:"👏", chunks:""},
      {w:"complete", pos:"v.", zh:"完成", emoji:"✅", chunks:"com-plete"},
      {w:"end", pos:"n.", zh:"結尾；最後", emoji:"🔚", chunks:""},
      {w:"fantastic", pos:"adj.", zh:"太棒了；好極了", emoji:"🤩", chunks:"fan-ta-stic"}
    ]},
    { id:"2027-01-27", title:"1 / 27", sub:"星期三 · 劍橋 Starters 補充 ② 形容詞 · 口語", words:[
      {w:"great", pos:"adj.", zh:"很棒的", emoji:"🌟", chunks:""},
      {w:"favourite", pos:"adj.", zh:"最喜歡的（美式拼 favorite）", emoji:"❤️", chunks:""},
      {w:"fun", pos:"n./adj.", zh:"好玩（的）", emoji:"🎉", chunks:""},
      {w:"funny", pos:"adj.", zh:"好笑的", emoji:"😂", chunks:"fu-nny"},
      {w:"double", pos:"adj.", zh:"兩個一樣的（拼字說 double l＝ll）", emoji:"✌️", chunks:"dou-ble"},
      {w:"hooray", pos:"interj.", zh:"萬歲；好耶", emoji:"🎉", chunks:"hoo-ray"}
    ]},
    { id:"2027-01-29", title:"1 / 29", sub:"星期五 · 劍橋 Starters 補充 ③ 介系詞 · 時間", words:[
      {w:"bye", pos:"excl.", zh:"再見", emoji:"👋", chunks:""},
      {w:"behind", pos:"prep.", zh:"在…後面", emoji:"🔙", chunks:"be-hind", relearn:true},
      {w:"between", pos:"prep.", zh:"在…中間", emoji:"↔️", chunks:"be-tween", relearn:true},
      {w:"in front of", pos:"prep.", zh:"在…前面", emoji:"⏩", chunks:"", relearn:true},
      {w:"afternoon", pos:"n.", zh:"下午",   emoji:"🌤️", chunks:"af-ter-noon", relearn:true},
      {w:"evening",   pos:"n.", zh:"傍晚；晚上", emoji:"🌇", chunks:"eve-ning", relearn:true}
    ]},
    { id:"2027-01-31", title:"1 / 31", sub:"星期日 · 劍橋 Starters 補充 ④ 動作 · 學校", words:[
      {w:"ask",       pos:"v.", zh:"詢問；要求",       emoji:"🙋", chunks:"", relearn:true},
      {w:"know",   pos:"v.", zh:"知道",     emoji:"💡", chunks:"know", silent:"k", relearn:true},
      {w:"bounce",   pos:"v.", zh:"彈跳",   emoji:"⛹️", chunks:"", relearn:true},
      {w:"enjoy",    pos:"v.", zh:"享受",       emoji:"😊", chunks:"en-joy", relearn:true},
      {w:"alphabet", pos:"n.", zh:"字母（全部）", emoji:"🔤", chunks:"al-pha-bet", relearn:true},
      {w:"correct", pos:"v.", zh:"訂正；正確", emoji:"✅", chunks:"co-rrect", relearn:true}
    ]},
    { id:"2027-02-01", title:"2 / 1", sub:"星期一 · 劍橋 Starters 補充 ⑤ 學校 · 動作", words:[
      {w:"example", pos:"n.", zh:"例子；範例", emoji:"📝", chunks:"ex-am-ple", relearn:true},
      {w:"close",   pos:"v.", zh:"關閉",       emoji:"🚪", chunks:"", relearn:true},
      {w:"find",   pos:"v.", zh:"找到",     emoji:"🔍", chunks:"", relearn:true},
      {w:"English", pos:"n.", zh:"英語",       emoji:"🔤", chunks:"En-glish", relearn:true},
      {w:"cross",   pos:"v.", zh:"打叉 ×；交叉", emoji:"❌", chunks:"", relearn:true},
      {w:"drive",       pos:"v.", zh:"開（車）",   emoji:"🚌", chunks:"", relearn:true}
    ]},
    { id:"2027-02-03", title:"2 / 3", sub:"星期三 · 劍橋 Starters 補充 ⑥ 形容詞 · 疑問詞", words:[
      {w:"hobby",        pos:"n.", zh:"嗜好", emoji:"🧩", chunks:"ho-bby", relearn:true},
      {w:"beautiful", pos:"adj.", zh:"漂亮的", emoji:"🌸", chunks:"beau-ti-ful", relearn:true},
      {w:"dirty", pos:"adj.", zh:"髒的",   emoji:"🧦", chunks:"dir-ty", relearn:true},
      {w:"which", pos:"pron.", zh:"哪一個", emoji:"🤔", chunks:""},
      {w:"who", pos:"pron.", zh:"誰", emoji:"🙋", chunks:"who", silent:"w"},
      {w:"please", pos:"adv.", zh:"請", emoji:"🙏", chunks:""}
    ]},
    { id:"2027-02-05", title:"2 / 5", sub:"星期五 · 劍橋 Starters 補充 ⑦ 口語", words:[
      {w:"thing", pos:"n.", zh:"東西", emoji:"📦", chunks:""},
      {w:"me too", pos:"phr.", zh:"我也是", emoji:"🙋", chunks:""},
      {w:"would like", pos:"phr.", zh:"想要（禮貌的說法）", emoji:"🙏", chunks:""},
      {w:"pardon", pos:"interj.", zh:"什麼？（請再說一次）", emoji:"👂", chunks:"par-don"},
      {w:"well done", pos:"phr.", zh:"做得好", emoji:"👏", chunks:""},
      {w:"let's", pos:"phr.", zh:"我們來…吧", emoji:"🙌", chunks:""}
    ]},
    { id:"2027-02-07", title:"2 / 7", sub:"星期日 · 劍橋 Starters 補充 ⑧ 綜合", words:[
      {w:"see you", pos:"phr.", zh:"再見（待會見）", emoji:"👋", chunks:""},
      {w:"whose", pos:"pron.", zh:"誰的", emoji:"🙋", chunks:"whose", silent:"w"},
      {w:"scary", pos:"adj.", zh:"可怕的", emoji:"👻", chunks:"sca-ry"},
      {w:"wave", pos:"v.", zh:"揮手", emoji:"👋", chunks:""},
      {w:"skateboarding", pos:"n.", zh:"滑滑板（運動）", emoji:"🛹", chunks:"skate-boar-ding"},
      {w:"silly", pos:"adj.", zh:"傻的；好笑的", emoji:"🤪", chunks:"si-lly"}
    ]},
    { id:"2027-02-08", title:"2 / 8", sub:"星期一 · VB 動詞 4", words:[
      {w:"stand", pos:"v.", zh:"站", emoji:"🧍", chunks:""},
      {w:"jump", pos:"v.", zh:"跳", emoji:"🦘", chunks:""},
      {w:"throw", pos:"v.", zh:"丟；投", emoji:"🤾", chunks:""},
      {w:"pick up", pos:"v.", zh:"撿起來", emoji:"🫳", chunks:""},
      {w:"point", pos:"v.", zh:"指（出）", emoji:"👉", chunks:""},
      {w:"add", pos:"v.", zh:"加；增加", emoji:"➕", chunks:""}
    ]},
    { id:"2027-02-10", title:"2 / 10", sub:"星期三 · VB 動詞 5 · VB 動物 1", words:[
      {w:"spell", pos:"v.", zh:"拼（字）", emoji:"🔤", chunks:""},
      {w:"wear", pos:"v.", zh:"穿；戴", emoji:"👕", chunks:""},
      {w:"live", pos:"v.", zh:"住；生活", emoji:"🏡", chunks:""},
      {w:"drink", pos:"v.", zh:"喝", emoji:"🥤", chunks:""},
      {w:"sleep", pos:"v.", zh:"睡覺", emoji:"😴", chunks:""},
      {w:"animal", pos:"n.", zh:"動物", emoji:"🐾", chunks:"an-i-mal"}
    ]},
    { id:"2027-02-12", title:"2 / 12", sub:"星期五 · VB 動物 2", words:[
      {w:"bird", pos:"n.", zh:"鳥", emoji:"🐦", chunks:""},
      {w:"cat", pos:"n.", zh:"貓", emoji:"🐱", chunks:""},
      {w:"dog", pos:"n.", zh:"狗", emoji:"🐶", chunks:""},
      {w:"goat", pos:"n.", zh:"山羊", emoji:"🐐", chunks:""},
      {w:"sheep", pos:"n.", zh:"綿羊", emoji:"🐑", chunks:""},
      {w:"horse", pos:"n.", zh:"馬", emoji:"🐴", chunks:""}
    ]},
    { id:"2027-02-14", title:"2 / 14", sub:"星期日 · VB 動物 3 · VB 身體 1", words:[
      {w:"frog", pos:"n.", zh:"青蛙", emoji:"🐸", chunks:""},
      {w:"snake", pos:"n.", zh:"蛇", emoji:"🐍", chunks:""},
      {w:"lizard", pos:"n.", zh:"蜥蜴", emoji:"🦎", chunks:"li-zard"},
      {w:"tiger", pos:"n.", zh:"老虎", emoji:"🐯", chunks:"ti-ger"},
      {w:"head", pos:"n.", zh:"頭", emoji:"🙂", chunks:""},
      {w:"face", pos:"n.", zh:"臉", emoji:"😊", chunks:""}
    ]},
    { id:"2027-02-15", title:"2 / 15", sub:"星期一 · VB 身體 2 · VB 衣服 1", words:[
      {w:"leg", pos:"n.", zh:"腿", emoji:"🦵", chunks:""},
      {w:"shirt", pos:"n.", zh:"襯衫", emoji:"👔", chunks:""},
      {w:"T-shirt", pos:"n.", zh:"T恤", emoji:"👕", chunks:""},
      {w:"jacket", pos:"n.", zh:"夾克；外套", emoji:"🧥", chunks:"ja-cket"},
      {w:"trousers", pos:"n.", zh:"長褲（美式說 pants）", emoji:"👖", chunks:"trou-sers"},
      {w:"socks", pos:"n.", zh:"襪子", emoji:"🧦", chunks:""}
    ]},
    { id:"2027-02-17", title:"2 / 17", sub:"星期三 · VB 衣服 2 · VB 家人 1", words:[
      {w:"shoes", pos:"n.", zh:"鞋子", emoji:"👟", chunks:""},
      {w:"hat", pos:"n.", zh:"帽子", emoji:"👒", chunks:""},
      {w:"glasses", pos:"n.", zh:"眼鏡", emoji:"👓", chunks:"gla-sses"},
      {w:"family", pos:"n.", zh:"家人；家庭", emoji:"👨‍👩‍👧", chunks:"fa-mi-ly"},
      {w:"mother", pos:"n.", zh:"母親", emoji:"👩", chunks:"mo-ther"},
      {w:"dad", pos:"n.", zh:"爸爸", emoji:"👨", chunks:""}
    ]},
    { id:"2027-02-19", title:"2 / 19", sub:"星期五 · VB 家人 2 · VB 食物 1", words:[
      {w:"mom", pos:"n.", zh:"媽媽（英式 mum）", emoji:"👩", chunks:""},
      {w:"brother", pos:"n.", zh:"兄弟", emoji:"👦", chunks:"bro-ther"},
      {w:"grandfather", pos:"n.", zh:"祖父；爺爺", emoji:"👴", chunks:"grand-fa-ther"},
      {w:"birthday", pos:"n.", zh:"生日", emoji:"🎂", chunks:"birth-day"},
      {w:"lunch", pos:"n.", zh:"午餐", emoji:"🍱", chunks:""},
      {w:"egg", pos:"n.", zh:"蛋", emoji:"🥚", chunks:""}
    ]},
    { id:"2027-02-21", title:"2 / 21", sub:"星期日 · VB 食物 2 · VB 家 1", words:[
      {w:"french fries", pos:"n.", zh:"薯條", emoji:"🍟", chunks:""},
      {w:"cake", pos:"n.", zh:"蛋糕", emoji:"🍰", chunks:""},
      {w:"lemonade", pos:"n.", zh:"檸檬汁", emoji:"🍋", chunks:"le-mo-nade"},
      {w:"pea", pos:"n.", zh:"豌豆", emoji:"🫛", chunks:""},
      {w:"house", pos:"n.", zh:"房子", emoji:"🏠", chunks:""},
      {w:"room", pos:"n.", zh:"房間", emoji:"🚪", chunks:""}
    ]},
    { id:"2027-02-22", title:"2 / 22", sub:"星期一 · VB 家 2", words:[
      {w:"living room", pos:"n.", zh:"客廳", emoji:"🛋️", chunks:""},
      {w:"flower", pos:"n.", zh:"花", emoji:"🌼", chunks:"flow-er"},
      {w:"window", pos:"n.", zh:"窗戶", emoji:"🪟", chunks:"win-dow"},
      {w:"table", pos:"n.", zh:"桌子", emoji:"🪑", chunks:"ta-ble"},
      {w:"chair", pos:"n.", zh:"椅子", emoji:"🪑", chunks:""},
      {w:"clock", pos:"n.", zh:"時鐘", emoji:"🕰️", chunks:""}
    ]},
    { id:"2027-02-24", title:"2 / 24", sub:"星期三 · VB 家 3", words:[
      {w:"phone", pos:"n./v.", zh:"電話；打電話", emoji:"☎️", chunks:""},
      {w:"television", pos:"n.", zh:"電視（TV）", emoji:"📺", chunks:"te-le-vi-sion"}
    ]}
  ]
};

// ─────────────────────────────────────────────────────────────────────
// 🏆 常見 50 字精通（太一 2026-12-24）：上課帶學生用平板打字練到精通。
// 來源：cambridge-starters/06_真題高頻字表.md 前 50 個單字（片語略過），照排名切兩課。
// 12/25 太一指定把 hi、dad、girl、go、table 換掉，補上排名接下來的 again、draw、family、football、please。
// 只寫字串＝沿用上面單元裡同一個字的資料（中文、圖、音檔、💎精通都共用，精通是照拼字算的）。
// commonExtra 是單元裡沒有的字，或要特別處理的字（color 考卷印英式 colour，兩種都算對）。
// ─────────────────────────────────────────────────────────────────────
window.EN_WORDS.common = [
  { id:"common1", title:"第 1 課", words:["page","listen","question","example","part","look","write","name","read","like",
    "child","play","picture","book","duck","color","live","see","apple","again","number","draw","friend","family","good"]},
  { id:"common2", title:"第 2 課", words:["word","box","please","today","boy","football","love","nice","school","animal",
    "garden","right","tick","know","mum","tennis","answer","monster","new","put","street","zoo","great","house","photo"]}
];
window.EN_WORDS.commonExtra = [
  {w:"name",  pos:"n.", zh:"名字", emoji:"📛", chunks:""},
  {w:"zoo",   pos:"n.", zh:"動物園", emoji:"🦁", chunks:""},
  {w:"color", pos:"n./v.", zh:"顏色；著色（英式 colour 也算對）", emoji:"🖍️", chunks:"co-lor", alt:["colour"]}
];
