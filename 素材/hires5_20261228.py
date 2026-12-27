# 2026-12-28 太一：青蛙、倉鼠、麒麟、玄武、鳳凰 重畫得更細（點陣 2 倍密：一格 0.5 單位，App 顯示大小不變）。
# 做法：用圓／多邊形在格子上「塗」出身體 → 自動描深色外框 → 再點眼睛、腮紅等細節 → 同一列同色連成一條 rect。
# 用法：python3 hires5_20261228.py preview  → 輸出預覽 html；python3 hires5_20261228.py apply → 寫回 data/mons.js
import math, re, sys, os

PX = 0.5

class C:
    def __init__(s, w, h): s.w, s.h = w, h; s.g = [[None]*w for _ in range(h)]
    def put(s, x, y, c):
        x, y = int(x), int(y)
        if 0 <= x < s.w and 0 <= y < s.h: s.g[y][x] = c
    def ell(s, cx, cy, rx, ry, c):
        for y in range(s.h):
            for x in range(s.w):
                if ((x+.5-cx)/rx)**2 + ((y+.5-cy)/ry)**2 <= 1: s.g[y][x] = c
    def poly(s, pts, c):
        for y in range(s.h):
            for x in range(s.w):
                px, py, ins = x+.5, y+.5, False
                for i in range(len(pts)):
                    (x1, y1), (x2, y2) = pts[i], pts[i-1]
                    if (y1 > py) != (y2 > py) and px < (x2-x1)*(py-y1)/(y2-y1)+x1: ins = not ins
                if ins: s.g[y][x] = c
    def rect(s, x, y, w, h, c):
        for yy in range(y, y+h):
            for xx in range(x, x+w): s.put(xx, yy, c)
    def clear(s, x, y, w, h): s.rect(x, y, w, h, None)
    def trim(s):   # 去掉最下面的空白列：腳要踩在最後一列，草地上才不會浮空
        while s.h and all(c is None for c in s.g[-1]): s.g.pop(); s.h -= 1
        while s.h and all(c is None for c in s.g[0]): s.g.pop(0); s.h -= 1   # 上面空白也去掉，圖才不會變小
        return s
    def paste(s, o):
        for y in range(min(s.h, o.h)):
            for x in range(min(s.w, o.w)):
                if o.g[y][x] is not None: s.g[y][x] = o.g[y][x]
    def tint(s, x, y, w, h, c):   # 只塗已經有顏色的格子（畫條紋、花紋用）
        for yy in range(y, y+h):
            for xx in range(x, x+w):
                if 0 <= xx < s.w and 0 <= yy < s.h and s.g[yy][xx] is not None: s.g[yy][xx] = c
    def line(s, pts, r, c):   # 粗線：沿路徑放圓點
        for (x1, y1), (x2, y2) in zip(pts, pts[1:]):
            n = int(max(abs(x2-x1), abs(y2-y1))*3)+1
            for i in range(n+1):
                t = i/n; s.ell(x1+(x2-x1)*t, y1+(y2-y1)*t, r, r, c)
    def outline(s, keep=()):
        # 碰到透明的格子改成「自己顏色的深色版」，外框才不會一片死黑
        out = [row[:] for row in s.g]
        for y in range(s.h):
            for x in range(s.w):
                c = s.g[y][x]
                if c is None or c in keep: continue
                for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)):
                    nx, ny = x+dx, y+dy
                    if not (0 <= nx < s.w and 0 <= ny < s.h) or s.g[ny][nx] is None:
                        out[y][x] = dark(c); break
        s.g = out
    def svg(s, width, px=None):
        PX_ = px or PX
        rs = []
        for y, row in enumerate(s.g):
            x = 0
            while x < s.w:
                c = row[x]
                if c is None: x += 1; continue
                x2 = x
                while x2 < s.w and row[x2] == c: x2 += 1
                rs.append(f'<rect x="{fmt(x*PX_)}" y="{fmt(y*PX_)}" width="{fmt((x2-x)*PX_)}" height="{fmt(PX_)}" fill="{c}"/>')
                x = x2
        return (f'<svg class="hop" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {fmt(s.w*PX_)} {fmt(s.h*PX_)}" '
                f'width="{width}" shape-rendering="crispEdges">' + "".join(rs) + '</svg>')

