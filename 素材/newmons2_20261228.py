# 2026-12-28 太一：普通補到 40、稀有 30、神獸 15（新增 16＋16＋6）。
# 太一指定「新的一樣用原來的格數，怕差太多」→ 一格＝1 單位、不描邊，跟原本 47 隻同一個密度。
# 繪圖工具沿用 hires5_20261228.py 的 C（圓／多邊形塗格子）。
# 用法：python3 newmons2_20261228.py preview <out.html> ／ apply（插進 data/mons.js 的 MONS 最後）
import sys, os, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from hires5_20261228 import C

E, W = '#2b2238', '#ffffff'
def eye(cv, x, y, hi=False):
    cv.put(x, y, E)
    if hi: cv.put(x, y-1, W)

def out(cv): return cv.svg(int(cv.w*2.5), px=1)

# ===================== 普通 =====================
def bird():
    B, Bl, Dk, Y = '#4a9be8', '#d4ecff', '#2f6fb8', '#ffc83a'
    cv = C(12, 10)
    cv.poly([(3,4),(0,3),(0,6),(3,7)], Dk)
    cv.ell(6, 6, 4, 3, B); cv.ell(7, 7, 2.6, 2, Bl); cv.ell(4.5, 5.6, 2.4, 1.5, Dk)
    cv.ell(9, 3.5, 2.4, 2.2, B); cv.rect(11, 3, 1, 1, Y)
    eye(cv, 9, 3); cv.put(7, 9, '#f08a2a'); cv.put(5, 9, '#f08a2a')
    return out(cv)

def fish():   # 金魚缸：在草地上也合理
    Bw, Rim, O, Od = '#cdeeff', '#eefaff', '#ff8a2a', '#e8602a'
    cv = C(14, 13)
    cv.ell(7, 7, 6.5, 5.8, Bw); cv.rect(3, 1, 8, 1, Rim); cv.rect(3, 12, 8, 1, '#8fc8e8')
    cv.ell(7.5, 7, 2.8, 2, O); cv.poly([(5,7),(2.5,5),(2.5,9.5)], Od); cv.put(7, 4, Od)
    eye(cv, 9, 6); cv.put(11, 3, W); cv.put(10, 2, W)
    cv.rect(2, 10, 2, 1, '#5cb83a'); cv.put(2, 9, '#5cb83a')
    return out(cv)

def jellyfish():
    P, Pl, L = '#ff9ad5', '#ffd0ec', '#c89af0'
    cv = C(12, 13)
    cv.ell(6, 5, 5.2, 4.5, P); cv.clear(0, 6, 12, 4); cv.rect(1, 5, 10, 1, Pl)
    cv.ell(4, 2, 1.2, .8, Pl)
    for i, x in enumerate((2, 4, 6, 8, 10)):
        for y in range(6, 13): cv.put(x + (1 if (y+i) % 4 == 0 else 0), y, L)
    eye(cv, 4, 3); eye(cv, 8, 3); cv.put(3, 4, '#ff6fa8'); cv.put(9, 4, '#ff6fa8')
    return out(cv)

def bee():
    Y, Dk, Wg = '#ffd23f', '#3b2f2f', '#e8f6ff'
    cv = C(12, 10)
    cv.ell(4.5, 2.5, 2, 1.6, Wg); cv.ell(7, 2.2, 2, 1.6, Wg)
    cv.ell(6, 6, 4.6, 3, Y); cv.tint(4, 0, 1, 10, Dk); cv.tint(6, 0, 1, 10, Dk)
    cv.put(1, 6, Dk); eye(cv, 9, 5); cv.put(10, 6, '#ff8fa8')
    cv.put(4, 9, Dk); cv.put(7, 9, Dk); cv.put(9, 1, Dk); cv.put(10, 0, Dk)
    return out(cv)

def butterfly():
    P, Pu, Dk = '#ff7ab8', '#b07af0', '#3b2f4a'
    cv = C(15, 12)
    for cx in (3.5, 11.5):
        cv.ell(cx, 4, 3.4, 3, P); cv.ell(cx, 8.8, 2.6, 2.2, Pu)
    cv.put(3, 3, W); cv.put(11, 3, W); cv.put(3, 9, '#ffe066'); cv.put(11, 9, '#ffe066')
    cv.rect(7, 2, 1, 10, Dk); cv.put(6, 0, Dk); cv.put(8, 0, Dk); cv.put(6, 1, Dk); cv.put(8, 1, Dk)
    return out(cv)

