"""Sinh audit/07B_preview.html từ token của 07B, nhúng font dạng base64.

Dùng: python3 build_preview.py [thư mục @fontsource]
Cần: npm i @fontsource/handjet @fontsource/be-vietnam-pro (OFL-1.1).
"""
import base64
import re
import sys
from pathlib import Path

FONTS = Path(sys.argv[1] if len(sys.argv) > 1 else "node_modules/@fontsource")
OUT = Path(__file__).resolve().parents[2] / "07B_preview.html"

TOKENS = """
:root{
  --c-bg:#000000; --c-surface:#0E1006; --c-surface-2:#171A0B; --c-grid:#181818; --c-olive:#354003;
  --c-border:#7A8066; --c-tag-line:#ABABA9; --c-ink:#FFFFFF; --c-ink-body:#D5DEAB; --c-ink-muted:#A3A89A;
  --c-lime:#C8F401; --c-yellow:#FFFF01; --c-violet-600:#9D62FF; --c-violet-400:#B47DFF; --c-violet-300:#CB98FF;
  --c-error:#FF6B8B; --c-on-accent:#000000;
  --c-success:var(--c-lime); --c-danger:var(--c-error); --c-focus:var(--c-violet-400);
  --font-display:'Handjet','Be Vietnam Pro',system-ui,sans-serif;
  --font-body:'Be Vietnam Pro',system-ui,sans-serif;
  --fs-display:clamp(48px,10vw,80px); --fs-h2:clamp(32px,6vw,44px); --fs-question:clamp(20px,4.6vw,24px);
  --fs-body:16px; --fs-small:14px; --fs-label:12px;
  --s-1:4px; --s-2:8px; --s-3:12px; --s-4:16px; --s-5:24px; --s-6:32px; --s-7:48px;
  --radius:0; --tap:44px; --dur:120ms; --cell:29px;
}
@media (prefers-reduced-motion:reduce){:root{--dur:0ms}}
"""

