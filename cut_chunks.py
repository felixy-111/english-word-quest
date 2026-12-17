#!/usr/bin/env python3
"""音塊音檔改用「切整字錄音」產生（2026-12-17 起，KK 音節切法）。

用法（要用 shadowing 後端的 venv，裡面有 whisperX）：
    ~/projects/felix_agent/english/shadowing/backend/.venv/bin/python3 cut_chunks.py happy elephant ...
    ... cut_chunks.py --all-kk          # CUT_WORDS 清單裡的字全部重切

為什麼不再讓 TTS 單獨唸音塊：KK 切法的音塊大多是開音節（ha-ppy、e-le-phant），
單獨丟給 say 會唸錯——ppy 拼字母、ry 唸 rye、le 唸 lee、ha 唸 hah（whisper 實測 225 塊錯一大半）。
整字 audio/<字>.mp3 的發音是對的，所以直接從它身上切：
  ① whisperX 對齊（wav2vec2，已知文字＝單字本身）拿到每個字母的時間
  ② 第 i+1 塊的第一個字母的開始時間＝切點，再往前後 25 ms 內找能量最低點
  ③ 每塊頭尾 8 ms 淡入淡出（防爆音）、尾巴補 80 ms 靜音、音量拉到跟舊音塊差不多
切完不合格的塊（< 100 ms）不寫檔、印出來；可以借別字的同音就寫進 BORROW，
否則刪掉該檔、在 make_audio.py 的 SAY_AS 加拼法，再跑 make_audio.py 補（它只補不存在的檔）。
整字對齊失敗（某塊 ≈ 0 ms）整個字都不切。
"""
import json, os, re, shutil, subprocess, sys, tempfile
import numpy as np
import whisperx

HERE = os.path.dirname(os.path.abspath(__file__))
AUDIO = os.path.join(HERE, "audio")
SR = 16000
SNAP = 0.025          # 切點左右找能量谷的範圍（秒）
FADE = 0.008
TAIL = 0.08
MIN_PIECE = 0.10
TARGET_MEAN = -19.5   # dB，舊 TTS 音塊 mean_volume 大約 -18 ~ -21
MAX_PEAK = -1.5

from make_audio import CUT_WORDS, SAY_AS   # 由本腳本產生音塊的字（清單放 make_audio.py，那邊才知道要跳過）

# 切不出來（太短／對齊失敗）又沒有好拼法可以丟 TTS 的音塊：直接借別的字切好的同一個音（同一個 Tom 聲音）。
# /æ/、/ɛ/ 放在開音節結尾，say 怎麼拼都唸不對（ha→hah、hae→hey、heh→hair），借最穩。
BORROW = {
    "pineapple_c1": "apple_c0",    # a /æ/（pineapple 整字對齊時 a 被吃掉，0 ms）
    "pineapple_c2": "apple_c1",    # pple 一模一樣
    "piano_c1":     "apple_c0",    # a /æ/ 只切到 65 ms
    "January_c2":   "elephant_c0", # a /ɛ/ 只切到 40 ms
    "February_c2":  "elephant_c0", # a /ɛ/ 只切到 75 ms
}
# 對齊切錯、要手動指定切點的字（秒）。母音接鼻音／流音沒有靜音可切，對齊抓錯就要看頻譜：
# 鼻音 m/n 的 800–3500 Hz 能量幾乎是 0，母音明顯有，切點放在掉下去的那一格。
CUT_OVERRIDE = {
}
# 其餘切不好的音塊走 make_audio.py 的 SAY_AS（bitter_c0、camera_c1、family_c1、pineapple_c0）。

def chunks_of(word):
    src = open(os.path.join(HERE, "data", "words.js"), encoding="utf-8").read()
    m = re.search(r'\{w:"' + re.escape(word) + r'"[^{}]*?chunks:"([^"]*)"', src)
    return [p for p in m.group(1).split("-") if p] if m else []


def mean_peak(path):
    e = subprocess.run(["ffmpeg", "-i", path, "-af", "volumedetect", "-f", "null", "-"],
                       capture_output=True, text=True).stderr
    return (float(re.search(r"mean_volume: (-?[\d.]+)", e).group(1)),
            float(re.search(r"max_volume: (-?[\d.]+)", e).group(1)))


