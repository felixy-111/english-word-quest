#!/usr/bin/env python3
"""單字發音音檔 ── 用 macOS 內建的 say 產生，存進 audio/。

用法：
    python3 make_audio.py            # 只補還沒有的
    python3 make_audio.py --force    # 全部重做

為什麼不用瀏覽器的 speechSynthesis：
  ① 每台裝置裝的人聲不一樣，孩子的 iPad 聽到的跟老師挑的可能不同
  ② 在嵌入框（iframe）裡會被瀏覽器擋掉，完全沒聲音
  ③ 預先做成檔案才能離線播（Service Worker 一起快取）

⚠️ 語調的坑：Tom 這類神經語音唸「孤立單字」時會用句子中段的懸空語調，
   聽起來像話講到一半。句點、驚嘆號、[[pmod]] 全部無效（產生的檔案 byte 完全相同）。
   解法是唸「單字. Stop.」讓單字站在句尾拿到下降語調，再從中間的停頓切掉後半。

音塊 <單字>_cN.mp3 有兩條產線（2026-12-17 起）：
  ・CUT_WORDS 裡的字 → cut_chunks.py 從整字錄音切（KK 開音節塊單獨給 say 唸會唸錯），
    切不好的少數塊才用這裡的 SAY_AS（key＝"單字_cN"）或 cut_chunks.py 的 BORROW 補。
  ・其他字 → 本腳本用 say 單獨唸每一塊。
"""
import json, os, re, subprocess, sys

HERE  = os.path.dirname(os.path.abspath(__file__))
AUDIO = os.path.join(HERE, "audio")
VOICE = "Tom (Enhanced)"     # 太一 2026-09-13 定案
RATE  = "150"                # wpm
# 片語（w 有空格）另外放慢：Tom 唸片語會把字連成一串（in front of 只有 0.62 秒，學生反映太快，
# 2026-12-06）。量過整庫：片語平均每秒 3.6 個音節、單字 2.3 個；atempo 0.70 拉到跟單字差不多。
# 不用 say -r：Enhanced 語音幾乎不理語速參數（Starters App 2026-11-29 實測）。
PHRASE_TEMPO = 0.70

# 某些字用 Tom 唸起來不對勁時，在這裡指定別的人聲（值＝say -v 的名稱）。
# 一個字的音塊會跟著它的人聲走，不會半句 Tom 半句別人。
# 這七個是太一 2026-09-13 逐字聽過後指定改用 Allison 的。
_ALLISON = "Allison (Enhanced)"
VOICE_OVERRIDE = {
    "smoothie":  _ALLISON,
    "milkshake": _ALLISON,
    "watch":     _ALLISON,
    "glue":      _ALLISON,
    "cashier":   _ALLISON,
    "thin":      _ALLISON,
    "Türkiye":   _ALLISON,
}

# 單獨唸會唸錯的字：值＝實際丟給 say 的拼法。
# close 單獨唸是形容詞 /kloʊs/，VB p5 教的是動詞「關閉」/kloʊz/（2026-10-01）。
SAY_AS = {
    "close": "cloze",
    # live 單獨唸可能變形容詞 /laɪv/，VB p3/p12 教的是動詞「住」/lɪv/（2026-11-22）
    "live": "liv",
    # 以下是 cut_chunks.py 切出來太短（< 100 ms）的音塊，改丟拼法給 say（2026-12-17）
    "bitter_c0": "bih",    # /bɪ/，預設 bi 會唸 bee
    "camera_c1": "muh",    # /mə/，預設 me 會唸 mee
    "family_c1": "muh",    # /mə/，預設 mi 會唸 my/mee
}

# 這些字的音塊 _cN.mp3 是 cut_chunks.py 從整字錄音切出來的（2026-12-17 改 KK 切法的 92 字＋recycle、xylophone）。
# 本腳本連 --force 都不會覆蓋它們，只補「不存在」的檔——切不好的塊刪掉後走下面的 SAY_AS 補。
CUT_WORDS = """plastic carrot pepper cabbage smoothie library borrow color cashier server firefighter
stomachache parents grandparents Russia woman baggy heavy salty bitter greasy dresser mirror puzzle
eraser correct English lesson letter teacher cartoonist bakery aquarium soccer tennis hockey camera
favorite hobby listen piano helicopter lorry January February orange yellow Saturday tomorrow morning
holiday summer softer harder heavier lighter taller shorter happy sorry kitchen body elephant hippo
crocodile jellyfish balloon fantastic funny sister poster tablet scary rubber teddy painting
skateboarding silly chicken lizard jacket glasses family mother brother apple lemon lemonade
pineapple watermelon television recycle xylophone""".split()