CSS = """
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--c-bg);color:var(--c-ink-body);font:400 var(--fs-body)/1.6 var(--font-body);padding:var(--s-4)}
main{max-width:980px;margin:0 auto;display:grid;gap:var(--s-7)}
h1,h2,.display{font-family:var(--font-display);font-weight:600;color:var(--c-ink);line-height:1;letter-spacing:.01em}
h1{font-size:var(--fs-display)} h2{font-size:var(--fs-h2)}
.label{font-size:var(--fs-label);line-height:1.4;color:var(--c-ink-muted)}
header{display:flex;justify-content:space-between;align-items:center;gap:var(--s-4);flex-wrap:wrap;border-bottom:1px solid var(--c-grid);padding-bottom:var(--s-3)}
.brand{display:flex;gap:var(--s-3);align-items:center;font:600 28px/1 var(--font-display);color:var(--c-ink)}
.dots{display:grid;grid-template-columns:repeat(5,6px);gap:1px}
.dots i{width:6px;height:6px;border-radius:50%;background:var(--c-lime)} .dots i.o{background:transparent}
.tags{display:flex;gap:var(--s-2);flex-wrap:wrap}
.tag{border:1px solid var(--c-tag-line);padding:2px 10px;font-size:var(--fs-label);color:var(--c-ink)}
.btn{min-height:var(--tap);display:inline-flex;align-items:center;justify-content:center;gap:var(--s-2);padding:0 var(--s-5);font:600 var(--fs-body)/1 var(--font-body);border:2px solid var(--c-lime);border-radius:var(--radius);cursor:pointer;transition:background var(--dur)}
.btn-primary{background:var(--c-lime);color:var(--c-on-accent)}
.btn-secondary{background:transparent;color:var(--c-ink);border-color:var(--c-border)}
.btn:focus-visible,.answer:focus-visible,.mode:focus-visible,.is-focus{outline:3px solid var(--c-focus);outline-offset:2px}
.hero{position:relative;border:1px solid var(--c-grid);padding:var(--s-7) var(--s-5);overflow:hidden;
  background-color:var(--c-bg);
  background-image:linear-gradient(var(--c-grid) 1px,transparent 1px),linear-gradient(90deg,var(--c-grid) 1px,transparent 1px);
  background-size:var(--cell) var(--cell)}
.hero .block{position:absolute;width:calc(var(--cell)*2);height:calc(var(--cell)*2)}
.hero .b1{right:0;top:0;background:var(--c-lime)} .hero .b2{right:calc(var(--cell)*2);top:calc(var(--cell)*2);background:var(--c-violet-600)}
.hero .b3{right:0;top:calc(var(--cell)*4);background:var(--c-yellow)}
.hero>*:not(.block){position:relative;max-width:620px}
.grid3{display:grid;gap:var(--s-4);grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
.card{background:var(--c-surface);border:2px solid var(--c-border);padding:var(--s-5);display:grid;gap:var(--s-3)}
.card .num{font:600 44px/1 var(--font-display);color:var(--c-lime)}
.card strong{color:var(--c-ink);font-size:20px;line-height:1.35}
.modes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--s-2);max-width:360px}
.mode{min-width:var(--tap);min-height:var(--tap);background:transparent;color:var(--c-ink);border:2px solid var(--c-border);font:600 24px/1 var(--font-display)}
.mode[aria-pressed=true]{background:var(--c-lime);border-color:var(--c-lime);color:var(--c-on-accent)}
.quiz{background:var(--c-surface);border:2px solid var(--c-border);padding:var(--s-5);display:grid;gap:var(--s-4)}
.question{color:var(--c-ink);font:600 var(--fs-question)/1.4 var(--font-body)}
.bar{height:8px;background:var(--c-surface-2);border:1px solid var(--c-border)} .bar span{display:block;width:34%;height:100%;background:var(--c-lime)}
.answer{display:grid;grid-template-columns:36px 1fr auto;gap:var(--s-3);align-items:center;width:100%;min-height:56px;padding:var(--s-3);text-align:left;background:var(--c-bg);color:var(--c-ink);border:2px solid var(--c-border);font:400 var(--fs-body)/1.5 var(--font-body)}
.answer .k{width:36px;height:36px;display:grid;place-items:center;border:2px solid var(--c-border);font:600 22px/1 var(--font-display)}
.answer .state{font-size:var(--fs-small);font-weight:600;white-space:nowrap}
.answer.hover{background:var(--c-surface-2);border-color:var(--c-ink)}
.answer.correct{border-color:var(--c-success);background:var(--c-surface-2)} .answer.correct .k{background:var(--c-success);border-color:var(--c-success);color:var(--c-on-accent)} .answer.correct .state{color:var(--c-success)}
.answer.wrong{border-color:var(--c-danger);border-style:dashed} .answer.wrong .k{background:var(--c-danger);border-color:var(--c-danger);color:var(--c-on-accent)} .answer.wrong .state{color:var(--c-danger)}
.answer.muted{color:var(--c-ink-muted);border-color:var(--c-grid)} .answer.muted .k{border-color:var(--c-grid)}
.answers{display:grid;gap:var(--s-2)}
.feedback{border-left:6px solid var(--c-success);background:var(--c-surface-2);padding:var(--s-4)}
.feedback.bad{border-left-color:var(--c-danger)}
.feedback strong{display:block;color:var(--c-success)} .feedback.bad strong{color:var(--c-danger)}
.toast{justify-self:start;background:var(--c-ink);color:var(--c-on-accent);padding:var(--s-3) var(--s-4);font-weight:600;font-size:var(--fs-small)}
.glow{height:120px;background:radial-gradient(ellipse 80% 100% at 50% 100%,#F9FF01 0%,#CEFD00 20%,#A5C700 40%,#536501 65%,transparent 100%);border:1px solid var(--c-grid)}
.sw{display:grid;gap:var(--s-2);grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}
.sw div{border:1px solid var(--c-border);padding:var(--s-3);font-size:var(--fs-label);min-height:72px}
@media (max-width:599px){
  .hero{padding:calc(var(--cell)*2 + var(--s-4)) var(--s-4) var(--s-5)}
  .hero .block{top:0} .hero .b2{right:calc(var(--cell)*2)} .hero .b3{right:calc(var(--cell)*4)}
  .quiz{padding:var(--s-4)}
  .answer{grid-template-columns:36px 1fr} .answer .state{grid-column:2} .answer .state:empty,.answer>span:last-child:not(.state):empty{display:none}
}
"""


