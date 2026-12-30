// Sperre vor jedem Video-Render (Nutzer, 30.12.2026: "ich muss es jedes einzelne mal erwähnen und das geht so nicht").
// Verlangt serien/NAME/wirkung.md, ausgefuellt von playbook, passend zum aktuellen Text. Stand anzeigen: node studio/stile/wirkung.mjs serien/NAME
import fs from 'fs'; import path from 'path'; import {createHash} from 'crypto'; import {fileURLToPath} from 'url';
const FELDER=['Einstieg','Offene Frage','Spannung','Psychologie','Weiterschicken','Trend und Konkurrenz','Urteil'];
// Vor dem 30.12.2026 veroeffentlicht, bleiben frei. Diese Liste nie erweitern: neue Reihen brauchen die Pruefung.
const ALT=['concordia','erasto','koepcke','lengede','nuttyputty','okene','prosperi','ralston','sanjose','scarlett','strohsoldaten'];
export function stand(s){const L=[...['szenen/zeiten.js','szenen/lang.js'].map(f=>path.join(s,f)),...(fs.existsSync(s+'/skript')?fs.readdirSync(s+'/skript').filter(f=>f.endsWith('.txt')).sort().map(f=>path.join(s,'skript',f)):[])].filter(f=>fs.existsSync(f));
  const h=createHash('sha1');L.forEach(f=>h.update(path.relative(s,f)+fs.readFileSync(f)));return L.length?h.digest('hex').slice(0,10):'leer'}
export function pruefe(seite){const m=path.resolve(seite).match(/^(.*\/serien\/[^/]+)\//); if(!m||ALT.includes(path.basename(m[1]))) return;
  const s=m[1],w=s+'/wirkung.md',n=path.basename(s),aus=t=>{console.error(`GESPERRT: ${t}\n-> playbook beauftragen: Text und Szenen von serien/${n} auf Einstieg, Spannung, Psychologie, Viralitaet pruefen, dann serien/${n}/wirkung.md schreiben (Felder: ${FELDER.join(', ')}, letzte Zeile "Stand: ${stand(s)}").`);process.exit(3)};
  if(stand(s)=='leer') aus(`kein Text in serien/${n} (szenen/zeiten.js, szenen/lang.js oder skript/)`); if(!fs.existsSync(w)) aus(`serien/${n}/wirkung.md fehlt`); const t=fs.readFileSync(w,'utf8');
  const leer=FELDER.filter(f=>!new RegExp(`\\*\\*${f}:\\*\\*[ ]*\\S.{15,}`).test(t)); if(leer.length) aus('nicht ausgefuellt: '+leer.join(', '));
  const g=(t.match(/Stand: *([0-9a-z]+)/)||[])[1]; if(g!==stand(s)) aus('Text wurde nach der Pruefung geaendert')}
if(process.argv[1]===fileURLToPath(import.meta.url)) console.log('Stand: '+stand(process.argv[2].replace(/\/$/,'')));