def ladybird():
    R, Dk = '#e23b3b', '#2b2238'
    cv = C(12, 9)
    cv.ell(10, 5.5, 2, 2, Dk); cv.ell(5.5, 5, 5, 3.6, R); cv.clear(0, 8, 12, 1)
    for x, y in ((3,3),(6,2),(8,4),(4,6),(7,6)): cv.put(x, y, Dk)
    cv.put(10, 4, W); cv.put(11, 2, Dk)
    for x in (2, 5, 8): cv.put(x, 8, Dk)
    return out(cv)

def owl():
    Br, Bl, O = '#a8774a', '#f0d9b0', '#f5a623'
    cv = C(12, 13)
    cv.ell(6, 7.5, 5, 5.2, Br); cv.ell(6, 9.3, 3.3, 3.2, Bl)
    cv.put(1, 1, Br); cv.put(2, 2, Br); cv.put(10, 1, Br); cv.put(9, 2, Br)
    cv.ell(4, 5, 1.8, 1.8, W); cv.ell(8, 5, 1.8, 1.8, W); eye(cv, 4, 5); eye(cv, 8, 5)
    cv.put(6, 6, O); cv.put(6, 7, O)
    for x in (5, 7): cv.put(x, 9, '#c8a878'); cv.put(x-1, 11, '#c8a878')
    cv.put(4, 12, O); cv.put(7, 12, O)
    return out(cv)

def bat():
    Pu, Dk, Pk = '#7a6a9a', '#5a4a7a', '#ff9ab8'
    cv = C(16, 10)
    cv.poly([(6,3),(0,1),(1,4),(2,3.5),(2.5,6),(4,5),(5,7),(7,6)], Dk)
    cv.poly([(10,3),(16,1),(15,4),(14,3.5),(13.5,6),(12,5),(11,7),(9,6)], Dk)
    cv.ell(8, 5, 2.6, 3.2, Pu); cv.put(6, 1, Pu); cv.put(9, 1, Pu)
    cv.put(7, 4, W); cv.put(9, 4, W); cv.put(7, 5, E); cv.put(9, 5, E); cv.put(6, 6, Pk); cv.put(10, 6, Pk)
    cv.put(7, 9, Dk); cv.put(9, 9, Dk)
    return out(cv)

def caterpillar():
    G1, G2, Hd = '#7ad04a', '#5cb83a', '#9be36a'
    cv = C(16, 8)
    for i in range(5): cv.ell(2.2 + i*2.5, 5, 1.8, 1.9, G1 if i % 2 else G2)
    cv.ell(14, 4, 2, 2.3, Hd)
    eye(cv, 14, 3, hi=True); cv.put(15, 5, '#ff8fa8'); cv.put(13, 1, '#3b2f2f'); cv.put(15, 1, '#3b2f2f'); cv.put(13, 0, '#ffd23f')
    for i in range(5): cv.put(2 + i*2.5, 7, '#3a8a22')
    for i in range(5): cv.put(2 + i*2.5, 4, '#ffe066')
    return out(cv)

def goose():
    Wh, Gr, O = '#ffffff', '#e2e2e8', '#f5872a'
    cv = C(14, 14)
    cv.ell(6, 9, 5.2, 3, Wh); cv.ell(5, 8.6, 3, 1.5, Gr); cv.poly([(1,8),(0,6),(2,7)], Wh)
    cv.rect(9, 3, 2, 6, Wh); cv.ell(10, 3, 2, 1.8, Wh); cv.rect(12, 3, 2, 1, O); cv.put(12, 2, O)
    eye(cv, 10, 2)
    for x in (5, 8): cv.put(x, 12, O); cv.put(x, 13, O); cv.put(x+1, 13, O)
    return out(cv)

def raccoon():
    G, Dk, Wh = '#9a9aa2', '#3b3b44', '#f0f0f2'
    cv = C(16, 12)
    cv.ell(7, 7.5, 5.4, 3.4, G)
    cv.rect(0, 5, 3, 2, G); cv.put(0, 5, Dk); cv.put(0, 6, Dk); cv.put(2, 5, Dk); cv.put(2, 6, Dk)
    cv.ell(12, 5, 3.5, 3, G); cv.put(10, 1, G); cv.put(13, 1, G)
    cv.rect(10, 4, 5, 2, Dk); cv.put(11, 4, W); cv.put(14, 4, W); cv.rect(13, 6, 3, 1, Wh); cv.put(15, 5, E)
    for x in (3, 5, 9, 11): cv.put(x, 10, G); cv.put(x, 11, Dk)
    return out(cv)

