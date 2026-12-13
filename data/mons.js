/* 收集角色資料＋繪圖函式。角色直接存 SVG 字串；蛋仍用 20×20 字元格子 → SVG。
   格子字元：'.' 透明；k/w/e 來自 BASEPAL；其餘 a–f 由每隻怪獸的 pal 決定（pal 也可覆寫 BASEPAL）。
   畫風守則：面向右、腳踩第 19 列、眼睛 2×2 帶 1 格白色反光、外框用帶色深色不用純黑。 */
(function(){
  var BASEPAL = { k:'#3b2f4a', w:'#ffffff', e:'#2b2238' };
  var SIL = '#8a8a8a';
  var GRID = 20;

  /* 從「生字大冒險」搬來的動物＋兩隻神獸（2026-12-13 太一挑選：去掉麥塊怪物、天空生物、合成生物，
     神獸只留獨角獸、白虎；同日再拿掉貓咪、熊貓）。start:true＝一開始就擁有。svg 原樣照搬，不重畫。r：1 普通、2 稀有、3 神獸。n＝英文名（也是單字）。 */
  var MONS = [
    { id:'chicken', n:'chicken', zh:'小雞', r:1, start:true,
      svg:'<svg class="hop" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14" width="34" height="34" shape-rendering="crispEdges"><rect x="3" y="5" width="7" height="6" fill="#fff"/><rect x="8" y="2" width="4" height="4" fill="#fff"/><rect x="9" y="0.4" width="2" height="2" fill="#e23b3b"/><rect x="11.5" y="3.4" width="2.2" height="1.5" fill="#f5a623"/><rect x="9.5" y="3" width="1" height="1" fill="#333"/><rect x="4.2" y="11" width="1.3" height="2.6" fill="#f5a623"/><rect x="7" y="11" width="1.3" height="2.6" fill="#f5a623"/></svg>' },
    { id:'pig', n:'pig', zh:'小豬', r:1, start:true,
      svg:'<svg class="hop" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 12" width="42" height="32" shape-rendering="crispEdges"><rect x="2" y="3" width="12" height="7" fill="#f0a8b8"/><rect x="10.5" y="2" width="5.5" height="6" fill="#f0a8b8"/><rect x="14" y="4" width="2" height="3" fill="#e088a0"/><rect x="12" y="2.6" width="1" height="1" fill="#7a3a4a"/><rect x="3" y="10" width="2" height="2" fill="#d090a0"/><rect x="10" y="10" width="2" height="2" fill="#d090a0"/></svg>' },
    { id:'cow', n:'cow', zh:'乳牛', r:1, start:true,
      svg:'<svg class="hop" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 13" width="46" height="33" shape-rendering="crispEdges"><rect x="2" y="3" width="12" height="7" fill="#fafafa"/><rect x="4" y="3.5" width="3" height="3" fill="#3a2a1a"/><rect x="9" y="6" width="3" height="2.6" fill="#3a2a1a"/><rect x="12" y="2" width="5" height="6" fill="#fafafa"/><rect x="12.6" y="1" width="1.4" height="1.8" fill="#caa"/><rect x="15.4" y="1" width="1.4" height="1.8" fill="#caa"/><rect x="14.4" y="4.2" width="2.4" height="2.4" fill="#f5bcc8"/><rect x="12.6" y="3" width="1" height="1" fill="#333"/><rect x="3" y="10" width="2" height="2.6" fill="#cabbb0"/><rect x="10" y="10" width="2" height="2.6" fill="#cabbb0"/></svg>' },
    { id:'sheep', n:'sheep', zh:'綿羊', r:1, start:true,
      svg:'<svg class="hop" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 13" width="40" height="32" shape-rendering="crispEdges"><rect x="2" y="2" width="11" height="8" fill="#f4f0e8"/><rect x="2.5" y="1.4" width="10" height="2" fill="#fffdf8"/><rect x="11" y="4" width="4" height="5" fill="#4a4a4a"/><rect x="13" y="5.4" width="1" height="1" fill="#fff"/><rect x="3" y="10" width="1.8" height="2.6" fill="#777"/><rect x="9" y="10" width="1.8" height="2.6" fill="#777"/></svg>' },
    { id:'fox', n:'fox', zh:'狐狸', r:1,
      svg:'<svg class="hop" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 12" width="46" height="30" shape-rendering="crispEdges"><rect x="2" y="4" width="9" height="4.5" fill="#e8853a"/><rect x="2" y="7" width="9" height="1.8" fill="#fff"/><rect x="0" y="5" width="2.5" height="3" fill="#e8853a"/><rect x="10" y="2" width="5" height="6" fill="#e8853a"/><rect x="10" y="0.6" width="1.6" height="2" fill="#c96a25"/><rect x="13.4" y="0.6" width="1.6" height="2" fill="#c96a25"/><rect x="11" y="5" width="4" height="2.6" fill="#fff"/><rect x="14.4" y="5.6" width="1.2" height="1.2" fill="#333"/><rect x="11.8" y="3.2" width="1" height="1" fill="#333"/><rect x="3" y="8.5" width="1.6" height="2.6" fill="#3a2a1a"/><rect x="8" y="8.5" width="1.6" height="2.6" fill="#3a2a1a"/></svg>' },
    { id:'duck', n:'duck', zh:'鴨子', r:1,
      svg:'<svg class="hop" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 13" width="40" height="32" shape-rendering="crispEdges"><rect x="2" y="5" width="9" height="5" fill="#f5d23a"/><rect x="9" y="2" width="5" height="5" fill="#f5d23a"/><rect x="13" y="4" width="3" height="2" fill="#f08a2a"/><rect x="11" y="3" width="1" height="1" fill="#333"/><rect x="4" y="10" width="2" height="2" fill="#f08a2a"/><rect x="8" y="10" width="2" height="2" fill="#f08a2a"/></svg>' },
    { id:'rabbit', n:'rabbit', zh:'兔子', r:1,
      svg:'<svg class="hop" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 16" width="32" height="38" shape-rendering="crispEdges"><rect x="3" y="7" width="8" height="6" fill="#f0ece4"/><rect x="8" y="4" width="5" height="5" fill="#f0ece4"/><rect x="8.5" y="0" width="1.6" height="5" fill="#f0ece4"/><rect x="11" y="0" width="1.6" height="5" fill="#f0ece4"/><rect x="9" y="1" width="0.8" height="3" fill="#f5b8c4"/><rect x="11.4" y="1" width="0.8" height="3" fill="#f5b8c4"/><rect x="11.5" y="6" width="1" height="1" fill="#a55"/><rect x="4" y="13" width="2" height="2.5" fill="#ddd5c8"/><rect x="8" y="13" width="2" height="2.5" fill="#ddd5c8"/></svg>' },
    { id:'frog', n:'frog', zh:'青蛙', r:1,
      svg:'<svg class="hop" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 11" width="36" height="28" shape-rendering="crispEdges"><rect x="2" y="4" width="10" height="5" fill="#5cb83a"/><rect x="2.5" y="2" width="3" height="3" fill="#5cb83a"/><rect x="8.5" y="2" width="3" height="3" fill="#5cb83a"/><rect x="3" y="2.4" width="1.4" height="1.4" fill="#fff"/><rect x="9" y="2.4" width="1.4" height="1.4" fill="#fff"/><rect x="3.4" y="2.8" width="0.7" height="0.7" fill="#222"/><rect x="9.4" y="2.8" width="0.7" height="0.7" fill="#222"/><rect x="1" y="8" width="2.5" height="2" fill="#4a9a2e"/><rect x="10.5" y="8" width="2.5" height="2" fill="#4a9a2e"/></svg>' },
    { id:'turtle', n:'turtle', zh:'烏龜', r:1,
      svg:'<svg class="hop" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 11" width="40" height="28" shape-rendering="crispEdges"><rect x="3" y="3" width="9" height="5" fill="#3f8a4a"/><rect x="4" y="4" width="2" height="2" fill="#2c6435"/><rect x="8" y="4" width="2" height="2" fill="#2c6435"/><rect x="11" y="4" width="3" height="3" fill="#8ccf6a"/><rect x="12.5" y="4.8" width="1" height="1" fill="#333"/><rect x="3" y="8" width="2" height="2" fill="#8ccf6a"/><rect x="10" y="8" width="2" height="2" fill="#8ccf6a"/></svg>' },
    { id:'alpaca', n:'alpaca', zh:'羊駝', r:1,
      svg:'<svg class="hop" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 18" width="32" height="42" shape-rendering="crispEdges"><rect x="3" y="8" width="7" height="6" fill="#efe3cf"/><rect x="8" y="2" width="3" height="7" fill="#efe3cf"/><rect x="8" y="0.5" width="4" height="3" fill="#efe3cf"/><rect x="8" y="0" width="1" height="1.5" fill="#cabba0"/><rect x="11" y="0" width="1" height="1.5" fill="#cabba0"/><rect x="11" y="1.5" width="1" height="1" fill="#333"/><rect x="4" y="14" width="1.6" height="3.5" fill="#d8cab0"/><rect x="8" y="14" width="1.6" height="3.5" fill="#d8cab0"/></svg>' },
    { id:'hedgehog', n:'hedgehog', zh:'刺蝟', r:1,
      svg:'<svg class="hop" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 11" width="40" height="28" shape-rendering="crispEdges"><rect x="2" y="3" width="10" height="6" fill="#8a6a44"/><rect x="2" y="2" width="1.5" height="2" fill="#5a4428"/><rect x="4" y="1.5" width="1.5" height="2.5" fill="#5a4428"/><rect x="6" y="1.5" width="1.5" height="2.5" fill="#5a4428"/><rect x="8" y="2" width="1.5" height="2" fill="#5a4428"/><rect x="11" y="5" width="4" height="4" fill="#e8d0b0"/><rect x="14" y="6" width="1.5" height="1.5" fill="#3a2a1a"/><rect x="12" y="6" width="1" height="1" fill="#333"/><rect x="4" y="9" width="1.6" height="1.8" fill="#6a5238"/><rect x="8" y="9" width="1.6" height="1.8" fill="#6a5238"/></svg>' },
    { id:'axolotl', n:'axolotl', zh:'六角恐龍', r:1,
      svg:'<svg class="hop" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 12" width="46" height="28" shape-rendering="crispEdges"><rect x="0" y="5.5" width="4" height="2.3" fill="#f7a8c8"/><rect x="3" y="4.6" width="11" height="3.6" fill="#f9b4d0"/><rect x="13" y="4.1" width="5" height="4.3" fill="#f9b4d0"/><rect x="17.6" y="5.1" width="1.3" height="2.3" fill="#f9b4d0"/><rect x="12.4" y="2.2" width="1.2" height="2.2" fill="#ff8ab8"/><rect x="14" y="1.8" width="1.2" height="2.4" fill="#ff8ab8"/><rect x="15.6" y="2.2" width="1.2" height="2.2" fill="#ff8ab8"/><rect x="15.4" y="5.1" width="1.4" height="1.4" fill="#fff"/><rect x="15.8" y="5.4" width="0.7" height="0.8" fill="#222"/><rect x="13.3" y="6.7" width="1.3" height="1" fill="#ff8ab8"/><rect x="14.5" y="7.1" width="2.1" height="0.8" fill="#e06a98"/><rect x="5" y="5" width="1.5" height="1.5" fill="#ffd0e4"/><rect x="8.4" y="5.5" width="1.5" height="1.5" fill="#ffd0e4"/><rect x="11" y="5" width="1.5" height="1.5" fill="#ffd0e4"/><rect x="4.2" y="8.2" width="1.6" height="2.3" fill="#e488ac"/><rect x="7.6" y="8.2" width="1.6" height="2.3" fill="#e488ac"/><rect x="11" y="8.2" width="1.6" height="2.3" fill="#e488ac"/><rect x="13.8" y="8.2" width="1.6" height="2.3" fill="#e488ac"/></svg>' },
    { id:'penguin', n:'penguin', zh:'企鵝', r:2,
      svg:'<svg class="hop" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 16" width="34" height="38" shape-rendering="crispEdges"><rect x="3" y="2" width="8" height="12" fill="#2b3a4a"/><rect x="4.5" y="6" width="5" height="7.5" fill="#f4f6f8"/><rect x="4.2" y="3.6" width="1.4" height="1.4" fill="#fff"/><rect x="8.4" y="3.6" width="1.4" height="1.4" fill="#fff"/><rect x="4.6" y="4" width="0.7" height="0.8" fill="#111"/><rect x="8.8" y="4" width="0.7" height="0.8" fill="#111"/><rect x="6" y="5.4" width="2" height="1.2" fill="#f0a030"/><rect x="1.6" y="6" width="1.6" height="5" fill="#2b3a4a"/><rect x="10.8" y="6" width="1.6" height="5" fill="#2b3a4a"/><rect x="3.6" y="14" width="2.6" height="1.6" fill="#f0a030"/><rect x="7.8" y="14" width="2.6" height="1.6" fill="#f0a030"/></svg>' },
    { id:'snowfox', n:'arctic fox', zh:'雪狐', r:2,
      svg:'<svg class="hop" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 12" width="46" height="30" shape-rendering="crispEdges"><rect x="2" y="4" width="9" height="4.5" fill="#eef2f7"/><rect x="2" y="7" width="9" height="1.8" fill="#fff"/><rect x="0" y="3.4" width="2.5" height="3" fill="#dfe8f2"/><rect x="10" y="2" width="5" height="6" fill="#eef2f7"/><rect x="10" y="0.6" width="1.6" height="2" fill="#c8d6e4"/><rect x="13.4" y="0.6" width="1.6" height="2" fill="#c8d6e4"/><rect x="11" y="5" width="4" height="2.6" fill="#fff"/><rect x="14.4" y="5.6" width="1.2" height="1.2" fill="#334"/><rect x="11.8" y="3.2" width="1" height="1" fill="#4a7bc8"/><rect x="3" y="8.5" width="1.6" height="2.6" fill="#c8d6e4"/><rect x="8" y="8.5" width="1.6" height="2.6" fill="#c8d6e4"/></svg>' },
    { id:'deer', n:'deer', zh:'梅花鹿', r:2,
      svg:'<svg class="hop" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 17" width="38" height="40" shape-rendering="crispEdges"><rect x="2" y="8" width="9" height="5" fill="#c8924a"/><rect x="4" y="9" width="1.4" height="1.4" fill="#fff"/><rect x="7" y="10" width="1.4" height="1.4" fill="#fff"/><rect x="9" y="4" width="5" height="5.5" fill="#c8924a"/><rect x="11.5" y="5.6" width="1.1" height="1.1" fill="#333"/><rect x="9.5" y="1.6" width="1.2" height="3" fill="#8a6238"/><rect x="8.4" y="0.6" width="1.2" height="1.6" fill="#8a6238"/><rect x="10.7" y="0.4" width="1.4" height="1.4" fill="#8a6238"/><rect x="12.6" y="1.6" width="1.2" height="3" fill="#8a6238"/><rect x="13.6" y="0.6" width="1.2" height="1.6" fill="#8a6238"/><rect x="3" y="13" width="1.7" height="3.5" fill="#a0713a"/><rect x="8.5" y="13" width="1.7" height="3.5" fill="#a0713a"/></svg>' },
    { id:'unicorn', n:'unicorn', zh:'獨角獸', r:3,
      svg:'<svg class="hop" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 16" width="50" shape-rendering="crispEdges"><rect x="3" y="6" width="10" height="6" fill="#fff"/><rect x="1" y="6" width="3" height="4" fill="#c8a8e8"/><rect x="0.5" y="9" width="2" height="3" fill="#a87fd0"/><rect x="11" y="3" width="5" height="6" fill="#fff"/><rect x="14" y="-0.5" width="1.3" height="3.5" fill="#f5c518"/><rect x="11.5" y="2" width="3.5" height="2.5" fill="#e23b3b"/><rect x="11.5" y="2" width="3.5" height="0.9" fill="#f5872a"/><rect x="11.5" y="3.6" width="3.5" height="0.9" fill="#3fd0e0"/><rect x="13.5" y="5" width="1.5" height="1.5" fill="#7a5"/><rect x="14" y="5.4" width="0.8" height="0.9" fill="#222"/><rect x="4" y="12" width="1.8" height="3" fill="#e0e0e0"/><rect x="9.5" y="12" width="1.8" height="3" fill="#e0e0e0"/></svg>' },
    { id:'whitetiger', n:'white tiger', zh:'白虎', r:3,
      svg:'<svg class="hop" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 14" width="50" shape-rendering="crispEdges"><rect x="2" y="5" width="11" height="6" fill="#f4f4f6"/><rect x="4" y="5" width="1" height="3" fill="#333"/><rect x="6" y="5" width="1" height="4" fill="#333"/><rect x="8" y="5" width="1" height="3" fill="#333"/><rect x="10" y="5" width="1" height="4" fill="#333"/><rect x="0" y="6" width="3" height="2" fill="#f4f4f6"/><rect x="0" y="6" width="1" height="1" fill="#333"/><rect x="12" y="3" width="6" height="6" fill="#f4f4f6"/><rect x="12.5" y="2" width="1.5" height="2" fill="#f4f4f6"/><rect x="16" y="2" width="1.5" height="2" fill="#f4f4f6"/><rect x="13.5" y="5" width="1.4" height="1.4" fill="#5a8"/><rect x="14" y="5.4" width="0.7" height="0.8" fill="#222"/><rect x="13" y="3.5" width="0.8" height="1" fill="#333"/><rect x="16" y="3.5" width="0.8" height="1" fill="#333"/><rect x="16.5" y="6.5" width="1.5" height="1" fill="#f5a"/><rect x="3" y="11" width="2" height="2.5" fill="#ddd"/><rect x="9" y="11" width="2" height="2.5" fill="#ddd"/></svg>' }
  ];

  var EGGS = {
    normal:{
      pal:{ a:'#fff3d6', b:'#ecd9a8', c:'#7cc96a', d:'#ffb38a' },
      px:[
        '....................',
        '....................',
        '....................',
        '....................',
        '....................',
        '........kkkk........',
        '.......kaaaak.......',
        '......kawaaaak......',
        '......kwaacaak......',
        '.....kaaaaaaaak.....',
        '.....kaacaaaaak.....',
        '....kaaaaaaadaak....',
        '....kaaaaaaaaaak....',
        '....kadaaacaaabk....',
        '....kaaaaaaaaabk....',
        '....kaaacaaadabk....',
        '....kbaaaaaaabbk....',
        '.....kbaadaabbk.....',
        '.....kbbbbbbbbk.....',
        '......kkkkkkkk......'
      ] },
    xmas:{
      pal:{ a:'#e2504a', b:'#b93a3a', c:'#3fa55a', f:'#ffd23f' },
      px:[
        '....................',
        '....................',
        '....................',
        '....................',
        '....................',
        '........kkkk........',
        '.......kaaaak.......',
        '......kawaaaak......',
        '......kwaafaak......',
        '.....kaaaaaaaak.....',
        '.....kwwwwwwwwk.....',
        '....kcccccccccck....',
        '....kcfccfccfcck....',
        '....kcccccccccck....',
        '....kwwwwwwwwwwk....',
        '....kaaaaaaaaabk....',
        '....kbafaaafabbk....',
        '.....kbaaaaabbk.....',
        '.....kbbbbbbbbk.....',
        '......kkkkkkkk......'
      ] }
  };

  function color(ch, pal, sil){
    if(ch === '.') return null;
    if(sil) return SIL;
    return (pal && pal[ch]) || BASEPAL[ch] || null;
  }

  /* 把格子轉成 <rect> 字串；同一列相連的同色格子合併成一塊。回傳字串，rect 數量可用 pix.count 查。 */
  function pix(rows, pal, sil){
    var out = '', n = 0;
    for(var y = 0; y < rows.length; y++){
      var row = rows[y], x = 0;
      while(x < row.length){
        var c = color(row.charAt(x), pal, sil);
        if(!c){ x++; continue; }
        var s = x;
        while(x < row.length && color(row.charAt(x), pal, sil) === c) x++;
        out += '<rect x="'+s+'" y="'+y+'" width="'+(x-s)+'" height="1" fill="'+c+'"/>';
        n++;
      }
    }
    pix.count = n;
    return out;
  }

  function wrap(cls, body){
    return '<svg class="'+cls+'" viewBox="0 0 '+GRID+' '+GRID+'" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>';
  }

  var byId = {}, cache = {};
  for(var i = 0; i < MONS.length; i++) byId[MONS[i].id] = MONS[i];

  function monSVG(id, opts){
    var sil = !!(opts && opts.silhouette), key = id + (sil ? '|s' : '');
    if(cache[key]) return cache[key];
    var m = byId[id];
    if(!m) return '';
    // 剪影：把所有填色換成灰色（白色眼睛也一起變灰，只剩輪廓）
    return (cache[key] = sil ? m.svg.replace(/fill="#[0-9a-fA-F]{3,6}"/g, 'fill="'+SIL+'"') : m.svg);
  }

  function eggSVG(kind){
    var key = 'egg|' + kind;
    if(cache[key]) return cache[key];
    var g = EGGS[kind] || EGGS.normal;
    return (cache[key] = wrap('hop', pix(g.px, g.pal, false)));
  }

  window.MONS = MONS;
  window.MONGRID = GRID;
  window.BASEPAL = BASEPAL;
  window.EGGS = EGGS;
  window.pix = pix;
  window.monSVG = monSVG;
  window.eggSVG = eggSVG;
})();
