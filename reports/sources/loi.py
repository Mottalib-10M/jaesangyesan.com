#!/usr/bin/env python3
"""loi.py <법령명> <제N조[의M]> [...] : texte d'un article lu sur law.go.kr (lsInfoR.do). Imprime version + texte."""
import sys, re, html, urllib.request, urllib.parse, os
UA={'User-Agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36'}
def get(url, data=None):
    return urllib.request.urlopen(urllib.request.Request(url, data=data, headers=UA), timeout=60).read().decode('utf-8','replace')
def full(law):
    f=f'cache-{law}.txt'
    if os.path.exists(f): return open(f).read()
    sh=get('https://www.law.go.kr/'+urllib.parse.quote(f'법령/{law}'))
    seq=re.search(r'id="lsiSeq" value="(\d+)"',sh).group(1); ef=re.search(r'name="efYd" value="(\d+)"',sh).group(1)
    body=get('https://www.law.go.kr/LSW/lsInfoR.do', urllib.parse.urlencode({'lsiSeq':seq,'efYd':ef,'chrClsCd':'010202','ancYnChk':'0'}).encode())
    t=re.sub(r'<script.*?</script>|<style.*?</style>','',body,flags=re.S); t=re.sub(r'<img[^>]*?alt="([^"]*)"[^>]*>',lambda m:'[IMG: '+m.group(1).replace('\n',' / ')+']',t,flags=re.S); t=re.sub(r'<br\s*/?>|</p>|</div>|</tr>','\n',t); t=html.unescape(re.sub(r'<[^>]+>','',t)); t=re.sub(r'[ \t\r]+',' ',t); t=re.sub(r'\n\s*\n+','\n',t)
    t=f'[lsiSeq={seq} efYd={ef}]\n'+t; open(f,'w').write(t); return t
law=sys.argv[1]; t=full(law); print(t[:200].replace('\n',' | '))
for jo in sys.argv[2:]:
    m=re.search(r'\n\s*'+re.escape(jo)+r'\(.*?(?=\n\s*제\d+조(?:의\d+)?\(|\Z)',t,flags=re.S)
    print('=====',jo); print(m.group(0).strip()[:int(os.environ.get('MAXC','2500'))] if m else 'INTROUVABLE')