def fmt(v): return ('%g' % round(v, 2))
def dark(c, k=.55):
    c = c.lstrip('#'); r, g, b = (int(c[i:i+2], 16) for i in (0, 2, 4))
    return '#%02x%02x%02x' % (int(r*k), int(g*k), int(b*k))

def eye(cv, x, y, big=False):   # 大眼：深色瞳孔＋白色反光（可愛的關鍵）
    E, W = '#2b2238', '#ffffff'
    if big:
        cv.rect(x, y, 3, 3, E); cv.put(x+1, y-1, E); cv.put(x+1, y+3, E); cv.put(x-1, y+1, E); cv.put(x+3, y+1, E)
        cv.put(x, y, W); cv.put(x+1, y, W); cv.put(x, y+1, W); cv.put(x+2, y+2, '#6a6a9a')
    else:
        cv.rect(x, y, 2, 2, E); cv.put(x, y, W)

# ---------------- 青蛙：圓滾滾、大眼睛凸在頭上、腮紅、笑嘴 ----------------
def frog():
    G, L, B, P = '#5cc23a', '#9be36a', '#e9f7b4', '#ff8fa8'
    cv = C(28, 22)
    cv.ell(5.5, 16.5, 4.5, 4.2, '#4aa52e')          # 後腿
    cv.ell(14.5, 14.5, 10.5, 6.8, G)                # 身體＋頭
    cv.ell(9.5, 6.2, 4.3, 4.3, G); cv.ell(19.5, 6.2, 4.3, 4.3, G)   # 眼睛凸起
    cv.ell(15.5, 17.5, 6.5, 3.8, B)                 # 肚子
    cv.ell(10, 20.3, 2.8, 1.4, G); cv.ell(20.5, 20.3, 2.8, 1.4, G)  # 前腳
    cv.ell(4, 20.6, 3, 1.2, '#4aa52e')
    cv.outline()
    cv.ell(9.5, 6.2, 3, 3, '#ffffff'); cv.ell(19.5, 6.2, 3, 3, '#ffffff')
    eye(cv, 9, 5, True); eye(cv, 19, 5, True)
    for x, y in ((12,12),(13,13),(14,13),(15,13),(16,13),(17,13),(18,12)): cv.put(x, y, '#2f6a1e')   # 笑嘴
    cv.rect(6, 11, 3, 2, P); cv.rect(21, 11, 3, 2, P)   # 腮紅
    cv.rect(7, 2, 2, 1, L); cv.rect(17, 2, 2, 1, L); cv.rect(12, 9, 3, 1, L)   # 亮面
    for x, y in ((8,20),(10,20),(12,20),(19,20),(21,20),(23,20)): cv.put(x, y, '#3a8a22')  # 腳趾縫
    return cv.svg(36)