def beaver():
    Br, Dt, Tl = '#a0672f', '#c8915a', '#6a4a3a'
    cv = C(16, 11)
    cv.ell(1.8, 8, 1.9, 2.6, Tl); cv.put(1, 7, '#8a6a5a'); cv.put(2, 9, '#8a6a5a')
    cv.ell(7, 6.5, 5, 3.6, Br); cv.ell(8, 7.6, 3, 2, Dt)
    cv.ell(12, 4.8, 3, 2.6, Br); cv.put(10, 2, Br); cv.ell(14, 5.6, 1.6, 1.2, Dt)
    eye(cv, 12, 4, hi=True); cv.put(15, 5, E); cv.put(14, 7, W); cv.put(15, 7, W)
    for x in (4, 9): cv.put(x, 10, '#5a3a1a')
    return out(cv)

def starfish():
    O, Ol = '#ff9a4a', '#ffc48a'
    cv = C(13, 12)
    cv.poly([(6.5,0),(8.2,4.2),(13,4.5),(9.3,7.4),(10.8,12),(6.5,9.4),(2.2,12),(3.7,7.4),(0,4.5),(4.8,4.2)], O)
    for x, y in ((6,2),(10,5),(2,5),(4,10),(9,10)): cv.put(x, y, Ol)
    eye(cv, 5, 6); eye(cv, 8, 6); cv.put(6, 7, '#c0502a'); cv.put(7, 7, '#c0502a'); cv.put(4, 7, '#ff7a8a'); cv.put(9, 7, '#ff7a8a')
    return out(cv)

def mole():
    Dk, Pk, Lt = '#5a4a5a', '#ff9ab0', '#7a6a7a'
    cv = C(14, 10)
    cv.rect(0, 8, 14, 2, '#8a5a35'); cv.put(1, 7, '#8a5a35'); cv.put(12, 7, '#a0703f')
    cv.ell(7, 5.5, 5.8, 3.6, Dk); cv.ell(6, 4, 3, 1.2, Lt)
    cv.ell(12.8, 6, 1.3, 1, Pk); eye(cv, 10, 4); cv.rect(9, 7, 2, 1, Pk); cv.rect(3, 7, 2, 1, Pk)
    return out(cv)

def otter():
    Br, Cr, Dk = '#8a5a35', '#f0d4a8', '#4a2f1a'
    cv = C(16, 11)
    cv.ell(1.8, 8.5, 2, 1, Br)
    cv.ell(7.5, 7, 5.8, 3, Br); cv.ell(9, 8, 3.6, 1.6, Cr)
    cv.ell(13, 4.6, 2.7, 2.4, Br); cv.ell(14, 5.6, 1.6, 1, Cr); cv.put(11, 2, Br)
    eye(cv, 13, 4, hi=True); cv.put(15, 5, Dk)
    cv.ell(10.5, 7.5, 1.2, 1, '#ffb0c8'); cv.put(10, 7, '#ff7aa0')   # 抱著貝殼
    for x in (4, 7, 11): cv.put(x, 10, Dk)
    return out(cv)

def seal():
    G, Lt, Dk = '#a8b8c8', '#dbe5ee', '#6a7a8a'
    cv = C(16, 10)
    cv.poly([(3,7),(0,5),(0,9),(2,9)], Dk)
    cv.ell(8, 6.8, 6, 2.8, G); cv.ell(9, 7.8, 4, 1.4, Lt)
    cv.ell(12.8, 4.6, 2.8, 2.6, G); cv.ell(14, 5.6, 1.6, 1, Lt)
    cv.put(12, 4, E); cv.put(12, 3, W); cv.put(15, 5, E); cv.put(13, 6, Dk)
    cv.poly([(8,8),(10,10),(7,10)], Dk)
    return out(cv)

# ===================== 稀有 =====================
def sea(cv):    # 水裡的動物下面墊一條水浪，在草地上才不奇怪
    cv.rect(0, cv.h-2, cv.w, 2, '#3a8fd8')
    for x in range(0, cv.w, 4): cv.rect(x, cv.h-2, 2, 1, '#bfe8ff')

def dolphin():
    B, Bl = '#5aa8e8', '#dff0ff'
    cv = C(18, 13)
    cv.poly([(4,6),(1,3),(0,5),(1.5,7),(0,9),(2,8.5),(4,8)], B)
    cv.ell(9, 6.5, 6.5, 3, B); cv.ell(10, 8, 4.5, 1.3, Bl); cv.rect(15, 6, 3, 2, B); cv.rect(15, 7, 3, 1, Bl)
    cv.poly([(8,4),(10,1),(11,4)], B); eye(cv, 13, 5, hi=True); cv.put(14, 7, '#ff9ab8')
    sea(cv)
    return out(cv)

