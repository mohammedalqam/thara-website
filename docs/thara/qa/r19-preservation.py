"""Exact Git-tree ancestry and per-file preservation ledger for both qualified inputs."""
import subprocess,json,os
from pathlib import Path
home="b0d1a5d5bac517056bf86b3435e599f46e94616e"
inner="2b081c10c5d6bd64b11adb0b638eb403d053f817"
base="e9727758196d5baf4c7067d2e361ce63a73c7506"
head=subprocess.check_output(["git","rev-parse","HEAD"],text=True).strip()
def tree(ref):
 rows=subprocess.check_output(["git","ls-tree","-r",ref],text=True).splitlines()
 return {line.split("\t",1)[1]:line.split("\t",1)[0].split()[2] for line in rows}
b,h,i,c=map(tree,(base,home,inner,head))
out={}
for label,ref,t in (("PR35",home,h),("PR34",inner,i)):
 subprocess.run(["git","merge-base","--is-ancestor",ref,head],check=True)
 changes=[{"path":p,"source":t.get(p),"candidate":c.get(p),"status":"identical" if t.get(p)==c.get(p) else "review integration delta"} for p in sorted(b.keys()|t.keys()) if b.get(p)!=t.get(p)]
 out[label]={"sha":ref,"identical":sum(x["status"]=="identical" for x in changes),"changed":sum(x["status"]!="identical" for x in changes),"files":changes}
 print(label,out[label]["identical"],"identical changed-from-base paths;",out[label]["changed"],"integration deltas")
 for row in changes:
  if row["status"]!="identical":print(row["path"],row["status"])
dest=Path(os.environ["RUNNER_TEMP"])/"thara-r19-evidence"/"preservation.json"
dest.write_text(json.dumps({"base":base,"head":head,"sources":out},indent=2))