# ---------------- 倉鼠：一顆糰子、鼓鼓臉頰、小手合在胸前 ----------------
def hamster():
    O, Cr, P, PK = '#f0a85a', '#fff3dc', '#ffb3c1', '#ff8fa8'
    cv = C(28, 22)
    cv.ell(7.5, 4.5, 2.8, 2.8, O); cv.ell(19.5, 4, 2.8, 2.8, O)     # 耳朵
    cv.ell(14, 13, 11.5, 8.6, O)                                     # 身體
    cv.ell(15, 15.5, 9, 6, Cr)                                       # 白肚臉
    cv.ell(9.5, 20.8, 2.4, 1.2, P); cv.ell(19.5, 20.8, 2.4, 1.2, P) # 腳
    cv.outline()
    cv.ell(7.5, 4.5, 1.4, 1.4, P); cv.ell(19.5, 4, 1.4, 1.4, P)     # 耳朵內
    cv.rect(12, 5, 4, 1, '#ffc887')                                  # 頭頂亮面
    eye(cv, 9, 9, True); eye(cv, 18, 9, True)
    cv.rect(14, 12, 2, 1, PK)                                        # 鼻子
    for x, y in ((13,13),(14,14),(15,14),(16,13)): cv.put(x, y, '#c0706a')   # ω 嘴
    cv.rect(5, 13, 3, 2, PK); cv.rect(21, 13, 3, 2, PK)             # 腮紅
    # 抱著瓜子：小手＋黑白條紋瓜子
    cv.rect(12, 17, 2, 2, P); cv.rect(16, 17, 2, 2, P)               # 小手合在胸前（拿瓜子在這麼小的格子會看成嘴巴）
    return cv.svg(36)

