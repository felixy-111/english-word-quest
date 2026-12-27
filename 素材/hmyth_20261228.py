# 2026-12-28 太一：雷鳥、年獸、金烏、青龍要更細節；貔貅→火龍、九色鹿→暴龍。
# 神獸一律用 2 倍細點陣（同麒麟、鳳凰、玄武），工具沿用 hires5_20261228.py。
# 雷鳥／年獸／金烏／火龍／暴龍由 newmons2_20261228.py 取用；青龍是舊 id，這支 apply 只換青龍的圖。
import sys, os, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from hires5_20261228 import C, eye

EE = '#2b2238'

def fierce_eye(cv, x, y, iris='#ffd23f'):   # 神獸的眼睛：上眼瞼壓低＋亮色瞳孔，看起來有神不呆萌
    cv.rect(x-1, y-1, 4, 1, EE); cv.rect(x, y, 3, 2, '#ffffff'); cv.rect(x+1, y, 2, 2, iris); cv.put(x+2, y+1, EE)

# ---------------- 雷鳥：雙翅 V 字高舉、翅膀上有閃電、閃電頭冠、金爪 ----------------
def thunderbird():
    P, Pd, Pl, Y, Yl = '#4a3ad0', '#2e2290', '#8a7af0', '#ffe040', '#fff6a8'
    cv = C(40, 32)
    cv.poly([(18,15),(1,1),(3,7),(0,8),(4,12),(1,14),(6,17),(3,20),(17,21)], Pd)
    cv.poly([(22,15),(39,1),(37,7),(40,8),(36,12),(39,14),(34,17),(37,20),(23,21)], Pd)
    cv.poly([(18,16),(5,5),(8,10),(6,12),(10,15),(9,18),(18,20)], P)
    cv.poly([(22,16),(35,5),(32,10),(34,12),(30,15),(31,18),(22,20)], P)
    cv.poly([(16,23),(13,31),(18,28),(20,31),(22,28),(27,31),(24,23)], Pd)          # 尾羽
    cv.ell(20, 18, 5, 6.2, P); cv.ell(21, 20, 3, 4, Pl)
    cv.ell(22, 9.5, 4, 3.6, P)
    cv.poly([(19,7),(16,1),(18.5,4),(18,0),(21.5,5)], Y)                             # 閃電頭冠
    cv.outline(keep=(Y,))
    cv.poly([(25,8),(31,10),(28,11),(25,12)], Y); cv.put(30, 11, '#b88a10'); cv.put(29, 11, '#b88a10')
    fierce_eye(cv, 22, 8, '#7ae0ff')
    for pts in (((4,3),(9,8),(7,9),(13,14)), ((36,3),(31,8),(33,9),(27,14))):        # 翅膀閃電
        cv.line(list(pts), .45, Y)
    for x, y in ((3,13),(6,16),(8,19),(37,13),(34,16),(32,19)): cv.put(x, y, Yl)       # 羽緣亮點
    for x in (18, 22): cv.rect(x, 25, 1, 5, '#f5c518')
    for x in (17, 21): cv.rect(x, 30, 3, 1, '#f5c518'); cv.put(x, 31, '#b8860b'); cv.put(x+2, 31, '#b8860b')
    for x, y in ((12,24),(29,24),(10,1),(30,1)): cv.put(x, y, Yl)
    return cv.svg(50)

