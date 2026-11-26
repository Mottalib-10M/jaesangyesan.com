# lecture naïve : texte visible d'une page de dist, dans l'ordre (python3 lire.py dist/ko/index.html [max])
import re,html,sys
t=open(sys.argv[1]).read()
b=t[t.find('<main'):t.find('</main>')] if '<main' in t else t
b=re.sub(r'<script.*?</script>|<style.*?</style>|<svg.*?</svg>','',b,flags=re.S)
b=re.sub(r'<(h[1-4])[^>]*>',lambda m:'\n## ',b); b=re.sub(r'<label[^>]*>','\n[champ] ',b); b=re.sub(r'<button[^>]*>','\n[bouton] ',b)
b=re.sub(r'<option[^>]*>','|',b); b=re.sub(r'<summary[^>]*>','\n[repli] ',b); b=re.sub(r'<input[^>]*value="([^"]*)"[^>]*>',r' <saisie=\1> ',b)
b=re.sub(r'</(p|div|li|tr|h\d|section|select|details|summary|label)>','\n',b)
x=html.unescape(re.sub(r'<[^>]+>',' ',b)); x=re.sub(r'[ \t]+',' ',x); x=re.sub(r'\n\s*\n+','\n',x)
print(x[:int(sys.argv[2]) if len(sys.argv)>2 else 3000])