def whale():
    B, Lt, Sp = '#3a6fb8', '#cfe4ff', '#bfe8ff'
    cv = C(20, 13)
    cv.poly([(4,6),(0,3),(1,6),(0,9),(4,8)], B)
    cv.ell(11, 7, 8, 3.8, B); cv.rect(8, 9, 10, 1, Lt); cv.rect(9, 10, 8, 1, Lt)
    for x in (10, 12, 14, 16): cv.put(x, 9, B)
    eye(cv, 15, 6, hi=True); cv.put(16, 8, '#ff9ab8')
    cv.put(12, 2, Sp); cv.put(11, 1, Sp); cv.put(13, 1, Sp); cv.put(10, 0, Sp); cv.put(14, 0, Sp)
    sea(cv)
    return out(cv)

def shark():
    G, Wh = '#8aa0b8', '#f4f8fb'
    cv = C(20, 12)
    cv.poly([(4,6),(0,2),(1,6),(0,10),(4,8)], G)
    cv.ell(10.5, 6.5, 8, 3, G); cv.ell(12, 8, 6, 1.4, Wh); cv.poly([(8,4),(11,0),(12,4)], G)
    cv.poly([(10,8),(8,10),(12,9)], '#6a809a')
    eye(cv, 15, 5, hi=True)
    for x in (14, 16): cv.put(x, 7, '#6a809a')
    cv.put(15, 7, W); cv.put(17, 7, W)
    sea(cv)
    return out(cv)

def octopus():
    R, Rl = '#ff7a8a', '#ffb0b8'
    cv = C(14, 13)
    cv.ell(7, 5, 5, 4.6, R)
    for x in (2, 4, 6, 8, 10, 12):
        cv.put(x, 9, R); cv.put(x, 10, R); cv.put(x + (-1 if x < 7 else 1), 11, R); cv.put(x + (-1 if x < 7 else 1), 12, R)
    cv.ell(5, 5, 1.4, 1.4, W); cv.ell(9, 5, 1.4, 1.4, W); eye(cv, 5, 5); eye(cv, 9, 5)
    cv.put(4, 7, '#ff5a7a'); cv.put(10, 7, '#ff5a7a'); cv.put(6, 2, Rl); cv.put(8, 1, Rl); cv.put(7, 7, '#c03a5a')
    return out(cv)

def parrot():
    R, B, Y, G = '#e23b3b', '#2f7fe8', '#ffd23f', '#3fb85a'
    cv = C(12, 15)
    cv.rect(4, 11, 2, 4, B); cv.put(3, 13, B)
    cv.ell(6, 8, 3.4, 4.2, R); cv.ell(5, 9, 2.2, 3, B); cv.tint(3, 7, 4, 1, Y); cv.tint(3, 8, 4, 1, G)
    cv.ell(7, 4, 3, 2.8, R); cv.rect(9, 4, 2, 2, '#f0e8c8'); cv.put(10, 6, '#3b3b3b')
    cv.put(8, 3, W); cv.put(8, 4, E)
    cv.put(6, 12, '#5a5a5a'); cv.put(8, 12, '#5a5a5a')
    return out(cv)

def flamingo():
    P, Pd, Dk = '#ff8fb8', '#e8608f', '#2b2238'
    cv = C(12, 18)
    cv.ell(5, 7.5, 4, 2.6, P); cv.ell(4, 7.2, 2.4, 1.6, Pd)
    cv.line([(8,7),(9,5),(8,3),(9,1.5)], .5, P); cv.ell(9.5, 1.5, 1.6, 1.2, P)
    cv.rect(11, 1, 1, 2, '#f5f0e0'); cv.put(11, 3, Dk); eye(cv, 9, 1)
    cv.rect(5, 10, 1, 8, Pd); cv.line([(6,10),(7.5,12.5),(6,14)], .3, Pd); cv.put(6, 17, Pd)
    return out(cv)

def peacock():
    G, Gd, B, Bd = '#2a9a6a', '#f5c518', '#2a6ad8', '#1a4aa8'
    cv = C(20, 16)
    cv.ell(7.5, 8, 7.5, 7.8, G); cv.clear(0, 13, 20, 3)
    for x, y in ((2,4),(5,1),(9,1),(12,4),(2,9),(5,6),(9,6),(12,9),(7,11)):
        cv.put(x, y, Gd); cv.put(x+1, y, B); cv.put(x, y+1, B); cv.put(x+1, y+1, Gd)
    cv.ell(14, 10.5, 2.6, 3.4, B); cv.rect(14, 4, 2, 6, B); cv.ell(15.5, 4, 1.6, 1.5, B)
    cv.rect(17, 4, 1, 1, '#f0c890'); eye(cv, 16, 3); cv.put(15, 1, Bd); cv.put(16, 0, Gd); cv.put(14, 0, Gd)
    cv.put(13, 14, '#a88a5a'); cv.put(15, 14, '#a88a5a'); cv.put(13, 15, '#a88a5a'); cv.put(15, 15, '#a88a5a')
    return out(cv)