# ---------------- 年獸：舞獅大頭、金額帶＋金角、大圓眼、張嘴露牙、白鬃毛、金鱗身體 ----------------
def nian():
    R, Rd, Gd, Gl, Wh, Gn, Pk = '#e23b3b', '#a82424', '#f5c518', '#ffe58a', '#ffffff', '#2fb86a', '#ff8fa8'
    cv = C(40, 32)
    for cx, cy in ((4,15),(3,19),(6,17)): cv.ell(cx, cy, 2.6, 2.4, Wh)                # 毛尾巴
    cv.ell(15, 21, 10, 5.2, R)
    for x in (8, 12, 19, 23): cv.rect(x, 24, 3, 6, Rd)
    cv.ell(28, 13, 9, 8.6, R)                                                          # 大頭
    for cx, cy in ((19.5,7),(18.5,11),(18.5,15),(19.5,19),(22,22)): cv.ell(cx, cy, 2.4, 2.4, Wh)   # 白鬃
    cv.outline(keep=(Wh,))
    for x in (8, 12, 19, 23): cv.ell(x+1.5, 27.5, 2.2, 1.2, Wh); cv.rect(x, 30, 3, 2, Gd)          # 白毛腳套＋金腳
    for y in (18, 21):                                                                 # 身上金鱗
        for x in range(8 + (y % 2)*2, 24, 4): cv.put(x, y, Gd); cv.put(x+1, y+1, Gd); cv.put(x+2, y, Gd)
    cv.rect(7, 24, 18, 1, Gn)
    cv.rect(22, 5, 13, 2, Gd); cv.rect(23, 7, 11, 1, Gl)                              # 金額帶
    cv.poly([(27,5),(28.5,0),(30,5)], Gd); cv.put(28, 1, Gl)                         # 金角
    for ex in (24, 31):
        cv.ell(ex+1.5, 11, 2.8, 2.6, Wh); cv.rect(ex+1, 10, 2, 3, EE); cv.put(ex+1, 10, Wh)
        cv.rect(ex-1, 7, 5, 1, Gn)                                                    # 綠眉
    cv.ell(35.5, 14.5, 2.2, 1.6, Gd); cv.put(35, 14, Gl)                             # 金鼻
    cv.rect(26, 17, 12, 4, Rd); cv.rect(26, 17, 12, 1, Wh)                           # 張嘴＋上排牙
    for x in range(27, 38, 2): cv.put(x, 18, Wh)
    cv.rect(29, 19, 6, 2, Pk)
    for x, y in ((24,22),(27,22),(30,22),(33,22),(36,21)): cv.ell(x, y, 1.6, 1.4, Wh) # 白鬍子
    cv.put(22, 14, Gn); cv.put(37, 9, Gn)
    return cv.svg(50)

# ---------------- 金烏：太陽光輪＋光芒、三足金烏展翅、紅冠 ----------------
def goldencrow():
    import math
    S1, S2, S3, Gd, Go, Gl, Rd = '#c8341f', '#ee5a2a', '#ffb04a', '#ffd23f', '#d8961a', '#fff3b0', '#d0302a'
    sun = C(40, 32)                                                                    # 太陽放後面、顏色壓深，金烏才跳得出來
    for k in range(12):
        a = k * math.pi / 6
        sun.poly([(21+12.5*math.cos(a), 11+12.5*math.sin(a)), (21+8.5*math.cos(a+.25), 11+8.5*math.sin(a+.25)),
                  (21+8.5*math.cos(a-.25), 11+8.5*math.sin(a-.25))], S3)
    sun.ell(21, 11, 9.5, 9.5, S1); sun.ell(21, 11, 8, 8, S2)
    crow = C(40, 32)
    crow.poly([(13,19),(3,22),(6,23.5),(2,26),(8,25.5),(7,28.5),(15,22)], Go)         # 尾羽
    crow.poly([(15,16),(3,6),(7,6.5),(5,2),(10,5),(11,1),(16,7),(21,15)], Go)          # 後翅
    crow.poly([(18,16),(9,9),(13,9),(12,5),(16,9),(18,5),(21,12),(23,16)], Gd)         # 前翅
    crow.ell(20, 19, 6.4, 4.6, Gd); crow.poly([(22,15),(25,10),(29,10.5),(26,18)], Gd)
    crow.ell(27, 10.5, 3.6, 3.2, Gd)
    crow.outline()
    crow.poly([(29.5,9.5),(35,11),(29.5,12.5)], '#ff8a2a'); crow.put(33, 11, '#b85a10')
    for x, y in ((25,6),(26,5),(27,6),(28,5)): crow.put(x, y, Rd)                     # 紅冠
    fierce_eye(crow, 27, 9, Rd)
    for x, y in ((8,5),(11,7),(14,10),(16,12),(20,18),(23,19)): crow.put(x, y, Gl)
    for x in (17, 20, 23):                                                             # 三隻腳
        crow.rect(x, 23, 1, 7, '#c88a10'); crow.rect(x-1, 30, 3, 1, '#c88a10'); crow.put(x-1, 31, '#c88a10'); crow.put(x+1, 31, '#c88a10')
    sun.paste(crow)
    return sun.svg(50)

