# 元の写真フォルダーから、Web用の縮小画像（images/）と写真一覧（data.js）を作ります。
# 使い方：python tools/make_images.py
#
# 写真はファイル名の番号順（①②③… または 1, 2, 3…）に並びます。
# 番号のないファイルは、番号付きの写真のあとに名前順で並びます。
# ファイル名に「不要」が入っている写真は、サイトに載せません。
import json, re, sys, unicodedata
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image, ImageOps

root = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent
out = root / "images"
sections = [
    # 2027年
    ("2027年/TOP画像", "2027-top"),
    ("2027年/①新年祝賀会/①新年祝賀会へ(正門)", "2027-01-main-gate"),
    ("2027年/①新年祝賀会/②半蔵門にてお見送り", "2027-01-hanzomon"),
    ("2027年/②上皇・上皇后陛下へ新年のご挨拶（愛子内親王殿下）", "2027-02-aiko-greeting"),
    ("2027年/③一般参賀に臨まれる秋篠宮ご一家", "2027-03-general-audience"),
    # 2026年（TOP画像は2026年のページの先頭に出る写真）
    ("TOP画像", "top"),
    ("2026年/②東京駅での天皇陛下", "02-tokyo-station"),
    ("2026年/③雅子さま", "03-masako"),
    ("2026年/④園遊会に参加される雅子さま、愛子さま", "04-garden-party"),
    ("2026年/⑤神嘗祭のため皇居に入られる皇族の皆様", "05-kannamesai"),
    ("2026年/⑥第80回国民スポーツ大会（青の煌めきあおもり国スポ）", "06-aomori-kokuspo"),
    ("2026年/⑦悠仁親王殿下【広島奉迎・平和記念公園】", "07-hiroshima"),
    ("2026年/⑧大阪行幸啓(11月14日～15日)", "08-osaka"),
    ("2026年/⑨愛子様内親王殿下【シンガポールご出発】", "09-singapore"),
    ("2026年/⑩佳子内親王殿下「第48回少年の主張全国大会〜わたしの主張2026〜」", "10-youth-speech"),
    ("2026年/⑪愛子様の誕生日【上皇上皇后両陛下への挨拶】", "11-aiko-birthday"),
    ("2026年/⑫シンガポールご報告のため、武蔵野陵ご参拝【皇居に戻られるシーン【半蔵門】】", "12-musashino"),
    ("2026年/⑬皇后陛下の誕生日【皇后陛下の祝賀行事に行かれる秋篠宮こうし殿下、妃殿下、佳子内親王殿下】", "13-empress-birthday-akishino"),
    ("2026年/⑭皇后陛下誕生日【仙洞御所に向かわれる皇后陛下】", "14-empress-birthday"),
    ("2026年/⑮賢所御神楽の儀【皇居に入られる佳子内親王殿下」】", "15-mikagura"),
    ("2026年/⑯天皇皇后両陛下、愛子内親王殿下、上皇陛下の誕生日で仙洞御所へ訪れる", "16-emperor-emeritus-birthday"),
    ("2026年/⑰大正天皇100年識年祭に参列された秋篠宮ご一家", "17-taisho-centennial"),
    ("2026年/⑱佳子内親王殿下のお誕生日", "18-kako-birthday"),
    ("2026年/⑲大祓いの儀【皇族代表 佳子内親王殿下】", "19-oharae"),
]


def photo_number(name):
    """ファイル名から番号を取り出す（①→1、⑫→12、「3」「03」→3、「①天皇皇后両陛下」→1）。番号がなければ None。"""
    stem = Path(name).stem.strip()
    # 先頭の番号だけを見る（「①天皇皇后両陛下」のように後ろに説明があっても①として扱う）
    if stem and not stem[0].isascii() and unicodedata.numeric(stem[0], None) is not None:
        return int(unicodedata.numeric(stem[0]))  # ①〜㊿ のような丸数字
    m = re.match(r"\d+", unicodedata.normalize("NFKC", stem))
    return int(m.group()) if m else None


def sort_key(p):
    n = photo_number(p.name)
    return (0, n, "") if n is not None else (1, 0, p.name)


def signature(p):
    st = p.stat()
    return [p.name, st.st_size, st.st_mtime_ns]


def convert(job):
    """1枚を Web用（2400px）と一覧用（900px）に縮小し、一覧用の大きさを返す。"""
    p, slug, name = job
    im = ImageOps.exif_transpose(Image.open(p)).convert("RGB")
    for size, sub, q in ((2400, "", 82), (900, "thumb", 78)):
        d = out / slug / sub if sub else out / slug
        d.mkdir(parents=True, exist_ok=True)
        c = im.copy()
        c.thumbnail((size, size), Image.LANCZOS)
        c.save(d / name, "JPEG", quality=q, optimize=True, progressive=True)
    return c.width, c.height


# 前回から変わっていない写真は作り直さない（元の写真の名前・大きさ・更新日時で判断）
try:
    before = json.loads((out / "manifest.json").read_text(encoding="utf-8"))
except (OSError, ValueError):
    before = {}

manifest, jobs = {}, []
for src, slug in sections:
    files = sorted((p for p in (root / src).iterdir()
                    if p.suffix.lower() in (".jpg", ".jpeg", ".png") and "不要" not in p.name), key=sort_key)
    old = {i["file"]: i for i in before.get(slug, [])}
    items = []
    for p in files:
        n = photo_number(p.name)
        name = f"{n:02d}.jpg" if n is not None else p.stem + ".jpg"
        if any(i["file"] == name for i in items):
            sys.exit(f"番号が重なっています：{src} の {p.name}")
        item = {"file": name, "src": p.name, "sig": signature(p)}
        prev = old.get(name)
        if prev and prev.get("sig") == item["sig"] and (out / slug / name).exists() and (out / slug / "thumb" / name).exists():
            item.update(w=prev["w"], h=prev["h"])
        else:
            jobs.append((item, (p, slug, name)))
        items.append(item)
    manifest[slug] = items

with ThreadPoolExecutor(4) as pool:
    for (item, _), (w, h) in zip(jobs, pool.map(convert, [j for _, j in jobs])):
        item.update(w=w, h=h)

# サイトに載せなくなった写真を消す
# （OneDrive がフォルダーを使用中のことがあるため、消すのはファイルだけにする）
keep = {out / s / sub / i["file"] for s, items in manifest.items() for i in items for sub in ("", "thumb")}
for f in out.rglob("*.jpg"):
    if f not in keep:
        f.unlink()

for slug, items in manifest.items():
    print(slug, len(items), " ".join(i["src"] for i in items))
print("作り直した写真：", len(jobs), "枚")

# まだ sections に書いていない写真フォルダーを知らせる
known = {(root / src).resolve() for src, _ in sections}
for d in sorted({p.parent for y in root.glob("20??年") for p in y.rglob("*") if p.suffix.lower() in (".jpg", ".jpeg", ".png")}):
    if d.resolve() not in known:
        print("未登録のフォルダー：", d.relative_to(root))

(out / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=1), encoding="utf-8")
# data.js を作り直す（サイトが読み込む写真一覧）
js = "// 自動生成：写真の一覧（tools/make_images.py で作成）\nwindow.PHOTOS = " + json.dumps(
    {k: [[i["file"], i["w"], i["h"]] for i in v] for k, v in manifest.items()}, ensure_ascii=False) + ";\n"
(root / "data.js").write_text(js, encoding="utf-8")
print("data.js updated")