def camel():
    T, Td = '#d8a860', '#b8884a'
    cv = C(18, 16)
    cv.ell(7, 5.5, 2.4, 2.4, T); cv.ell(11, 5.5, 2.4, 2.4, T)
    cv.ell(9, 8, 6, 2.8, T); cv.poly([(13,7),(14,3),(16,2),(17,4),(16,5),(15,9)], T)
    cv.rect(15, 2, 3, 2, T); eye(cv, 16, 2); cv.put(17, 4, Td)
    for x in (4, 6, 11, 13): cv.rect(x, 10, 1, 6, Td)
    cv.put(2, 7, Td); cv.put(2, 8, Td); cv.put(1, 9, '#6a4a2a')
    return out(cv)

def rhino():
    G, Gd, H = '#8a9298', '#6a7278', '#f0e8d0'
    cv = C(20, 13)
    cv.ell(9, 6.5, 7, 4, G); cv.poly([(14,3),(19,5),(19,9),(14,10)], G)
    cv.poly([(17,5),(19,1),(19.5,5)], H); cv.put(16, 4, H); cv.put(14, 2, G); eye(cv, 15, 6)
    for x in (3, 6, 11, 14): cv.rect(x, 10, 2, 3, Gd)
    cv.put(2, 5, Gd); cv.put(1, 6, Gd)
    return out(cv)

def gorilla():
    D, F, Dk = '#3b3a44', '#8a7a7a', '#1f1e24'
    cv = C(16, 15)
    cv.ell(7.5, 8.5, 5.5, 4.8, D); cv.ell(8.5, 9, 3, 3, '#55535f')
    cv.ell(9.5, 4, 3.4, 3.2, D); cv.ell(10.5, 4.8, 2.3, 2, F)
    eye(cv, 9, 4); eye(cv, 11, 4); cv.rect(10, 6, 2, 1, Dk)
    cv.rect(12, 7, 3, 7, D); cv.rect(12, 13, 4, 2, Dk); cv.rect(3, 12, 3, 3, D); cv.rect(7, 13, 3, 2, D)
    return out(cv)

def wolf():
    G, Lt, Dk = '#8a94a8', '#dfe4ee', '#5a6478'
    cv = C(18, 14)
    cv.poly([(4,6),(0,3),(0,6),(1,8),(4,8)], G); cv.put(0, 3, Lt)
    cv.ell(8.5, 7, 5.8, 3, G); cv.ell(9.5, 8.5, 3.6, 1.4, Lt)
    cv.ell(14, 5, 2.6, 2.6, G); cv.rect(15, 5, 3, 2, G); cv.rect(15, 6, 3, 1, Lt); cv.put(17, 5, E)
    cv.poly([(12,3),(12.5,0),(14,3)], G); cv.poly([(14,3),(15,0),(16,3)], G); cv.put(13, 2, '#ffb0c0')
    eye(cv, 15, 4)
    for x in (4, 6, 11, 13): cv.rect(x, 10, 1, 4, Dk)
    return out(cv)

def eagle():
    Br, Bd, Wh, Y = '#7a5230', '#5a3a1a', '#ffffff', '#ffc83a'
    cv = C(18, 14)
    cv.poly([(8,7),(0,2),(1,5),(0,6),(2,8),(1,9),(8,10)], Bd)
    cv.poly([(10,7),(18,2),(17,5),(18,6),(16,8),(17,9),(10,10)], Bd)
    cv.ell(9, 8.5, 2.8, 4, Br); cv.ell(9.5, 3.5, 2.2, 2, Wh); cv.rect(11, 3, 2, 1, Y); cv.put(12, 4, Y)
    eye(cv, 10, 3); cv.rect(8, 12, 3, 1, Wh)
    cv.put(8, 13, Y); cv.put(10, 13, Y)
    return out(cv)

def swan():
    Wh, Gr, O = '#ffffff', '#e2e6ee', '#f5872a'
    cv = C(14, 14)
    cv.ell(6, 10, 5.5, 2.8, Wh); cv.poly([(2,9),(5,5),(8,9)], Gr)
    cv.line([(10,9),(9.5,6),(10.5,3.5),(10,2)], .55, Wh); cv.ell(11, 2, 1.8, 1.4, Wh)
    cv.rect(12, 2, 2, 1, O); cv.put(12, 1, E); eye(cv, 11, 1)
    sea(cv)
    return out(cv)