# ---------------- 麒麟：龍頭鹿角、火焰鬃毛、鱗片、金蹄、抬一隻前腳 ----------------
def qilin():
    T, S, Bl, Gd, F1, F2, F3 = '#2fae84', '#1f8565', '#f6dc8a', '#f5c518', '#e8452f', '#ff9a2a', '#ffd84a'
    cv = C(40, 32)
    # 火焰尾巴（往上捲）
    cv.poly([(9,17),(4,15),(1,9),(3,10),(2,4),(6,9),(6,3),(9,10),(10,14)], F1)
    cv.poly([(8,16),(5,13),(4,9),(6,11),(7,7),(9,13)], F2)
    cv.poly([(7,14),(6,11),(8,12)], F3)
    # 腿（後腿兩隻、前腿一隻站一隻抬）
    cv.poly([(10,20),(13,20),(12,26),(13,30),(10,30),(10,25)], S)
    cv.poly([(14,21),(17,21),(16.5,26),(17,30),(14,30),(14.5,25)], T)
    cv.poly([(25,20),(28,20),(28,26),(28.5,30),(25.5,30),(25.5,25)], T)
    cv.poly([(28,19),(31,18),(33.5,21),(33,24),(31,23),(30,21)], T)     # 抬起的前腳
    # 身體
    cv.ell(19, 17.5, 10.5, 5.6, T)
    cv.ell(20, 20, 8, 2.6, Bl)
    # 脖子＋頭（抬頭、往右）
    cv.poly([(24,15),(27,6),(32,5),(31,12),(29,17)], T)
    cv.ell(32, 7, 4.2, 3.6, T)
    cv.poly([(33,5.5),(39,7),(39,10),(34,10.5)], T)            # 吻部
    cv.outline()
    # 金蹄
    for x in (10, 14, 25): cv.rect(x, 29, 3 if x != 25 else 3, 2, Gd); cv.rect(x, 31, 3, 1, '#b8860b')
    cv.rect(32, 23, 2, 2, Gd)
    # 鱗片（交錯的小弧）
    for y in range(14, 19, 3):
        for x in range(12 + (y//3) % 2*2, 27, 4):
            cv.put(x, y, S); cv.put(x+1, y+1, S); cv.put(x+2, y, S)
    cv.rect(13, 20, 14, 1, '#e8c060')
    # 鹿角（金色、分叉往後上）
    cv.line([(30,4),(27,1),(25,0)], .6, Gd); cv.line([(28,2),(28.5,0)], .5, Gd)
    cv.line([(33,4),(31,1),(30,0)], .6, Gd); cv.line([(31.5,1.5),(33,0)], .5, Gd)
    # 火焰鬃毛沿脖子後緣
    for (x, y) in ((25,14),(25.5,11),(26,8),(27,5.5)):
        cv.poly([(x+1,y+1),(x-2.5,y-0.5),(x+0.5,y-2.5)], F1)
        cv.poly([(x+1,y+0.5),(x-1.2,y-0.4),(x+0.6,y-1.6)], F2)
    # 眼睛（銳利：上眼瞼＋金色瞳）
    cv.rect(32, 6, 3, 1, '#14302a'); cv.rect(33, 7, 2, 1, Gd); cv.put(34, 7, '#e8452f')
    cv.rect(37, 7, 1, 1, '#14302a')                            # 鼻孔
    cv.rect(35, 10, 4, 1, '#14302a')                           # 嘴線
    # 龍鬚
    cv.line([(38,10),(39,12),(38.5,14)], .35, Gd)
    cv.rect(31, 9, 2, 1, Bl)
    return cv.svg(50)

# ---------------- 玄武：大黑甲＋金邊龜甲紋、昂首（12/28 太一：拿掉蛇怕太可怕；水浪也拿掉）----------------
def tortoise():
    Sh, Hx, Rm, Bd, Wv, Wl = '#24324f', '#3f5f8f', '#e0b84a', '#6f9a86', '#3a8fd8', '#bfe8ff'
    cv = C(40, 26)
    cv.ell(10, 20.5, 3.4, 3.5, Bd); cv.ell(27, 20.5, 3.4, 3.5, Bd)    # 腿
    cv.poly([(29,15),(31.5,9),(35,5.5),(39.8,6.5),(39.8,12),(35,13),(33,17)], Bd)   # 昂起的脖子＋頭
    cv.poly([(6,16),(1,17.5),(1,19),(6,19)], Bd)                      # 尾巴
    cv.ell(18, 15, 14, 9, Sh)                                         # 龜殼
    cv.rect(4, 15, 29, 4, Sh)
    cv.outline()
    cv.rect(4, 18, 29, 1, Rm); cv.rect(5, 19, 27, 1, '#9a7a2a')       # 金邊
    for cx, cy in ((11,12),(18,9.5),(25,12),(14.5,15.5),(21.5,15.5)):
        h=[(cx-2.8,cy),(cx-1.4,cy-2.4),(cx+1.4,cy-2.4),(cx+2.8,cy),(cx+1.4,cy+2.4),(cx-1.4,cy+2.4)]
        cv.poly(h, Hx); cv.poly([(x*.62+cx*.38, y*.62+cy*.38) for x, y in h], '#2e4570')
        cv.put(cx-1, cy-2, '#8fb6ec')
    cv.rect(16, 6, 4, 1, Rm); cv.put(18, 5, Rm)                       # 殼頂金飾
    # 頭：眼睛（溫和但有神）、金色眉紋、嘴
    cv.rect(35, 8, 2, 2, '#ffffff'); cv.put(36, 9, '#2b2238'); cv.rect(34, 7, 3, 1, Rm)
    cv.rect(37, 11, 2, 1, '#2a4a3a')
    for x in (7, 10, 13, 24, 27, 30): cv.put(x, 23, '#3a4a3a')      # 腳爪
    return cv.trim().svg(50)

# ---------------- 鳳凰：雙翅高舉、長尾羽帶眼斑、頭冠三根羽毛 ----------------
def phoenix():
    R, O, Y, Gd, Tl, Pu = '#e23b2f', '#ff8a2a', '#ffd23f', '#f5c518', '#2fc0c8', '#9a4ad8'
    cv = C(40, 32)
    # 尾羽：三條長弧往左下
    for k, col in enumerate((R, O, Y)):
        pts = [(23,21),(16,22+k),(9,24+k*1.5),(3,25+k*2),(0.8,27+k*1.5)]
        cv.line(pts, 1.3 - k*.15, col)
    for k, (x, y) in enumerate(((4,24.5),(1.8,28.5),(9,25.5))):        # 尾端眼斑
        cv.ell(x, y, 1.8, 1.6, Tl); cv.ell(x, y, .8, .8, Pu)
    # 後翅（深紅）、前翅（橘黃分層）高舉
    cv.poly([(20,17),(11,9),(7,1),(12,3),(14,0),(18,4),(21,1),(23,9),(25,16)], '#b8281f')
    cv.poly([(22,18),(15,11),(12,3),(17,6),(19,2),(22,7),(25,3),(26,11),(27,17)], R)
    cv.poly([(23,17),(18,11),(16,6),(20,8),(22,5),(24,9),(26,7),(26.5,15)], O)
    cv.poly([(24,16),(21,12),(20,9),(23,10),(25,9),(25.8,14)], Y)
    # 身體＋脖子＋頭
    cv.ell(27, 20, 6, 4.6, R)
    cv.poly([(28,18),(30.5,10),(34.5,10),(32.5,19)], R)
    cv.ell(33, 9, 3.2, 3, R)
    cv.poly([(35.5,8),(39,9.5),(35.5,10.6)], Y)                         # 嘴
    cv.ell(28.5, 21.5, 3.8, 2.2, O)                                     # 胸前
    # 腳（金）
    cv.rect(25, 24, 1, 6, Gd); cv.rect(29, 24, 1, 6, Gd)
    cv.rect(23, 30, 4, 1, Gd); cv.rect(27, 30, 4, 1, Gd); cv.rect(22, 31, 10, 1, Gd)
    cv.outline(keep=(Gd,))
    # 頭冠：三根羽毛＋金珠
    for (x1, y1, x2, y2) in ((32,7,30,2),(33,6.5,33,1.5),(34,7,36,2.5)):
        cv.line([(x1,y1),(x2,y2)], .35, Gd); cv.ell(x2, y2, .8, .8, Y)
    cv.rect(33, 8, 2, 2, '#ffffff'); cv.put(34, 9, '#2b2238'); cv.rect(35, 9, 1, 1, '#2b2238')   # 眼
    cv.rect(31, 10, 2, 1, Y)                                            # 臉頰金紋
    for x in range(24, 31, 2): cv.put(x, 19, Y)                         # 身上羽紋
    return cv.svg(50)

DRAW = {'frog': frog, 'hamster': hamster, 'qilin': qilin, 'blacktortoise': tortoise, 'phoenix': phoenix}
HERE = os.path.dirname(os.path.abspath(__file__))
MONS = os.path.join(HERE, '..', 'data', 'mons.js')

def old_svgs():
    s = open(MONS, encoding='utf-8').read()
    return {k: re.search(r"id:'%s'.*?svg:'([^']*)'" % k, s, re.S).group(1) for k in DRAW}

if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else 'preview'
    new = {k: f() for k, f in DRAW.items()}
    if mode == 'preview':
        old = old_svgs()
        big = lambda v: v.replace('<svg ', '<svg style="height:150px;width:auto" ', 1)
        rows = "".join(f'<tr><td>{k}</td><td class=g>{old[k]}</td><td class=g>{new[k]}</td><td class=g>{big(old[k])}</td><td class=g>{big(new[k])}</td></tr>' for k in DRAW)
        out = sys.argv[2]
        open(out, 'w').write('<html><body style="font-family:sans-serif"><style>.g{background:#cfe9b0;padding:6px}</style><table>'
                             '<tr><th></th><th>舊（App 大小）</th><th>新</th><th>舊放大</th><th>新放大</th></tr>' + rows + '</table></body></html>')
        print('wrote', out, {k: v.count('<rect') for k, v in new.items()})
    else:
        s = open(MONS, encoding='utf-8').read()
        for k, v in new.items():
            s, n = re.subn(r"(id:'%s'.*?svg:')([^']*)(')" % k, lambda m: m.group(1) + v + m.group(3), s, count=1, flags=re.S)
            assert n == 1, k
        open(MONS, 'w', encoding='utf-8').write(s)
        print('applied', list(new))