def cut_times(word, parts, audio, model, meta):
    dur = len(audio) / SR
    r = whisperx.align([{"start": 0, "end": dur, "text": word}], model, meta, audio, "cpu",
                       return_char_alignments=True)
    chars = r["segments"][0].get("chars", [])
    if len(chars) != len(word):
        raise ValueError(f"對齊字母數 {len(chars)} ≠ {len(word)}")
    starts = [c.get("start") for c in chars]
    # 沒拿到時間的字母（不發音、符號）：用前後有時間的字母內插
    known = [i for i, s in enumerate(starts) if s is not None]
    if not known:
        raise ValueError("對齊沒有任何時間")
    starts = [s if s is not None else float(np.interp(i, known, [starts[k] for k in known]))
              for i, s in enumerate(starts)]
    frame = int(0.010 * SR)
    energy = np.array([np.sqrt(np.mean(audio[i:i + frame] ** 2) + 1e-12)
                       for i in range(0, len(audio) - frame, frame // 2)])
    cuts, pos = [], 0
    for p in parts[:-1]:
        pos += len(p)
        t = starts[pos]
        lo, hi = int((t - SNAP) * SR / (frame // 2)), int((t + SNAP) * SR / (frame // 2))
        lo, hi = max(lo, 0), min(hi, len(energy) - 1)
        if hi > lo:
            t = (lo + int(np.argmin(energy[lo:hi + 1]))) * (frame // 2) / SR + 0.005
        cuts.append(t)
    return [0.0] + cuts + [dur], dur


def write_piece(src, a, b, dest, first, last):
    with tempfile.TemporaryDirectory() as td:
        raw = os.path.join(td, "p.wav")
        af = []
        if not first:
            af.append(f"afade=t=in:d={FADE}")
        if not last:
            af.append(f"afade=t=out:st={max(b - a - FADE, 0):.3f}:d={FADE}")
        af.append(f"apad=pad_dur={TAIL}")
        subprocess.run(["ffmpeg", "-y", "-ss", f"{a:.3f}", "-t", f"{b - a:.3f}", "-i", src,
                        "-af", ",".join(af), raw], check=True, capture_output=True)
        mean, peak = mean_peak(raw)
        gain = min(TARGET_MEAN - mean, MAX_PEAK - peak)
        subprocess.run(["ffmpeg", "-y", "-i", raw, "-af", f"volume={gain:.1f}dB",
                        "-codec:a", "libmp3lame", "-b:a", "32k", "-ac", "1", dest],
                       check=True, capture_output=True)


def main():
    words = CUT_WORDS if "--all-kk" in sys.argv else [a for a in sys.argv[1:] if not a.startswith("--")]
    model, meta = whisperx.load_align_model(language_code="en", device="cpu")
    report, failed = {}, []
    for w in words:
        parts = chunks_of(w)
        src = os.path.join(AUDIO, f"{w}.mp3")
        if len(parts) < 2 or not os.path.exists(src):
            failed.append((w, "沒有多塊 chunks 或沒有整字音檔")); continue
        try:
            bounds, dur = cut_times(w, parts, whisperx.load_audio(src), model, meta)
        except ValueError as e:
            failed.append((w, str(e))); continue
        if w in CUT_OVERRIDE:
            bounds = [0.0] + CUT_OVERRIDE[w] + [dur]
        lens = [bounds[i + 1] - bounds[i] for i in range(len(parts))]
        if min(lens) < 0.03:      # 某塊幾乎是 0：對齊整個歪掉，整字都不切
            failed.append((w, "對齊失敗 " + ", ".join(f"{p}={l*1000:.0f}ms" for p, l in zip(parts, lens))))
            continue
        for i in range(len(parts)):
            dest = os.path.join(AUDIO, f"{w}_c{i}.mp3")
            if f"{w}_c{i}" in SAY_AS:   # 指定用 TTS 拼法的塊（make_audio.py 產生），不要切來蓋掉
                continue
            if lens[i] < MIN_PIECE and w not in CUT_OVERRIDE:   # 太短的那塊不切（手動指定切點的字例外），交給 BORROW 或 make_audio.py 的 SAY_AS
                failed.append((f"{w}_c{i}", f"{parts[i]} 只有 {lens[i]*1000:.0f}ms"))
                continue
            write_piece(src, bounds[i], bounds[i + 1], dest, i == 0, i == len(parts) - 1)
        report[w] = [round(b, 3) for b in bounds]
        print(f"  {w:<15} {'-'.join(parts):<18} " + " | ".join(f"{l*1000:.0f}ms" for l in lens))
    for dst, frm in BORROW.items():
        shutil.copyfile(os.path.join(AUDIO, f"{frm}.mp3"), os.path.join(AUDIO, f"{dst}.mp3"))
        print(f"  借音 {dst} ← {frm}")
    for w, why in failed:
        print(f"  ⚠️ {w}: {why}", file=sys.stderr)
    json.dump({"cut": report, "failed": failed}, open(os.path.join(tempfile.gettempdir(), "cut_chunks_report.json"), "w"),
              ensure_ascii=False, indent=1)
    print(f"\n✅ 切好 {len(report)} 字，失敗 {len(failed)} 字")


if __name__ == "__main__":
    main()