# ---------------- 青龍：S 形長身、藍鱗白腹、背鰭、金鹿角＋長鬚、四隻金爪 ----------------
def azuredragon():
    B, Bd, Bl, Bel, Gd, Cy = '#2f7fe0', '#1a56a8', '#7ac0ff', '#f0f4d8', '#f5c518', '#5ae0f0'
    cv = C(44, 28)
    path = [(2,18),(6,15),(11,16.5),(16,20),(21,20.5),(26,17.5),(30,14.5),(33,15.5)]
    LEGS = ((10,16.5),(15,20),(22,20.5),(27,16.5))
    for (x, y) in LEGS:                                                               # 四隻短腳
        cv.line([(x,y),(x+1.5,26)], 1, Bd)
    cv.line(path, 3, B)
    cv.ell(37, 14, 4.4, 3.4, B); cv.poly([(38,12),(43.8,13.5),(43.8,17),(38,17.5)], B)
    cv.poly([(3,17),(0,14),(0.5,19)], Cy)                                               # 尾鰭
    for i in range(1, len(path)-1):                                                     # 背鰭
        x, y = path[i]
        cv.poly([(x-1.6,y-2.6),(x,y-5.4),(x+1.6,y-2.6)], Cy)
    cv.outline(keep=(Cy,))
    cv.line([(x, y+1.6) for x, y in path[1:-1]], .9, Bel)                              # 白腹
    for x, y in path[1:-1]: cv.put(x, y-1, Bl); cv.put(x-2, y, Bl)                     # 鱗片亮點
    for (x, y) in LEGS: cv.rect(int(x), 27, 4, 1, Gd)                                 # 金爪
    cv.line([(36,11),(34,8),(32,6)], .5, Gd); cv.line([(34.5,8.5),(35.5,6)], .4, Gd)  # 鹿角
    cv.line([(38,11),(37,8),(37.5,6)], .45, Gd)
    fierce_eye(cv, 38, 13)
    cv.put(42, 14, EE); cv.rect(39, 17, 5, 1, '#0e3a78'); cv.put(40, 18, '#ffffff'); cv.put(42, 18, '#ffffff')
    cv.line([(43.5,16),(43,20),(41.5,22)], .3, Gd); cv.line([(40,17),(38.5,20),(39.5,22)], .3, Gd)  # 龍鬚
    for x, y in ((32,11),(31,9),(30,10.5)): cv.ell(x, y, 1, 1, '#1a3a8a')                 # 鬃毛
    cv.trim()
    return cv.svg(55)