def sloth():
    Br, Fc, Dk, Lf = '#a89070', '#eadcc0', '#5a4a3a', '#5cb83a'
    cv = C(16, 14)
    cv.rect(0, 12, 16, 2, '#8a5a35'); cv.rect(1, 11, 4, 1, '#8a5a35')   # 樹幹（趴在上面）
    cv.ell(8, 8, 6, 3.8, Br); cv.ell(11.5, 5.5, 3, 2.8, Br); cv.ell(12, 6, 2.3, 1.8, Fc)
    cv.put(11, 5, Dk); cv.put(13, 5, Dk); cv.put(10, 5, Dk); cv.put(14, 5, Dk); cv.put(12, 7, '#c88a6a')
    cv.put(11, 4, W)
    for x in (4, 7, 10): cv.put(x, 11, Dk)
    cv.put(2, 9, Lf); cv.put(3, 8, Lf)
    return out(cv)

def walrus():
    Br, Mz, Wh = '#b0785a', '#e8c0a0', '#ffffff'
    cv = C(18, 12)
    cv.poly([(3,8),(0,7),(0,11),(3,11)], '#8a5a40')
    cv.ell(8.5, 7.5, 7.5, 3.8, Br); cv.ell(14.5, 5, 3, 3, Br)
    cv.ell(15.5, 6.6, 2.2, 1.2, Mz); eye(cv, 14, 4); cv.put(16, 5, '#6a3a2a')
    cv.rect(14, 8, 1, 3, Wh); cv.rect(16, 8, 1, 3, Wh)
    cv.poly([(9,9),(11,12),(7,12)], '#8a5a40')
    return out(cv)

def seahorse():
    Y, Fn, Dk = '#ffb84a', '#ffe08a', '#e0902a'
    cv = C(10, 16)
    cv.line([(5,9),(4.5,12),(5.5,14),(7,14),(7,12.5)], .8, Y)          # 捲起來的尾巴
    cv.ell(5, 8, 3, 3.6, Y); cv.ell(6, 8.6, 1.5, 2.6, Fn)
    cv.ell(5.5, 3, 2.6, 2.4, Y); cv.rect(7, 3, 3, 2, Y); cv.rect(4, 4, 3, 2, Y)
    cv.put(4, 0, Dk); cv.put(6, 0, Dk); cv.put(5, 0, Y)
    cv.poly([(2.5,6),(0,7),(0,9),(2.5,10)], Fn); eye(cv, 6, 2); cv.put(7, 5, '#ff8fa8')
    for y in (7, 9, 11): cv.put(3, y, Dk)
    return out(cv)

# ===================== 神獸 =====================
def icedragon():
    B, Bd, Wg, Wh, Cr = '#8fd8ff', '#4aa8e8', '#bfe8ff', '#f4fbff', '#ffffff'
    cv = C(20, 16)
    cv.poly([(6,9),(2,1),(5,2.5),(6.5,0),(8.5,2.5),(10,1),(11,9)], Bd); cv.poly([(7,9),(4,3),(8,4),(10,8.5)], Wg)  # 翅膀（接到背上）
    cv.poly([(4,10),(0,8),(1,11),(0,13),(4,12)], B); cv.put(0, 7, Cr); cv.put(1, 7, Cr)
    cv.ell(9, 10, 5.5, 3, B); cv.ell(10, 11.4, 3.6, 1.3, Wh)
    cv.poly([(12,9),(14,4),(17,3),(17,7),(14,10)], B); cv.rect(16, 4, 4, 2, B); cv.rect(17, 6, 3, 1, Wh)
    cv.put(15, 2, Cr); cv.put(14, 1, Cr); cv.put(17, 2, Cr); cv.put(17, 1, Cr)
    eye(cv, 17, 4); cv.put(18, 4, '#3ad0ff')
    for x in (5, 8, 11, 13): cv.rect(x, 12, 1, 4, Bd)
    for x in (6, 9, 12): cv.put(x, 7, Cr)
    return out(cv)

def thunderbird():
    P, Pd, Y, Wh = '#5a4ad8', '#3a2aa8', '#ffe040', '#ffffff'
    cv = C(20, 16)
    cv.poly([(9,9),(0,1),(1,5),(0,6),(3,8),(2,10),(9,12)], Pd)
    cv.poly([(11,9),(20,1),(19,5),(20,6),(17,8),(18,10),(11,12)], Pd)
    for pts in (((2,3),(4,5),(3,6),(6,8)), ((18,3),(16,5),(17,6),(14,8))):
        for (x, y) in pts: cv.put(x, y, Y)
    cv.ell(10, 9.5, 2.8, 4.2, P); cv.ell(10.5, 4, 2.2, 2, P); cv.rect(12, 4, 2, 1, Y); cv.put(13, 5, Y)
    cv.put(10, 1, Y); cv.put(9, 0, Y); cv.put(11, 2, Y)
    cv.put(11, 3, Wh); cv.put(11, 4, E); cv.rect(9, 13, 3, 1, '#7a6af0')
    cv.put(9, 14, Y); cv.put(11, 14, Y); cv.put(8, 15, Y); cv.put(12, 15, Y)
    return out(cv)