def say_clip(text, dest, voice=None, tempo=None):
    """唸一段話，回傳 mp3 路徑。用尾隨的 Stop. 逼出句尾下降語調後再切掉。"""
    raw = dest + ".aiff"
    # [[slnc 400]] 強制停頓：有些字（bike、color 的音塊…）會跟 Stop 黏在一起唸，
    # 中間沒有靜音可切，Stop 的開頭就殘留在檔尾（2026-10-09 太一聽到 bike 抓出來）。
    # 加了停頓語調仍是句尾下降（音訊跟單獨唸 "bike." 不同），只是切得乾淨。
    subprocess.run(["say", "-v", voice or VOICE, "-r", RATE, "-o", raw, text + ". [[slnc 400]] Stop."],
                   check=True, capture_output=True)
    p = subprocess.run(["ffmpeg", "-i", raw, "-af", "silencedetect=noise=-38dB:d=0.12",
                        "-f", "null", "-"], capture_output=True, text=True)
    m = re.search(r"silence_start: ([\d.]+)", p.stderr)
    args = ["ffmpeg", "-y"]
    if m:
        # -t 要放在 -i 前面（切「輸入」）：放後面會切「輸出」，放慢後的片語會被砍在原本的長度
        args += ["-t", str(float(m.group(1)) + 0.06)]   # 留一點尾巴，不要削掉尾音
    else:
        print(f"  ⚠️  {text}：找不到停頓，整段留著（可能會聽到 Stop）", file=sys.stderr)
    args += ["-i", raw]
    if tempo:
        args += ["-af", f"atempo={tempo}"]
    subprocess.run(args + ["-codec:a", "libmp3lame", "-b:a", "32k", "-ac", "1", dest],
                   check=True, capture_output=True)
    os.remove(raw)
    return dest

def match_cut_loudness(dest, target=-19.5, peak_cap=-1.5):
    """CUT_WORDS 的 TTS 補塊音量拉到跟切出來的塊一樣（cut_chunks.py 的 TARGET_MEAN）；
    say 直出大約 -15.5 dB，夾在切塊中間會突然大聲 4 dB（2026-12-17 animal_c1）。"""
    e = subprocess.run(["ffmpeg", "-i", dest, "-af", "volumedetect", "-f", "null", "-"],
                       capture_output=True, text=True).stderr
    mean = float(re.search(r"mean_volume: (-?[\d.]+)", e).group(1))
    peak = float(re.search(r"max_volume: (-?[\d.]+)", e).group(1))
    tmp = dest + ".tmp.mp3"
    subprocess.run(["ffmpeg", "-y", "-i", dest, "-af", f"volume={min(target - mean, peak_cap - peak):.1f}dB",
                    "-codec:a", "libmp3lame", "-b:a", "32k", "-ac", "1", tmp], check=True, capture_output=True)
    os.replace(tmp, dest)

def chunk_text(part, is_last_piece):
    """沒有母音的音塊補 uh —— 否則 TTS 會唸字母名稱（c 唸成 see），那正好教錯。
    不在開頭的 y 也算母音（cy、xy、lly、ppy）：2026-12-17 改 KK 音節切法後才大量出現，
    原本會被補成 cyuh、llyuh。照音節切的庫裡已經沒有真的無母音音塊，這條只是防老師手寫的拆法。"""
    return part + "uh" if (not is_last_piece and not re.search(r"[aeiou]|(?<=.)y", part, re.I)) else part

def words_from_js():
    src = open(os.path.join(HERE, "data", "words.js"), encoding="utf-8").read()
    out, seen = [], set()
    for m in re.finditer(r'\{w:"([^"]+)"(.*?)\}', src, re.S):
        w, rest = m.group(1), m.group(2)
        if w in seen:
            continue
        seen.add(w)
        ck = re.search(r'chunks:"([^"]*)"', rest)
        out.append((w, ck.group(1) if ck else ""))
    return out

def main():
    force = "--force" in sys.argv
    os.makedirs(AUDIO, exist_ok=True)
    words = words_from_js()
    print(f"{len(words)} 個單字\n")
    made = 0
    for w, chunks in words:
        voice = VOICE_OVERRIDE.get(w)
        jobs = [(SAY_AS.get(w, w), os.path.join(AUDIO, f"{w}.mp3"))]
        parts = [p for p in chunks.split("-") if p]
        for i, p in enumerate(parts):
            # 音塊也能用 SAY_AS 換拼法，key 寫「單字_c序號」（例："heavy_c0"）
            jobs.append((SAY_AS.get(f"{w}_c{i}", chunk_text(p, i == len(parts) - 1)),
                         os.path.join(AUDIO, f"{w}_c{i}.mp3")))
        for k, (text, dest) in enumerate(jobs):
            if os.path.exists(dest) and (not force or (k > 0 and w in CUT_WORDS)):
                continue
            # 只放慢整個片語那一段；音塊本來就是一段一段唸
            say_clip(text, dest, voice, PHRASE_TEMPO if (k == 0 and " " in w) else None)
            if k > 0 and w in CUT_WORDS:
                match_cut_loudness(dest)
            made += 1
        tag = f"（{voice}）" if voice else ""
        print(f"  {w:<18} {len(jobs)} 段 {tag}")
    total = sum(os.path.getsize(os.path.join(AUDIO, f)) for f in os.listdir(AUDIO))
    print(f"\n✅ 新做 {made} 個檔，audio/ 共 {len(os.listdir(AUDIO))} 個、{total/1024:.0f} KB")

if __name__ == "__main__":
    main()
