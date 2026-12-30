"""Rebuild the portable game from the current web modules using Python 3."""
import re,base64
from pathlib import Path
s=Path('index.html').read_text().replace('<link rel="manifest" href="pune.webmanifest">','')
def js(f):
 return '<script>\n'+Path(f).read_text().replace('</script','<\\/script')+'\n</script>'
s=s.replace('</body>',"".join(js(k+'.js') for k in ['rooms184','rail184','shops184','club184','heritage16'])+"<script>window.singleFile=true;for(const k of ['rooms','rail','shops','club'])packs184.set(k,'ready')</script></body>")
s=s.replace('<head>','<head><script>window.singleFile=true</script>')
s=re.sub(r'<script src="([^"]+)"></script>',lambda m:js(m[1]),s)
s=re.sub(r'<link rel="stylesheet" href="([^"]+)">',lambda m:'<style>'+Path(m[1]).read_text()+'</style>',s)
s=s.replace('pune.png','data:image/png;base64,'+base64.b64encode(Path('pune.png').read_bytes()).decode())
Path('Pune_Offline.html').write_text(s)