def pixiu():
    Gd, Gl, R, Dk = '#f5c518', '#ffe58a', '#e23b3b', '#8a5a10'
    cv = C(20, 16)
    cv.poly([(3,8),(0,5),(1,9),(0,11),(4,10)], R)
    cv.poly([(7,6),(5,2),(8,3),(9,1),(10,5)], Gl)                         # 小翅膀
    cv.ell(9, 9, 6, 3.2, Gd); cv.ell(10, 10.5, 4, 1.4, Gl)
    cv.ell(15, 6, 3.4, 3.2, Gd); cv.ell(13, 5, 2, 2.8, R); cv.put(12, 3, R); cv.put(12, 8, R)   # 紅鬃毛
    cv.rect(17, 6, 3, 2, Gd); cv.put(19, 6, Dk); cv.rect(17, 8, 3, 1, Dk)
    cv.put(16, 1, Gl); cv.put(16, 2, Gl); cv.put(17, 0, Gl)               # 獨角
    cv.put(16, 4, W); cv.put(16, 5, E)
    for x in (5, 7, 12, 14): cv.rect(x, 12, 1, 4, Gd)
    cv.ell(18, 14, 2, 2, '#ffd84a'); cv.put(18, 14, Dk); cv.put(17, 14, '#c89400')   # 銅錢
    return out(cv)

def nian():
    R, Rd, Gd, Wh, Gn = '#e23b3b', '#b82a2a', '#f5c518', '#ffffff', '#3fb85a'
    cv = C(20, 16)
    cv.poly([(3,8),(0,6),(0,10),(3,11)], Wh)
    cv.ell(8, 10, 5.5, 3, R); cv.rect(4, 12, 9, 1, Gd)
    for x in (4, 6, 10, 12): cv.rect(x, 12, 1, 4, Rd)
    cv.ell(14.5, 6.5, 5, 5, R)                                            # 大頭（舞獅風）
    cv.ell(10.5, 6.5, 1.6, 4.4, Wh)                                       # 白鬃毛
    cv.rect(11, 2, 8, 1, Gd); cv.put(15, 0, Gd); cv.put(15, 1, Gd)        # 金邊＋角
    cv.ell(13.5, 5, 1.6, 1.5, Wh); cv.ell(17, 5, 1.6, 1.5, Wh); cv.put(14, 5, E); cv.put(17, 5, E)
    cv.rect(13, 8, 6, 2, Rd); cv.rect(13, 9, 6, 1, Wh); cv.put(19, 7, Gn); cv.put(12, 3, Gn)
    cv.put(16, 7, Gd)
    return out(cv)

def ninecolordeer():
    Wh, Ant = '#fbf8f0', '#f5c518'
    cv = C(20, 16)
    cv.poly([(4,7),(2,6),(3,8)], Wh)
    cv.ell(9, 8, 5.5, 2.8, Wh); cv.poly([(12,7),(14,3),(16,3),(15,8)], Wh); cv.ell(16, 3.5, 2.2, 1.6, Wh); cv.rect(17, 3, 2, 2, Wh)
    for x, y, c in ((6,7,'#e23b3b'),(8,6,'#ff8a2a'),(10,7,'#ffd23f'),(7,9,'#3fb85a'),(9,9,'#3fc0e0'),(11,9,'#2f6fe8'),(13,6,'#9a4ad8'),(5,9,'#ff7ab8'),(12,8,'#a8e04a')):
        cv.put(x, y, c)
    cv.line([(15,2),(14,0)], .3, Ant); cv.put(13, 0, Ant); cv.line([(16.5,2),(17.5,0)], .3, Ant); cv.put(18, 1, Ant)
    eye(cv, 17, 3); cv.put(18, 5, '#ff9ab8')
    for x in (5, 7, 11, 13): cv.rect(x, 10, 1, 6, '#e8e0d0'); cv.put(x, 15, '#c8a878')
    return out(cv)

