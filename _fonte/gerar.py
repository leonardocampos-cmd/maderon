import sys, os, re
site, pages = sys.argv[1], sys.argv[2]
idx = open(os.path.join(site, "index.html"), encoding="utf-8").read()
head_end = idx.index("<main>") + len("<main>")
top = idx[:head_end]
bottom = idx[idx.index("</main>"):]
form = re.search(r'  <section class="wrap" id="orcamento">.*?</section>\n', idx, re.S).group(0)
for nome in os.listdir(pages):
    raw = open(os.path.join(pages, nome), encoding="utf-8").read()
    meta, corpo = raw.split("\n---\n", 1)
    m = dict(l.split(": ", 1) for l in meta.strip().splitlines())
    t = re.sub(r"<title>.*?</title>", f"<title>{m['TITLE']}</title>", top)
    t = re.sub(r'<meta name="description" content=".*?">', f'<meta name="description" content="{m["DESC"]}">', t)
    t = t.replace(f'<a href="{m["CURRENT"]}">', f'<a href="{m["CURRENT"]}" aria-current="page">', 1)
    corpo = corpo.replace("{{FORM}}", form)
    open(os.path.join(site, nome), "w", encoding="utf-8", newline="\n").write(t + "\n" + corpo + "\n" + bottom)
    print("ok", nome)
