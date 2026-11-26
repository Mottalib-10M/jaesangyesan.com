# historique d'une loi sur law.go.kr (versions promulguées, y compris à venir) : python3 hist.py 상속세및증여세법
import re,html,sys,urllib.request,urllib.parse
UA={'User-Agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36'}
def g(u,d=None): return urllib.request.urlopen(urllib.request.Request(u,data=d,headers=UA),timeout=60).read().decode('utf-8','replace')
for law in sys.argv[1:]:
    p=g('https://www.law.go.kr/'+urllib.parse.quote(f'법령/{law}'))
    lsId=re.search(r'lsId[^0-9]{1,20}(\d{6})',p); seq=re.search(r'id="lsiSeq" value="(\d+)"',p).group(1)
    print('==',law,'lsiSeq',seq,'lsId',lsId and lsId.group(1))
    for u,d in (('https://www.law.go.kr/LSW/lsHstListR.do',{'lsId':lsId.group(1) if lsId else '','lsiSeq':seq}),):
        try:
            t=g(u+'?'+urllib.parse.urlencode(d)); t=re.sub(r'<script.*?</script>|<style.*?</style>','',t,flags=re.S); t=html.unescape(re.sub(r'<[^>]+>',' ',t)); t=re.sub(r'\s+',' ',t)
            print(len(t)); print('\n'.join(re.findall(r'\[시행[^\]]*\]\s*\[[^\]]*\]',t)[:6]) or t[:600])
        except Exception as e: print('ERR',e)