def goldencrow():
    Sun, Sl, Gd, Go, Rd = '#ff7a3a', '#ffb05a', '#ffcc33', '#e8a020', '#c0302a'
    cv = C(18, 16)
    cv.ell(9, 7, 7.5, 7, Sl); cv.ell(9, 7, 6, 5.6, Sun)                 # 太陽
    cv.poly([(5,7),(1,4),(2,7),(1,9),(5,9)], Go)
    cv.ell(8.5, 8, 4, 2.8, Gd); cv.ell(7.5, 7.5, 2.6, 1.6, Go)
    cv.ell(12.5, 4.8, 2.2, 2, Gd); cv.rect(14, 4, 3, 1, Rd); cv.put(14, 5, Rd)
    cv.put(13, 4, E); cv.put(12, 3, W)
    for x in (7, 9, 11): cv.rect(x, 11, 1, 4, Go); cv.put(x-1, 15, Go); cv.put(x+1, 15, Go)   # 三隻腳
    return out(cv)

NEW = [
 # id, 英文名, 中文, 稀有度, 函式
 ('bird','bird','小鳥',1,bird), ('fish','fish','金魚',1,fish), ('jellyfish','jellyfish','水母',1,jellyfish),
 ('bee','bee','蜜蜂',1,bee), ('butterfly','butterfly','蝴蝶',1,butterfly), ('ladybird','ladybird','瓢蟲',1,ladybird),
 ('owl','owl','貓頭鷹',1,owl), ('bat','bat','蝙蝠',1,bat), ('caterpillar','caterpillar','毛毛蟲',1,caterpillar),
 ('goose','goose','鵝',1,goose), ('raccoon','raccoon','浣熊',1,raccoon), ('beaver','beaver','河狸',1,beaver),
 ('starfish','starfish','海星',1,starfish), ('mole','mole','鼴鼠',1,mole), ('otter','otter','水獺',1,otter),
 ('seal','seal','海豹',1,seal),
 ('dolphin','dolphin','海豚',2,dolphin), ('whale','whale','鯨魚',2,whale), ('shark','shark','鯊魚',2,shark),
 ('octopus','octopus','章魚',2,octopus), ('parrot','parrot','鸚鵡',2,parrot), ('flamingo','flamingo','紅鶴',2,flamingo),
 ('peacock','peacock','孔雀',2,peacock), ('camel','camel','駱駝',2,camel), ('rhino','rhino','犀牛',2,rhino),
 ('gorilla','gorilla','大猩猩',2,gorilla), ('wolf','wolf','狼',2,wolf), ('eagle','eagle','老鷹',2,eagle),
 ('swan','swan','天鵝',2,swan), ('sloth','sloth','樹懶',2,sloth), ('walrus','walrus','海象',2,walrus),
 ('seahorse','seahorse','海馬',2,seahorse),
 ('icedragon','ice dragon','冰龍',3,icedragon), ('thunderbird','thunderbird','雷鳥',3,thunderbird),
 ('pixiu','pixiu','貔貅',3,pixiu), ('nian','nian','年獸',3,nian),
 ('ninecolordeer','nine-colored deer','九色鹿',3,ninecolordeer), ('goldencrow','golden crow','金烏',3,goldencrow),
]

HERE = os.path.dirname(os.path.abspath(__file__))
MONS = os.path.join(HERE, '..', 'data', 'mons.js')

if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else 'preview'
    items = [(i, n, zh, r, f()) for i, n, zh, r, f in NEW]
    if mode == 'preview':
        big = lambda v: v.replace('<svg ', '<svg style="height:90px;width:auto" ', 1)
        cells = "".join(f'<div style="display:inline-block;margin:4px;text-align:center;font-size:12px"><div style="background:#cfe9b0;padding:4px">{big(v)}</div>{zh} {n}（{"普稀神"[r-1]}）<div style="background:#cfe9b0">{v}</div></div>' for i, n, zh, r, v in items)
        open(sys.argv[2], 'w').write('<html><body style="font-family:sans-serif;width:1180px">' + cells + '</body></html>')
        print('ok', len(items))
    else:
        s = open(MONS, encoding='utf-8').read()
        assert "id:'bird'" not in s, 'already applied'
        ent = "".join("    { id:'%s', n:'%s', zh:'%s', r:%d,\n      svg:'%s' },\n" % (i, n, zh, r, v) for i, n, zh, r, v in items)
        mark = "\n  ];\n"
        k = s.index(mark)
        s = s[:k] + ",\n    /* 2026-12-28 新增 38 隻（普通 16、稀有 16、神獸 6），由 素材/newmons2_20261228.py 產生，格數跟原本一樣。 */\n" + ent.rstrip(",\n") + s[k:]
        open(MONS, 'w', encoding='utf-8').write(s)
        print('applied', len(items))
