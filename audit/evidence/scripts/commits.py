import json, subprocess, collections
def gh(path):
    return json.loads(subprocess.check_output(["gh","api",path], text=True))
commits = gh("repos/yushichivnllc/qsu/commits?per_page=100")
rows=[]
for c in commits:
    msg=c["commit"]["message"].split("\n")[0]
    if len(c["parents"])!=1: continue
    d=gh(f"repos/yushichivnllc/qsu/commits/{c['sha']}")
    files=[f["filename"] for f in d["files"]]
    visual=[f for f in files if f.endswith((".css",".svg",".jpg",".png")) or f=="index.html"]
    content=[f for f in files if f.startswith(("src/","scripts/"))]
    logic=[f for f in files if f=="app.js"]
    rows.append((c["sha"][:7], c["commit"]["author"]["date"], msg, len(files), len(visual), len(content), len(logic)))
for r in reversed(rows): print(*r, sep=" | ")
n=len(rows)
vis_only=sum(1 for r in rows if r[4]>0 and r[5]==0)
touch_vis=sum(1 for r in rows if r[4]>0)
css_new=[r for r in rows]
print("non-merge commits", n, "touch visual", touch_vis, "visual without content/scripts", vis_only)