def lum(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    c = [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]


def ratio(a, b):
    hi, lo = sorted([lum(a), lum(b)], reverse=True)
    return (hi + 0.05) / (lo + 0.05)


def licenses():
    return "\n\n".join((FONTS / slug / "LICENSE").read_text(encoding="utf-8").strip() for slug in ("handjet", "be-vietnam-pro")).replace("*/", "* /")


def font_faces():
    faces = []
    for family, slug, weight in [("Handjet", "handjet", 600), ("Be Vietnam Pro", "be-vietnam-pro", 400), ("Be Vietnam Pro", "be-vietnam-pro", 600)]:
        css = (FONTS / slug / f"{weight}.css").read_text()
        for subset in ("vietnamese", "latin"):
            block = next(b for b in re.findall(r"@font-face\s*{[^}]+}", css) if f"{slug}-{subset}-{weight}-normal.woff2" in b)
            urange = re.search(r"unicode-range:\s*([^;]+);", block)
            data = base64.b64encode((FONTS / slug / "files" / f"{slug}-{subset}-{weight}-normal.woff2").read_bytes()).decode()
            rng = f"unicode-range:{urange.group(1)};" if urange else ""
            faces.append(f"@font-face{{font-family:'{family}';font-weight:{weight};font-display:swap;{rng}src:url(data:font/woff2;base64,{data}) format('woff2')}}")
    return "\n".join(faces)


SWATCHES = [("ink trắng", "#FFFFFF", "#000000"), ("ink-body", "#D5DEAB", "#000000"), ("ink-muted / surface", "#A3A89A", "#0E1006"),
            ("lime", "#C8F401", "#000000"), ("yellow", "#FFFF01", "#000000"), ("violet-600", "#9D62FF", "#000000"),
            ("violet-400 (focus)", "#B47DFF", "#000000"), ("violet-300", "#CB98FF", "#000000"), ("error", "#FF6B8B", "#000000"),
            ("border / surface", "#7A8066", "#0E1006"), ("đen trên lime", "#000000", "#C8F401"), ("đen trên violet-600", "#000000", "#9D62FF")]
swatches = "".join(f'<div style="color:{fg};background:{bg}">{n}<br>{fg} trên {bg}<br><b>{ratio(fg, bg):.2f}:1</b></div>' for n, fg, bg in SWATCHES)

dots = "".join(f'<i class="{"" if c == "1" else "o"}"></i>' for c in "11111111011010111011")


def answer(k, text, cls="", state=""):
    disabled = " disabled" if cls in ("correct", "wrong", "muted") else ""
    mark = f'<span class="state">{state}</span>' if state else "<span></span>"
    return f'<button type="button" class="answer {cls}"{disabled}><span class="k" aria-hidden="true">{k}</span><span>{text}</span>{mark}</button>'


BODY = f"""
<main>
<header><div class="brand"><span class="dots" aria-hidden="true">{dots}</span>ÔN PHÒNG</div>
<nav class="tags" aria-label="Nhãn minh họa"><span class="tag">học phần</span><span class="tag">chủ đề</span><span class="tag">nguồn</span></nav>
<button class="btn btn-primary" type="button">Bắt đầu ôn →</button></header>

<section class="hero" aria-labelledby="t"><i class="block b1" aria-hidden="true"></i><i class="block b2" aria-hidden="true"></i><i class="block b3" aria-hidden="true"></i>
<p class="label">07B · xem trước design system · chữ Việt đầy dấu</p>
<h1 id="t">HỌC VUI.<br>NHỚ DAI.</h1>
<p>Mỗi lượt ôn một bước: chọn môn, trả lời, đọc giải thích và đối chiếu nguồn.</p>
<p class="tags" style="margin-top:12px"><span class="tag">GDQP-AN</span><span class="tag">Mạng máy tính</span><span class="tag">Hệ điều hành</span></p></section>

<section aria-labelledby="s"><h2 id="s">Chọn môn</h2><div class="grid3" style="margin-top:16px">
<article class="card"><span class="num">01</span><strong>Mạng máy tính tổng</strong><span class="label">3.000 biến thể · 100 ý nền</span><button class="btn btn-secondary" type="button">Chọn môn</button></article>
<article class="card"><span class="num">02</span><strong>Giáo dục quốc phòng và an ninh</strong><span class="label">6.000 biến thể · 300 ý nền · theo dự thảo</span><button class="btn btn-secondary" type="button">Chọn môn</button></article>
<article class="card"><span class="num">03</span><strong>Nguyên lý hệ điều hành</strong><span class="label">6.000 biến thể · 200 ý nền</span><button class="btn btn-secondary" type="button">Chọn môn</button></article>
</div></section>

<section class="quiz" aria-labelledby="q">
<div class="tags"><span class="tag">HỆ ĐIỀU HÀNH · HỌC PHẦN 2</span><span class="tag">GHI NHỚ</span></div>
<div class="bar" role="img" aria-label="Tiến độ 34%"><span></span></div>
<p class="label">Độ dài lượt ôn</p><div class="modes" role="group" aria-label="Số câu">
<button class="mode" type="button" aria-pressed="false">30</button><button class="mode" type="button" aria-pressed="true">50</button><button class="mode" type="button" aria-pressed="false">60</button><button class="mode" type="button" aria-pressed="false">100</button></div>
<h2 class="question" id="q">Programmed I/O hoạt động theo cách nào?</h2>
<p class="label">Trạng thái trước khi trả lời (thường, hover, focus)</p>
<div class="answers">{answer("A", "Thiết bị tự hoàn thành mà CPU không cần tham gia")}{answer("B", "CPU chủ động kiểm tra trạng thái và chuyển dữ liệu trong vòng lặp chờ", "hover")}{answer("C", "Chỉ dùng DMA", "is-focus")}</div>
<p class="label">Sau khi chọn sai</p>
<div class="answers">{answer("A", "Thiết bị tự hoàn thành mà CPU không cần tham gia", "wrong", "× Bạn chọn")}{answer("B", "CPU chủ động kiểm tra trạng thái và chuyển dữ liệu trong vòng lặp chờ", "correct", "✓ Đáp án đúng")}{answer("C", "Chỉ dùng DMA", "muted")}</div>
<div class="feedback bad"><strong>Chưa chính xác.</strong>Programmed I/O do CPU trực tiếp điều khiển từng thao tác; đơn giản nhưng tốn CPU vì phải busy-wait.</div>
<div class="feedback"><strong>Chính xác!</strong>Nguồn: Silberschatz et al., Operating System Concepts — I/O Systems.</div>
<div class="toast">Đã bỏ qua câu này — lượt ôn vẫn được giữ.</div>
<button class="btn btn-primary" type="button" style="justify-self:end">Câu tiếp theo →</button>
</section>

<section aria-labelledby="g"><h2 id="g">Glow trang trí</h2><p class="label">Không đặt chữ lên vùng sáng.</p><div class="glow" aria-hidden="true"></div></section>
<section aria-labelledby="c"><h2 id="c">Màu và tương phản</h2><div class="sw" style="margin-top:16px">{swatches}</div></section>
</main>
"""

html = f"""<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Ôn Phòng — xem trước design system 07B</title>
<style>
/* Giấy phép của hai font nhúng bên dưới:

{licenses()}
*/
{font_faces()}
{TOKENS}
{CSS}
</style></head><body>{BODY}</body></html>
"""
OUT.write_text(html, encoding="utf-8")
print(OUT, len(html.encode()), "bytes")
