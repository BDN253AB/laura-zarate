"""Maakt van deze map één los bestand: los/Laura Zarate.html. Alles zit erin, er hoeft niets bij geladen te worden."""
import io, json, os, re
os.chdir(os.path.dirname(os.path.abspath(__file__)))
lees = lambda f: io.open(f, encoding='utf-8').read()
html = lees('index.html')
html = re.sub(r'<link rel="stylesheet" href="live.css[^>]*>', lambda m: '<style>\n' + lees('live.css') + '</style>', html)
html = re.sub(r'<link rel="icon".*\n|<meta property="og:.*\n|<meta name="twitter.*\n', '', html)      # die horen bij de website
scripts = re.findall(r'<script src="([\w.-]+)[^>]*></script>\n', html)
html = re.sub(r'<script src="[^>]*></script>\n', '', html)
veilig = lambda s: s.replace('</script', '<\\/script')
tekst = lambda s: json.dumps(s, ensure_ascii=False).replace('</', '<\\/').replace('<!--', '<\\!--')
blokken = ['<script>\n%s\n</script>' % veilig(lees('zanger.js')),
  # de hulpdraden krijgen hun code uit het bestand zelf; de zanger wordt maar één keer opgeslagen
  '<script>\n{ const url = (...d) => URL.createObjectURL(new Blob(d, { type: "text/javascript" })), LAME = %s, STEMMEN = %s, ZING = "const ZANGER = " + JSON.stringify(ZANGER) + ";\\n";\n'
  'window.BRON = { "mp3-werker.js": url(LAME, "\\n", %s), "opname.js": url(%s), "lamejs.js": url(LAME), "stem.js": url(ZING, STEMMEN) }; }\n</script>'
  % (tekst(lees('lamejs.js')), tekst(lees('stem.js')), tekst(lees('mp3-werker.js').replace("importScripts('lamejs.js');", '')), tekst(lees('opname.js')))]
blokken += ['<script>\n%s\n</script>' % veilig(lees(f)) for f in scripts]
html = html.replace('</body>', '\n'.join(blokken) + '\n</body>')
os.makedirs('los', exist_ok=True)
io.open('los/Laura Zarate.html', 'w', encoding='utf-8', newline='\n').write(html)
print(scripts, round(len(html.encode()) / 1024), 'kB')
