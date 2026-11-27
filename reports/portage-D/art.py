import sys,re,unicodedata
law,a=sys.argv[1],sys.argv[2]; n=int(sys.argv[3]) if len(sys.argv)>3 else 900
t=unicodedata.normalize('NFC',open(f'cache-{law}.txt').read())
m=re.search(re.escape(a)+r'\(',t)
print(t[m.start():m.start()+n] if m else 'ABSENT')