# ---------------- 火龍：紅鱗、蝙蝠翼高舉、金角、背刺、尾巴火焰 ----------------
def firedragon():
    R, Rd, O, Y, Wm, Gd = '#e0382a', '#a01e18', '#ff9a3a', '#ffd84a', '#7a1810', '#f5c518'
    cv = C(40, 32)
    cv.poly([(16,17),(7,1),(11,3.5),(13,0),(17,4),(21,1),(22.5,8),(23,17)], Wm)        # 翅膜
    cv.line([(10,25),(5,24),(2,20),(1.5,16)], 1.5, R)                                  # 尾巴
    cv.poly([(1.5,17),(0,12),(2,14),(2.5,10),(4,15)], O); cv.poly([(1.5,16),(1,13),(3,15)], Y)
    for x in (9, 13, 21, 25): cv.rect(x, 24, 3, 6, Rd)
    cv.ell(17, 20.5, 9.5, 5.2, R); cv.ell(18, 23, 7, 2.2, O)
    cv.poly([(22,18),(26,9),(31,7.5),(30,17)], R)
    cv.ell(31, 8.5, 4.2, 3.4, R); cv.poly([(32,6.5),(39.5,8),(39.5,11.5),(32,11.5)], R)
    cv.outline()
    for x, y in ((12,8),(16,5),(19,9)): cv.line([(19,16),(x,y)], .3, '#c84a3a')          # 翅骨
    for x in range(10, 24, 3): cv.poly([(x,16),(x+1.2,13.5),(x+2.4,16)], Y)            # 背刺
    for x in (9, 13, 21, 25): cv.rect(x, 30, 3, 2, Gd)
    for y in (19, 22):
        for x in range(10 + (y % 2)*2, 26, 4): cv.put(x, y, Rd); cv.put(x+1, y+1, Rd)
    cv.line([(29,6),(26,2),(24,1)], .55, Gd); cv.line([(31.5,5.5),(30,1),(29,0)], .55, Gd)
    fierce_eye(cv, 32, 7, Y)
    cv.put(38, 8, EE); cv.rect(34, 11, 6, 1, Rd); cv.put(35, 12, '#ffffff'); cv.put(38, 12, '#ffffff')
    for x, y in ((39,6),(38,4),(39,2)): cv.put(x, y, '#c8c8c8')                       # 鼻孔冒煙
    return cv.svg(50)

# ---------------- 暴龍：大頭大嘴露牙、小短手、粗腿、尾巴平衡 ----------------
def trex():
    G, Gd, Bl, Wh = '#4fa84a', '#2f7a30', '#e8f0b0', '#ffffff'
    cv = C(36, 30)
    cv.poly([(12,13),(0,18),(1,20),(13,19)], G)                                        # 尾巴
    cv.ell(14, 23, 3.4, 5, Gd); cv.rect(11, 27, 6, 3, Gd)                              # 後面那隻腿
    cv.ell(17, 15.5, 8, 6.2, G); cv.ell(19, 18, 5.2, 3.6, Bl)
    cv.ell(19, 22, 3.8, 5, G); cv.rect(17, 27, 7, 3, G)                                # 前面那隻腿
    cv.poly([(21,12),(24,5),(30,4),(29,13)], G)
    cv.ell(28, 6.5, 6.5, 4.6, G); cv.rect(28, 9, 8, 3, G)                              # 頭＋下巴
    cv.outline()
    cv.rect(27, 9, 9, 1, '#7a1e1e'); cv.rect(27, 10, 9, 1, '#c0302a')                   # 嘴
    for x in range(28, 36, 2): cv.put(x, 9, Wh); cv.put(x+1, 10, Wh)                  # 牙齒
    fierce_eye(cv, 28, 4, '#ffb03a')
    cv.put(34, 5, '#1f4a1f')
    cv.rect(24, 15, 3, 1, G); cv.rect(26, 16, 1, 2, G); cv.put(27, 17, Wh)             # 小短手
    for x in range(9, 22, 3): cv.rect(x, 10, 1, 2, Gd)                                  # 背上條紋
    for x in (17, 19, 21, 23): cv.put(x, 29, Wh)                                        # 腳爪
    return cv.svg(45)

if __name__ == '__main__':
    # apply：只換青龍（其餘五隻由 newmons2 寫入）
    MONS = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'mons.js')
    s = open(MONS, encoding='utf-8').read()
    v = azuredragon()
    s, n = re.subn(r"(id:'azuredragon'.*?svg:')([^']*)(')", lambda m: m.group(1) + v + m.group(3), s, count=1, flags=re.S)
    assert n == 1
    open(MONS, 'w', encoding='utf-8').write(s); print('azuredragon applied')
