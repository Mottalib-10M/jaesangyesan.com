# lit une décision sur law.go.kr : python3 prec.py 92므143
import re,html,sys,urllib.request,urllib.parse
UA={'User-Agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36'}
g=lambda u: urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60).read().decode('utf-8','replace')
n=sys.argv[1]
p=g('https://www.law.go.kr/'+urllib.parse.quote(f'판례/({n})'))
m=re.search(r'id="precSeq" value="(\d+)"',p)
if not m: print('INTROUVABLE'); sys.exit()
t=g(f'https://www.law.go.kr/LSW/precInfoR.do?precSeq={m.group(1)}&vSct=*')
t=re.sub(r'<script.*?</script>|<style.*?</style>','',t,flags=re.S); t=html.unescape(re.sub(r'<[^>]+>','',t)); t=re.sub(r'[ \t\r]+',' ',t); t=re.sub(r'\n\s*\n+','\n',t)
open(f'prec-{n}.txt','w').write(t); i=t.find('판시사항'); print(t[max(0,i-200):i+int(sys.argv[2]) if len(sys.argv)>2 else i+1800])
